import React from 'react';
import cn from 'classnames';
import { uniqueId } from 'lodash';

// BEGIN (write your solution here)
export default class Carousel extends React.Component {
  constructor(props) {
    super(props);
    // решила хранить индекс активного изображения
    this.state = { activeIndex: 0 };
  }

  // обработчик на кнопку "вперёд"
  handleNext = () => {
    const { images } = this.props;
    const { activeIndex } = this.state;

    let nextIndex = activeIndex + 1;
    if (nextIndex >= images.length) {
      nextIndex = 0;
    }

    // обновляем состояние
    this.setState({ activeIndex: nextIndex });
  };

  // обработчик на кнопку "назад"
  handlePrev = () => {
    const { images } = this.props;
    const { activeIndex } = this.state;

    let prevIndex = activeIndex - 1;
    if (prevIndex < 0) {
      prevIndex = images.length - 1;
    }

    // обновляем состояние
    this.setState({ activeIndex: prevIndex });
  };

  render() {
    const { images } = this.props;
    const { activeIndex } = this.state;

    // создаю список картинок с классом active на нужной
    const slides = images.map((image, index) => {
      const itemClass = cn('carousel-item', { active: index === activeIndex });

      // добавила uniqueId, чтобы React не ругался на key
      return (
        <div className={itemClass} key={uniqueId('slide_')}>
          <img alt="" className="d-block w-100" src={image} />
        </div>
      );
    });

    // рендерю полную вёрстку как в примере
    return (
      <div id="carousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">{slides}</div>

        <button
          className="carousel-control-prev"
          data-bs-target="#carousel"
          type="button"
          data-bs-slide="prev"
          onClick={this.handlePrev}
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next"
          data-bs-target="#carousel"
          type="button"
          data-bs-slide="next"
          onClick={this.handleNext}
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    );
  }
}
// END
