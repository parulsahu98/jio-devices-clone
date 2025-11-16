import "./ProductCard.css";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        {product.badge && (
          <span
            className={`product-badge ${
              product.badge === "NEW LAUNCH" ? "badge-new" : "badge-trending"
            }`}
          >
            {product.badge}
          </span>
        )}
        <img src={product.image} alt={product.name} className="product-image" />
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>

        <div className="product-pricing">
          <div className="price-row">
            <span className="current-price">{product.currentPrice}</span>
            {product.originalPrice && (
              <span className="original-price">{product.originalPrice}</span>
            )}
            {product.discount && (
              <span className="discount-badge">SAVE {product.discount}%</span>
            )}
          </div>
        </div>

        <div className="product-actions">
          <button className="btn-primary">Buy on JioMart</button>
          {product.hasLearnMore && (
            <a href="#" className="learn-more-link">
              Learn more
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
