import React from 'react';
import { ButtonGroup, ToggleButton } from 'react-bootstrap';

import ThemeContext from './contexts';

class ThemeSwitcher extends React.Component {
  // BEGIN (write your solution here)
static contextType = ThemeContext;

  render() {
    const { themes, currentTheme, setTheme } = this.context;

    return (
      <ButtonGroup className="mb-3">
        {themes.map(({ id, name }) => (
          <ToggleButton
            key={id}
            id={`theme-${id}`}
            type="radio"
            variant="secondary"
            name="theme"
            value={id}
            checked={currentTheme.id === id}
            onChange={() => setTheme(id)}
          >
            {name}
          </ToggleButton>
        ))}
      </ButtonGroup>
    );
  }
  // END
}

export default ThemeSwitcher;
