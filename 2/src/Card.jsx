import React from 'react';

// BEGIN (write your solution here)
export default function getCard(props) {
  if (props.title === undefined && props.text === undefined) {
    return null;
  }

  const titlePart = props.title ? <h4 className="card-title">{props.title}</h4> : null;
  const textPart = props.text ? <p className="card-text">{props.text}</p> : null;

  return (
    <div className="card">
      <div className="card-body">
        {titlePart}
        {textPart}
      </div>
    </div>
  );
}
// END
