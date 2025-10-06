import React from 'react';

// BEGIN (write your solution here)
export default class Item extends React.Component {
  render() {
    const { task, onToggle } = this.props;

    return (
      <div className="row">
        <div className="col-1">{task.id}</div>
        <div className="col">
          {task.state === 'finished' ? (
            <s>
              <a href="#" className="todo-task" onClick={onToggle}>
                {task.text}
              </a>
            </s>
          ) : (
            <a href="#" className="todo-task" onClick={onToggle}>
              {task.text}
            </a>
          )}
        </div>
      </div>
    );
  }s
}
// END
