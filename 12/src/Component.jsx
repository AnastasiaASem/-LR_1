import get from 'lodash/get';
import uniqueId from 'lodash/uniqueId';
import React from 'react';

// BEGIN (write your solution here)
export default class LogButtons extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      logs: [],
    };
  }

  // функция добавления нового значения
  addLog = (delta) => {
    this.setState(({ logs }) => {
      const lastValue = get(logs, '[0].value', 0);
      const newValue = lastValue + delta;


      const newLog = { id: uniqueId(), value: newValue };

      // добавляю в начало, чтобы сверху были новые записи
      const newLogs = [newLog, ...logs];

      return { logs: newLogs };
    });
  };

  // функция для удаления по клику
  handleRemove = (id) => {
    this.setState(({ logs }) => {
      // фильтрую без изменения исходного массива
      const newLogs = logs.filter((item) => item.id !== id);
      return { logs: newLogs };
    });
  };

  render() {
    const { logs } = this.state;

    return (
      <div>
        <div className="btn-group font-monospace" role="group">
          <button
            type="button"
            className="btn btn-outline-success"
            onClick={() => this.addLog(1)}
          >
            +
          </button>
          <button
            type="button"
            className="btn btn-outline-danger"
            onClick={() => this.addLog(-1)}
          >
            -
          </button>
        </div>

        {/* если есть логи, показываю их */}
        {logs.length > 0 && (
          <div className="list-group">
            {logs.map(({ id, value }) => (
              <button
                key={id}
                type="button"
                className="list-group-item list-group-item-action"
                onClick={() => this.handleRemove(id)}
              >
                {value}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }
}
// END
