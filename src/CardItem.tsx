interface CartItemProps {
  name: string;
  description: string;
}

export const CardItem = (props: CartItemProps) => {
  return (
    <div className="grid grid-cols-2">
      <div className="flex-1">{props.name}</div>
      <div className="flex-3">{props.description}</div>
    </div>
  );
};
