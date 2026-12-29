import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { plants } from './data/plants'
import { addItem, decrement, increment, removeItem } from './redux/CartSlice'
import './App.css'

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

function App() {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.cart.items)
  const [category, setCategory] = useState('All')
  const [page, setPage] = useState('shop')

  const categories = ['All', ...new Set(plants.map((plant) => plant.category))]
  const visiblePlants = useMemo(
    () => (category === 'All' ? plants : plants.filter((plant) => plant.category === category)),
    [category],
  )
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className="app">
      <header className="navbar">
        <button className="brand" onClick={() => setPage('shop')} aria-label="Paradise Nursery home">
          <span className="brand-icon">🌿</span>
          <span>Paradise Nursery</span>
        </button>
        <nav>
          <button className={page === 'shop' ? 'active' : ''} onClick={() => setPage('shop')}>Plants</button>
          <button className="cart-link" onClick={() => setPage('cart')}>
            <span>Cart</span>
            <span className="cart-count">{itemCount}</span>
          </button>
</nav>
      </header>

      {page === 'shop' ? (
        <main>
          <section className="hero">
            <div>
              <p className="eyebrow">Bring nature home</p>
              <h1>Grow a little<br />happiness.</h1>
              <p className="hero-copy">Thoughtfully selected houseplants to make every corner feel more alive.</p>
            </div>
            <div className="hero-art" aria-hidden="true">
              <span>🌿</span>
            </div>
          </section>

          <section className="catalog">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Our collection</p>
                <h2>Find your perfect plant</h2>
              </div>
              <p>{visiblePlants.length} plants</p>
            </div>
            <div className="filters" aria-label="Plant categories">
              {categories.map((name) => (
                <button
                  key={name}
                  className={category === name ? 'selected' : ''}
                  onClick={() => setCategory(name)}
                >
                  {name}
                </button>
              ))}
            </div>
            <div className="product-grid">
              {visiblePlants.map((plant) => {
                const inCart = items.find((item) => item.id === plant.id)
                return (
                  <article className="product-card" key={plant.id}>
                    <div className="product-image">
                      <img src={plant.image} alt={plant.name} />
                      <span>{plant.category}</span>
                    </div>
                    <div className="product-info">
                      <h3>{plant.name}</h3>
                      <p>{plant.description}</p>
                      <div className="product-bottom">
                        <strong>{currency.format(plant.price)}</strong>
                        <button
                          className={inCart ? 'added' : ''}
                          onClick={() => dispatch(addItem(plant))}
                        >
                          {inCart ? `In cart (${inCart.quantity})` : 'Add to cart'}
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        </main>
      ) : (
        <main className="cart-page">
          <div className="cart-heading">
            <p className="eyebrow">Your selections</p>
            <h1>Shopping cart</h1>
            <p>{itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart</p>
          </div>
          {items.length === 0 ? (
            <div className="empty-cart">
              <span>🪴</span>
              <h2>Your cart is waiting to grow</h2>
              <p>Explore our collection and bring home a little greenery.</p>
              <button onClick={() => setPage('shop')}>Browse plants</button>
            </div>
          ) : (
            <div className="cart-layout">
              <section className="cart-items">
                {items.map((item) => (
                  <article className="cart-item" key={item.id}>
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
                ))}
              </section>
              <aside className="summary">
                <h2>Order summary</h2>
                <div><span>Subtotal</span><strong>{currency.format(subtotal)}</strong></div>
                <div><span>Shipping</span><strong>Free</strong></div>
                <hr />
                <div className="total"><span>Total</span><strong>{currency.format(subtotal)}</strong></div>
                <button onClick={() => window.alert('Thank you! Checkout is coming soon.')}>Checkout</button>
                <button className="continue" onClick={() => setPage('shop')}>Continue shopping</button>
              </aside>
            </div>
          )}
        </main>
      )}
      <footer>
        <p>Paradise Nursery · Plants for happier living</p>
      </footer>
    </div>
  )
}

export default App
