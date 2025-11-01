import { useState } from "react"
import "../App.css"

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false)

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image || "/placeholder.svg"} alt={product.name} className="product-image" />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="pricing-row">
          <p className="product-pricing-text">Sign up or Create an account to see pricing</p>
        <button
            className={`wishlist-btn-inline ${isWishlisted ? "wishlisted" : ""}`}
            onClick={() => setIsWishlisted(!isWishlisted)}
            aria-label="Add to wishlist"
          >
            {isWishlisted ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
