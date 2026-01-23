interface CartItemProps {
  name: string;
  image: string;
}

export const CardItem = (props: CartItemProps) => {
  return (
    <div className="flex">
      <div className="flex-1 border-b border-r p-4 justify-content-center">
        {props.name}
      </div>
      <div className="flex-2 border-b px-2 grid place-items-center">
        <img className="p-4 h-32" src={props.image} alt={props.name} />
      </div>
    </div>
  );
};
