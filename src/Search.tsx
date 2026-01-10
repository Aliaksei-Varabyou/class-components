import React from 'react';

const STORAGE_NAME = 'search';

class Search extends React.Component {
  state = {
    value: '',
  };

  componentDidMount(): void {
    const data: string = localStorage.getItem(STORAGE_NAME) || '';
    this.setState({
      value: data,
    });
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    this.setState({
      value: e.target.value,
    });
  };

  handleClick = (): void => {
    localStorage.setItem(STORAGE_NAME, this.state.value);
  };

  render() {
    return (
      <div>
        <input
          type="text"
          className="bg-white mx-4 py-1 px-3 w-1/2 text-black"
          value={this.state.value}
          onChange={this.handleChange}
        />
        <button onClick={this.handleClick}>Search</button>
      </div>
    );
  }
}

export default Search;
