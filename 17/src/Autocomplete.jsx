import axios from 'axios';
import React from 'react';

// BEGIN (write your solution here)
export default class Autocomplete extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      term: '',
      countries: [],
    };
  }

  handleChange = async (e) => {
    const value = e.target.value;
    this.setState({ term: value });

    if (value.trim() === '') {
      this.setState({ countries: [] });
      return;
    }

    try {
      const res = await axios.get('/countries', { params: { term: value } });
      this.setState({ countries: res.data });
    } catch (err) {
      console.error('Ошибка при загрузке стран:', err);
    }
  };

  render() {
    const { term, countries } = this.state;

    return (
      <div>
        <form>
          <input
            type="text"
            className="form-control"
            placeholder="Enter Country"
            value={term}
            onChange={this.handleChange}
          />
        </form>

        {}
        {countries.length > 0 && (
          <ul>
            {countries.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        )}
      </div>
    );
  }
}
// END
