import React from 'react';

// BEGIN (write your solution here)
export default class DefinitionsList extends React.Component {
  render() {
    const { data } = this.props;

    if (!data || data.length === 0) {
      return null;
    }

    const items = [];
    for (let i = 0; i < data.length; i++) {
      const item = data[i];
      items.push(<dt key={`dt-${item.id}`}>{item.dt}</dt>);
      items.push(<dd key={`dd-${item.id}`}>{item.dd}</dd>);
    }
    
    return <dl>{items}</dl>;
  }
}
// END
