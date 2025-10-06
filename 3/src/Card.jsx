import React from 'react';

// BEGIN (write your solution here)
export default class Card extends React.Component {
  render() {
    let title;
    let text;

    if (this.props.title) {
      title = this.props.title;
    } else {
      title = 'title';
    }

    if (this.props.text) {
      text = this.props.text;
    } else {
      text = 'text';
    }

    return (
      <div className="card">
        <div className="card-body">
          <h4 className="card-title">{title}</h4>
          <p className="card-text">{text}</p>
        </div>
      </div>
    );
  }
}
// END
