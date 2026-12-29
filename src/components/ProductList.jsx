function ProductList({
  plants,
  items,
  itemCount,
  dispatch,
  addItem,
  currency,
  setPage,
}) {
  const categories = ['Tropical', 'Low Light', 'Flowering']

  return (
    <>
      <header className="navbar">
        <button className="brand" onClick={() => setPage('landing')} aria-label="Paradise Nursery home">
          <span className="brand-icon">🌿</span>
          <span>Paradise Nursery</span>
        </button>
        <nav aria-label="Main navigation">
          <button className="active" onClick={() => setPage('shop')}>Plants</button>
          <button onClick={() => setPage('about')}>About</button>
          <button className="cart-link" onClick={() => setPage('cart')} aria-label={`Open cart with ${itemCount} items`}>
            <span aria-hidden="true">🛒</span>
            <span>Cart</span>
            <span className="cart-count" aria-live="polite">{itemCount}</span>
          </button>
        </nav>
      </header>

      <main className="catalog">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Our collection</p>
            <h2>Find your perfect plant</h2>
          </div>
          <p>{plants.length} plants</p>
        </div>

        {categories.map((category) => {
          const categoryPlants = plants.filter((plant) => plant.category === category)

          return (
            <section className="plant-category" key={category} aria-labelledby={`${category}-heading`}>
              <h3 id={`${category}-heading`}>{category}</h3>
              <div className="product-grid">
                {categoryPlants.map((plant) => {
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
                            disabled={Boolean(inCart)}
                            onClick={() => dispatch(addItem(plant))}
                          >
                            {inCart ? 'Added to Cart' : 'Add to Cart'}
                          </button>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            </section>
          )
        })}
      </main>
    </>
  )
}

export default ProductList
