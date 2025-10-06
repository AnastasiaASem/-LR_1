import React from 'react';
import cn from 'classnames';

// BEGIN (write your solution here)
export default class Collapse extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isOpened: props.opened !== undefined ? props.opened : true,
    };
  }

  handleClick = (e) => {
    e.preventDefault();

    this.setState(({ isOpened }) => ({ isOpened: !isOpened }));
  };

  render() {
    const { text } = this.props;
    const { isOpened } = this.state;

    const collapseClass = cn('collapse', {
      show: isOpened,
    });

    const ariaExpanded = isOpened ? 'true' : 'false';

    return (
      <div>
        <p>
          <a
            className="btn btn-primary"
            data-bs-toggle="collapse"
            href="#"
            role="button"
            aria-expanded={ariaExpanded}
            onClick={this.handleClick}
          >
            Link with href
          </a>
        </p>
        <div className={collapseClass}>
          <div className="card card-body">{text}</div>
        </div>
      </div>
    );
  }
}
// END
