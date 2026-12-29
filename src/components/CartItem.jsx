function CartItem({
  item,
  dispatch,
  decrement,
  increment,
  removeItem,
  currency,
}) {
  return (
    <article className="cart-item">
      <img src={item.image} alt={item.name} />
      <div className="cart-item-details">
        <h3>{item.name}</h3>
        <p>{item.category}</p>
        <strong>{currency.format(item.price)}</strong>
      </div>
      <div className="quantity">
        <button onClick={() => dispatch(decrement(item.id))} aria-label={`Decrease ${item.name} quantity`}>−</button>
        <span>{item.quantity}</span>
        <button onClick={() => dispatch(increment(item.id))} aria-label={`Increase ${item.name} quantity`}>+</button>
      </div>
      <div className="line-total">
        <strong>{currency.format(item.price * item.quantity)}</strong>
        <button onClick={() => dispatch(removeItem(item.id))}>Remove</button>
      </div>
    </article>
  )
}

export default CartItem
