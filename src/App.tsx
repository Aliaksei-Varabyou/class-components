import { Component } from 'react';
import './App.css';
import Results from './Results';
import Search from './Search';
import type { Character } from './types';
import { getAllCharacters } from './services/api';
import Loader from './Loader';

type AppState = {
  results: Character[];
  isLoading?: boolean;
};

class App extends Component {
  state: AppState = {
    results: [],
    isLoading: false,
  };

  async componentDidMount(): Promise<void> {
    try {
      this.setState({ isLoading: true });
      const data: Character[] | void = await getAllCharacters();
      if (data) {
        this.setState({
          results: data,
        });
      }
    } catch (e) {
      console.log('Search failed: ', e);
    } finally {
      this.setState({ isLoading: false });
    }
  }

  changeResults = (data: Character[]): void => {
    this.setState({
      results: data,
    });
  };

  render() {
    return this.state.isLoading ? (
      <Loader />
    ) : (
      <div className="grid grid-rows-[auto_1fr] h-full w-full p-4 box-border">
        <header className="bg-indigo-500 h-16 p-3">
          <Search
            changeData={this.changeResults}
            changeLoading={(value: boolean): void =>
              this.setState({ isLoading: value })
            }
          />
        </header>
        <main className="bg-indigo-100 text-black overflow-auto items-center px-16 py-4">
          <Results data={this.state.results} />
        </main>
      </div>
    );
  }
}

export default App;
