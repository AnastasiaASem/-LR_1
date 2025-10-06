import axios from 'axios';
import React from 'react';
import update from 'immutability-helper';
import Item from './Item.jsx';
import routes from './routes.js';

// BEGIN (write your solution here)
export default class TodoBox extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      tasks: [],
      text: '',
    };
  }

  async componentDidMount() {
    try {
      const url = routes.tasksPath();
      const response = await axios.get(url);
      this.setState({ tasks: response.data });
    } catch (err) {
      console.error('Ошибка загрузки задач:', err);
    }
  }

  handleChange = (e) => {
    this.setState({ text: e.target.value });
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    const { text } = this.state;
    if (text.trim() === '') return;

    try {
      const url = routes.tasksPath();
      const response = await axios.post(url, { text });
      this.setState(({ tasks }) => ({
        tasks: [response.data, ...tasks],
        text: '',
      }));
    } catch (err) {
      console.error('Ошибка добавления задачи:', err);
    }
  };

  handleToggleState = async (task) => {
    try {
      const route =
        task.state === 'active'
          ? routes.finishTaskPath(task.id)
          : routes.activateTaskPath(task.id);

      const response = await axios.patch(route);

      const index = this.state.tasks.findIndex((t) => t.id === task.id);

      const updatedTasks = update(this.state.tasks, {
        [index]: { $merge: response.data },
      });

      this.setState({ tasks: updatedTasks });
    } catch (err) {
      console.error('Ошибка обновления задачи:', err);
    }
  };

  render() {
    const { tasks, text } = this.state;

    // активные и завершенные
    const activeTasks = tasks
      .filter((t) => t.state === 'active')
      .sort((a, b) => b.id - a.id);

    const finishedTasks = tasks
      .filter((t) => t.state === 'finished')
      .sort((a, b) => b.id - a.id);

    return (
      <div>
        <div className="mb-3">
          <form className="todo-form mx-3" onSubmit={this.handleSubmit}>
            <div className="d-flex col-md-3">
              <input
                type="text"
                value={text}
                required
                className="form-control me-3"
                placeholder="I am going..."
                onChange={this.handleChange}
              />
              <button type="submit" className="btn btn-primary">
                add
              </button>
            </div>
          </form>
        </div>

        {/* Активные задачи */}
        {activeTasks.length > 0 && (
          <div className="todo-active-tasks">
            {activeTasks.map((task) => (
              <Item
                key={task.id}
                task={task}
                onToggle={() => this.handleToggleState(task)}
              />
            ))}
          </div>
        )}

        {/* Завершенные задачи */}
        {finishedTasks.length > 0 && (
          <div className="todo-finished-tasks">
            {finishedTasks.map((task) => (
              <Item
                key={task.id}
                task={task}
                onToggle={() => this.handleToggleState(task)}
              />
            ))}
          </div>
        )}
      </div>
    );
  }
}
// END
