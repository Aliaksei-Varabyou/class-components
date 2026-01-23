import React from 'react';
import { getCharacter } from './services/api';
import type { Character } from './types';

const STORAGE_NAME = 'search';

type ResultsProps = {
  changeData: (_data: Character[]) => void;
  changeLoading: (_value: boolean) => void;
};
type ResultsState = {
  value: string;
};

class Search extends React.Component<ResultsProps, ResultsState> {
  state: ResultsState = {
    value: localStorage.getItem(STORAGE_NAME) || '',
  };

  handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    this.setState({
      value: e.target.value,
    });
  };

  handleClick = async (): Promise<void> => {
    try {
      this.props.changeLoading(true);
      const prevValue = localStorage.getItem(STORAGE_NAME);
      const currentValue = this.state.value.trim();
      if (prevValue !== currentValue) {
        localStorage.setItem(STORAGE_NAME, currentValue);
        const data: Character[] | void = await getCharacter(currentValue);
        if (data) {
          this.props.changeData(data);
        }
      }
    } catch (e) {
      console.log('Search failed: ', e);
    } finally {
      this.props.changeLoading(false);
    }
  };

  handleKeyDown = async (
    e: React.KeyboardEvent<HTMLInputElement>
  ): Promise<void> => {
    if (e.key === 'Enter') {
      await this.handleClick();
    }
  };

  render() {
    return (
      <div>
        <input
          type="text"
          className="bg-white mx-4 py-1 px-3 w-1/2 text-black"
          value={this.state.value}
          onChange={this.handleChange}
          onKeyDown={this.handleKeyDown}
        />
        <button
          type="button"
          onClick={this.handleClick}
          disabled={!this.state.value.trim()}
        >
          Search
        </button>
      </div>
    );
  }
}

export default Search;
