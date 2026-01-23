import { Component } from 'react';
import { CardItem } from './CardItem';
import type { Character } from './types';

type ResultProps = {
  data: Character[];
};

class Results extends Component<ResultProps> {
  constructor(props: ResultProps) {
    super(props);
  }

  render() {
    return (
      <div>
        <h2 className="font-bold text-2xl">Results area</h2>
        <div className="grid grid-cols-1">
          <div className="flex border-b-2 border-b-indigo-500">
            <div className="flex-1">Item name</div>
            <div className="flex-2">Item description</div>
          </div>
          {Array.isArray(this.props.data) &&
            this.props.data.map((item) => {
              return (
                <CardItem
                  key={item._id}
                  name={item.name}
                  image={item.imageUrl}
                />
              );
            })}
        </div>
      </div>
    );
  }
}

export default Results;
