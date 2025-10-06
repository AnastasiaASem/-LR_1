import cn from 'classnames';
import React from 'react';

// BEGIN (write your solution here)
export default class BtnGroup extends React.Component {
  constructor(props) {
    super(props);
    this.state = { active: null };
  }

 
  handleClick = (side) => {
  
    this.setState({ active: side });
  };

  render() {
    const { active } = this.state;


    const leftBtnClass = `btn btn-secondary left${active === 'left' ? ' active' : ''}`;
    const rightBtnClass = `btn btn-secondary right${active === 'right' ? ' active' : ''}`;

    return (
      <div className="btn-group" role="group">
        <button
          type="button"
          className={leftBtnClass}
          onClick={() => this.handleClick('left')}
        >
          Left
        </button>
        <button
          type="button"
          className={rightBtnClass}
          onClick={() => this.handleClick('right')}
        >
          Right
        </button>
      </div>
    );
  }
}
// END
