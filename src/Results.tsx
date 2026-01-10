import { Component } from 'react';
import { getAllCharacters } from './services/api';
import { CardItem } from './CardItem';

interface Character {
  uid: string;
  name: string;
}
type State = {
  data: Character[];
};

class Results extends Component {
  state: State = {
    data: [],
  };

  async componentDidMount(): Promise<void> {
    const data = await getAllCharacters();
    console.log(data);
    this.setState({
      data: data?.characters,
    });
  }

  render() {
    return (
      <div>
        <p>Results area</p>
        <div className="grid grid-cols-1">
          <div className="grid grid-cols-2">
            <div>Item name</div>
            <div>Item description</div>
          </div>
          {this.state.data &&
            this.state.data.map((item) => {
              return (
                <CardItem
                  key={item.uid}
                  name={item.name}
                  description={item.uid}
                />
              );
            })}
        </div>
      </div>
    );
  }
}

export default Results;
