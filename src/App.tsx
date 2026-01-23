import { Component } from 'react';
import './App.css';
import Results from './Results';
import Search from './Search';
import type { Character } from './types';
import { getAllCharacters } from './services/api';

type AppState = {
  results: Character[];
};

class App extends Component {
  state: AppState = {
    results: [],
  };

  async componentDidMount(): Promise<void> {
    const data: Character[] | void = await getAllCharacters();
    if (data) {
      this.setState({
        results: data,
      });
    }
  }

  changeResults = (data: Character[]): void => {
    this.setState({
      results: data,
    });
  };

  render() {
    return (
      <div className="grid grid-rows-[auto_1fr] h-full w-full p-4 box-border">
        <header className="bg-indigo-500 h-16 p-3">
          <Search changeData={this.changeResults} />
        </header>
        <main className="bg-indigo-100 text-black overflow-auto items-center px-16 py-4">
          <Results data={this.state.results} />
        </main>
      </div>
    );
  }
}

export default App;
