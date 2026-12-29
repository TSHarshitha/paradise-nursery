function CartItem({
  item,
  dispatch,
  decrement,
  increment,
  removeItem,
  currency,
}) {
  return (
    <article className="cart-item" aria-label={`${item.name} cart item`}>
      <img src={item.image} alt={item.name} />
      <div className="cart-item-details">
        <h3>{item.name}</h3>
        <p>{item.category} · {currency.format(item.price)} each</p>
        <strong>Line total: {currency.format(item.price * item.quantity)}</strong>
      </div>
      <div className="quantity" aria-label={`${item.name} quantity`}>
        <button
          type="button"
          onClick={() => dispatch(decrement(item.id))}
          aria-label={`Decrease ${item.name} quantity`}
        >
          −
        </button>
        <span aria-live="polite">{item.quantity}</span>
        <button
          type="button"
          onClick={() => dispatch(increment(item.id))}
          aria-label={`Increase ${item.name} quantity`}
        >
          +
        </button>
      </div>
      <div className="line-total">
        <strong>{currency.format(item.price * item.quantity)}</strong>
        <button type="button" onClick={() => dispatch(removeItem(item.id))}>
          Remove {item.name}
        </button>
      </div>
    </article>
  )
}

export default CartItem
