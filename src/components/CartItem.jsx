import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, removeItem } from '../redux/CartSlice.jsx'

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch()
  const cart = useSelector((state) => state.cart)
  const items = cart.items
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <main className="cart-page">
      <div className="cart-heading">
        <p className="eyebrow">Your selections</p>
        <h1>Shopping cart</h1>
        <p>{itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart</p>
      </div>

      {items.length === 0 ? (
        <div className="empty-cart">
          <span>🪴</span>
          <h2>Your cart is empty</h2>
          <p>Explore our collection and bring home a little greenery.</p>
          <button type="button" onClick={onContinueShopping}>Continue Shopping</button>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="cart-items" aria-label="Cart items">
            {items.map((item) => (
              <article className="cart-item" key={item.id} aria-label={`${item.name} cart item`}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>{item.category} · {currency.format(item.price)} each</p>
                  <strong>Subtotal: {currency.format(item.price * item.quantity)}</strong>
                </div>
                <div className="quantity" aria-label={`${item.name} quantity`}>
                  <button
                    type="button"
                    onClick={() => dispatch(decrement(item.id))}
                    aria-label={`Decrease ${item.name} quantity`}
                  >
                    -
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
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </section>

          <aside className="summary">
            <h2>Order summary</h2>
            <div><span>Items</span><strong>{itemCount}</strong></div>
            <div><span>Subtotal</span><strong>{currency.format(total)}</strong></div>
            <div><span>Shipping</span><strong>Free</strong></div>
            <hr />
            <div className="total"><span>Total</span><strong>{currency.format(total)}</strong></div>
            <button type="button" onClick={() => window.alert('Coming Soon')}>Checkout</button>
            <button type="button" className="continue" onClick={onContinueShopping}>
              Continue Shopping
            </button>
          </aside>
        </div>
      )}
    </main>
  )
}

export default CartItem
