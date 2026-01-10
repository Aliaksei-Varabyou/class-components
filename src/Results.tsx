import { Component } from 'react';
import { getAllCharacters } from './services/api';

class Results extends Component {
  state = {
    data: [],
  };

  async componentDidMount(): Promise<void> {
    const data = await getAllCharacters();
    console.log(data);
    this.setState({
      data: data,
    });
  }

  render() {
    return <p>Results area</p>;
  }
}

export default Results;
