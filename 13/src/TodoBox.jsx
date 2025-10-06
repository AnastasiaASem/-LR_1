import { uniqueId } from 'lodash';
import React from 'react';
import Item from './Item.jsx';

// BEGIN (write your solution here)

export default class TodoBox extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      tasks: [],
      text: '',
    };
  }

  handleChange = (e) => {
    this.setState({ text: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();

    if (this.state.text.trim() === '') {
      return;
    }

    const newTask = {
      id: uniqueId(),
      task: this.state.text.trim(),
    };

    this.setState(({ tasks, text }) => ({
      tasks: [newTask, ...tasks],
      text: '', 
    }));
  };

  handleRemove = (id) => {
    this.setState(({ tasks }) => ({
      tasks: tasks.filter((item) => item.id !== id),
    }));
  };

  render() {
    const { tasks, text } = this.state;

    return (
      <div>
        <div className="mb-3">
          <form className="d-flex" onSubmit={this.handleSubmit}>
            <div className="me-3">
              <input
                type="text"
                value={text}
                required
                className="form-control"
                placeholder="I am going..."
                onChange={this.handleChange}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              add
            </button>
          </form>
        </div>

        {}
        {tasks.map(({ id, task }) => (
          <Item key={id} task={task} onRemove={() => this.handleRemove(id)} />
        ))}
      </div>
    );
  }
}
// END
