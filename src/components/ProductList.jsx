function ProductList({
  categories,
  category,
  setCategory,
  visiblePlants,
  items,
  dispatch,
  addItem,
  currency,
}) {
  return (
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
  )
}

export default ProductList
