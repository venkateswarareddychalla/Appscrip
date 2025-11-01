import ProductCard from "./ProductCard"
import "../App.css"

const ProductGrid = ({
  products,
  showFilters = true,
  onShowFilters,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  currentPage,
  totalPages,
  onPageChange,
}) => {
  return (
    <div className="plp-content">
      <div className="content-controls">
        {!showFilters && (
          <button className="show-filters-btn-inline" onClick={onShowFilters}>
            FILTERS
          </button>
        )}
        <input
          type="text"
          placeholder="Search products..."
          className="search-input-main"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <div className="sort-control">
          <label htmlFor="sort" className="sort-label">
            SORT BY:
          </label>
          <select id="sort" className="sort-select" value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
            <option value="recommended">Recommended</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      <div className={`product-grid ${showFilters ? 'grid-3-cols' : 'grid-4-cols'}`}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            className={`pagination-btn ${page === currentPage ? 'active' : ''}`}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}
        {currentPage < totalPages && (
          <button
            className="pagination-btn next"
            onClick={() => onPageChange(currentPage + 1)}
          >
            Next
          </button>
        )}
      </div>
    </div>
  )
}

export default ProductGrid
