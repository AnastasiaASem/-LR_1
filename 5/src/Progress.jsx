import React from 'react';

// BEGIN (write your solution here)
export default class Progress extends React.Component {
  render() {
    const percent = this.props.percentage;

    const progressStyle = {
      width: percent + '%',
    };

    return (
      <div className="progress">
        <div
          className="progress-bar"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label="progressbar"
          style={progressStyle}
        ></div>
      </div>
    );
  }
}
// END
