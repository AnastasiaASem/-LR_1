import React from 'react';

import ThemeContext from './contexts';

const content = 'Текст для вкладки Profile';

class Profile extends React.Component {
  // BEGIN (write your solution here)
static contextType = ThemeContext;

  render() {
    const { currentTheme } = this.context;
    const className = currentTheme ? currentTheme.className : '';

    return <article className={className}>{content}</article>;
  }
  // END
}

export default Profile;
