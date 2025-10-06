import React from 'react';

// BEGIN (write your solution here)
export default class MyForm extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      form: {
        email: '',
        password: '',
        address: '',
        city: '',
        country: '',
        acceptRules: false,
      },
      submitted: false, // чтобы понимать, показывать ли таблицу
    };
  }

  // обработчик изменения любого поля
  handleChange = (e) => {
    const { name, type, value, checked } = e.target;

    const newValue = type === 'checkbox' ? checked : value;

    this.setState(({ form }) => ({
      form: {
        ...form,
        [name]: newValue,
      },
    }));
  };

  // обработчик отправки формы
  handleSubmit = (e) => {
    e.preventDefault();
    // просто меняем состояние на submitted
    this.setState({ submitted: true });
  };

  // обработчик кнопки Back
  handleBack = () => {
    this.setState({ submitted: false });
  };

  render() {
    const { form, submitted } = this.state;

    // если форма отправлена, рендерим таблицу
    if (submitted) {
      // собираем данные и сортируем по алфавиту ключей
      const entries = Object.entries(form).sort(([a], [b]) =>
        a.localeCompare(b)
      );

      return (
        <div>
          <button type="button" className="btn btn-primary" onClick={this.handleBack}>
            Back
          </button>
          <table className="table">
            <tbody>
              {entries.map(([key, value]) => (
                <tr key={key}>
                  <td>{key}</td>
                  <td>{String(value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    // а если нет — обычная форма
    return (
      <form name="myForm" onSubmit={this.handleSubmit}>
        <div className="col-md-6 mb-3">
          <label htmlFor="email" className="col-form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            id="email"
            placeholder="Email"
            value={form.email}
            onChange={this.handleChange}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label htmlFor="password" className="col-form-label">Password</label>
          <input
            type="password"
            name="password"
            className="form-control"
            id="password"
            placeholder="Password"
            value={form.password}
            onChange={this.handleChange}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label htmlFor="address" className="col-form-label">Address</label>
          <textarea
            className="form-control"
            name="address"
            id="address"
            placeholder="1234 Main St"
            value={form.address}
            onChange={this.handleChange}
          ></textarea>
        </div>

        <div className="col-md-6 mb-3">
          <label htmlFor="city" className="col-form-label">City</label>
          <input
            type="text"
            className="form-control"
            name="city"
            id="city"
            value={form.city}
            onChange={this.handleChange}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label htmlFor="country" className="col-form-label">Country</label>
          <select
            id="country"
            name="country"
            className="form-control"
            value={form.country}
            onChange={this.handleChange}
          >
            <option value="">Choose</option>
            <option value="argentina">Argentina</option>
            <option value="russia">Russia</option>
            <option value="china">China</option>
          </select>
        </div>

        <div className="col-md-6 mb-3">
          <div className="form-check">
            <label className="form-check-label" htmlFor="rules">
              <input
                id="rules"
                type="checkbox"
                name="acceptRules"
                className="form-check-input"
                checked={form.acceptRules}
                onChange={this.handleChange}
              />
              Accept Rules
            </label>
          </div>
        </div>

        <button type="submit" className="btn btn-primary">
          Sign in
        </button>
      </form>
    );
  }
}
// END
