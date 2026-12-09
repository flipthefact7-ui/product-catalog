
function ProductCard({
  title,
  price,
  category = "General",
  inStock,
  onAddToCart,
  children,
  image,
}) {
  return (
    <article className={`product-card ${!inStock ? "out-of-stock" : ""}`}>

      <div className="product-image">
        <img src={image} alt={title} loading="lazy" />

        {children}
      </div>

      <div className="product-info">
        <p className="product-category">{category}</p>

        <h3>{title}</h3>

        <p className="product-price">
          ₱{price.toLocaleString("en-PH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </p>

        <div className="product-bottom">
          <span className={`stock-status ${inStock ? "available" : "unavailable"}`}>
            <span className="stock-dot"></span>
            {inStock ? "In Stock" : "Out of Stock"}
          </span>

          <button
            className="add-button"
            onClick={() => onAddToCart(title)}
            disabled={!inStock}
          >
            {inStock ? "Add to Cart +" : "Unavailable"}
          </button>
        </div>
      </div>

    </article>
  );
}

export default ProductCard;
