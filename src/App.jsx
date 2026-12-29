import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { plants } from './data/plants'
import AboutUs from './components/AboutUs.jsx'
import CartItem from './components/CartItem.jsx'
import ProductList from './components/ProductList.jsx'
import { addItem } from './redux/CartSlice.jsx'
import './App.css'

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

function App() {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.cart.items)
  const [page, setPage] = useState('landing')
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="app">
      {page === 'landing' ? (
        <main className="landing-page">
          <div className="landing-content">
            <p className="eyebrow">Your greener life starts here</p>
            <h1>Welcome to Paradise Nursery</h1>
            <p>Discover thoughtfully selected houseplants and bring a little paradise home.</p>
            <button type="button" onClick={() => setPage('shop')}>Get Started</button>
          </div>
        </main>
      ) : page === 'shop' ? (
        <>
          <ProductList
            plants={plants}
            items={items}
            itemCount={itemCount}
            dispatch={dispatch}
            addItem={addItem}
            currency={currency}
            setPage={setPage}
          />
        </>
      ) : page === 'about' ? (
        <main>
          <AboutUs />
        </main>
      ) : (
        <CartItem onContinueShopping={() => setPage('shop')} />
      )}
      <footer>
        <p>Paradise Nursery · Plants for happier living</p>
      </footer>
    </div>
  )
}

export default App
