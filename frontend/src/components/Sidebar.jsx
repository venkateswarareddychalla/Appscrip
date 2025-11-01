import { useState } from "react"
import "../App.css"

const Sidebar = ({ filters, setFilters, productCount, onHideFilters }) => {
  const [expandedFilters, setExpandedFilters] = useState({
    idealFor: false,
    occasion: false,
    work: false,
    fabric: false,
    segment: false,
    suitableFor: false,
    rawMaterials: false,
    pattern: false,
  })

  const filterOptions = {
    idealFor: ["All", "Men", "Women", "Kids", "Unisex"],
    occasion: ["All", "Casual", "Formal", "Party", "Everyday"],
    work: ["All", "Office", "Travel", "School", "Gym"],
    fabric: ["All", "Cotton", "Polyester", "Leather", "Canvas"],
    segment: ["All", "Premium", "Standard", "Budget", "Luxury"],
    suitableFor: ["All", "Work", "Casual", "Travel", "Sports"],
    rawMaterials: ["All", "Organic", "Recycled", "Synthetic", "Natural"],
    pattern: ["All", "Solid", "Striped", "Printed", "Patterned"],
  }

  const toggleAccordion = (filterId) => {
    setExpandedFilters((prev) => ({
      ...prev,
      [filterId]: !prev[filterId],
    }))
  }

  const handleCheckboxChange = (filterId, option) => {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(option)
        ? prev.categories.filter((item) => item !== option)
        : [...prev.categories, option],
    }))
  }



  return (
    <aside className="plp-sidebar">
      <div className="sidebar-section">
        <div className="sidebar-header">
          <span className="product-count">{productCount} PRODUCTS</span>
          <button className="hide-filters-btn" onClick={onHideFilters}>
            Hide Filters
          </button>
        </div>
      </div>

      {/* CUSTOMIZABLE checkbox */}
      <div className="sidebar-section">
        <label className="filter-label customizable-label">
          <input
            type="checkbox"
            className="filter-checkbox"
            checked={filters.categories.includes("CUSTOMIZABLE")}
            onChange={() => handleCheckboxChange("categories", "CUSTOMIZABLE")}
          />
          <span className="filter-text">CUSTOMIZABLE</span>
        </label>
      </div>



      {/* IDEAL FOR accordion */}
      <div className="sidebar-section">
        <button className="accordion-header" onClick={() => toggleAccordion("idealFor")}>
          <span>IDEAL FOR</span>
          <span className={`accordion-icon ${expandedFilters.idealFor ? "open" : ""}`}>{">"}</span>
        </button>
        {expandedFilters.idealFor && (
          <div className="accordion-content">
            <div className="filter-group">
              {filterOptions.idealFor.map((option) => (
                <label key={option} className="filter-label">
                  <input
                    type="checkbox"
                    className="filter-checkbox"
                    checked={filters.categories.includes(option)}
                    onChange={() => handleCheckboxChange("categories", option)}
                  />
                  <span className="filter-text">{option}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* OCCASION accordion */}
      <div className="sidebar-section">
        <button className="accordion-header" onClick={() => toggleAccordion("occasion")}>
          <span>OCCASION</span>
          <span className={`accordion-icon ${expandedFilters.occasion ? "open" : ""}`}>{">"}</span>
        </button>
        {expandedFilters.occasion && (
          <div className="accordion-content">
            <div className="filter-group">
              {filterOptions.occasion.map((option) => (
                <label key={option} className="filter-label">
                  <input
                    type="checkbox"
                    className="filter-checkbox"
                    checked={filters.categories.includes(option)}
                    onChange={() => handleCheckboxChange("categories", option)}
                  />
                  <span className="filter-text">{option}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* WORK accordion */}
      <div className="sidebar-section">
        <button className="accordion-header" onClick={() => toggleAccordion("work")}>
          <span>WORK</span>
          <span className={`accordion-icon ${expandedFilters.work ? "open" : ""}`}>{">"}</span>
        </button>
        {expandedFilters.work && (
          <div className="accordion-content">
            <div className="filter-group">
              {filterOptions.work.map((option) => (
                <label key={option} className="filter-label">
                  <input
                    type="checkbox"
                    className="filter-checkbox"
                    checked={filters.categories.includes(option)}
                    onChange={() => handleCheckboxChange("categories", option)}
                  />
                  <span className="filter-text">{option}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* FABRIC accordion */}
      <div className="sidebar-section">
        <button className="accordion-header" onClick={() => toggleAccordion("fabric")}>
          <span>FABRIC</span>
          <span className={`accordion-icon ${expandedFilters.fabric ? "open" : ""}`}>{">"}</span>
        </button>
        {expandedFilters.fabric && (
          <div className="accordion-content">
            <div className="filter-group">
              {filterOptions.fabric.map((option) => (
                <label key={option} className="filter-label">
                  <input
                    type="checkbox"
                    className="filter-checkbox"
                    checked={filters.categories.includes(option)}
                    onChange={() => handleCheckboxChange("categories", option)}
                  />
                  <span className="filter-text">{option}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* SEGMENT accordion */}
      <div className="sidebar-section">
        <button className="accordion-header" onClick={() => toggleAccordion("segment")}>
          <span>SEGMENT</span>
          <span className={`accordion-icon ${expandedFilters.segment ? "open" : ""}`}>{">"}</span>
        </button>
        {expandedFilters.segment && (
          <div className="accordion-content">
            <div className="filter-group">
              {filterOptions.segment.map((option) => (
                <label key={option} className="filter-label">
                  <input
                    type="checkbox"
                    className="filter-checkbox"
                    checked={filters.categories.includes(option)}
                    onChange={() => handleCheckboxChange("categories", option)}
                  />
                  <span className="filter-text">{option}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* SUITABLE FOR accordion */}
      <div className="sidebar-section">
        <button className="accordion-header" onClick={() => toggleAccordion("suitableFor")}>
          <span>SUITABLE FOR</span>
          <span className={`accordion-icon ${expandedFilters.suitableFor ? "open" : ""}`}>{">"}</span>
        </button>
        {expandedFilters.suitableFor && (
          <div className="accordion-content">
            <div className="filter-group">
              {filterOptions.suitableFor.map((option) => (
                <label key={option} className="filter-label">
                  <input
                    type="checkbox"
                    className="filter-checkbox"
                    checked={filters.categories.includes(option)}
                    onChange={() => handleCheckboxChange("categories", option)}
                  />
                  <span className="filter-text">{option}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* RAW MATERIALS accordion */}
      <div className="sidebar-section">
        <button className="accordion-header" onClick={() => toggleAccordion("rawMaterials")}>
          <span>RAW MATERIALS</span>
          <span className={`accordion-icon ${expandedFilters.rawMaterials ? "open" : ""}`}>{">"}</span>
        </button>
        {expandedFilters.rawMaterials && (
          <div className="accordion-content">
            <div className="filter-group">
              {filterOptions.rawMaterials.map((option) => (
                <label key={option} className="filter-label">
                  <input
                    type="checkbox"
                    className="filter-checkbox"
                    checked={filters.categories.includes(option)}
                    onChange={() => handleCheckboxChange("categories", option)}
                  />
                  <span className="filter-text">{option}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* PATTERN accordion */}
      <div className="sidebar-section">
        <button className="accordion-header" onClick={() => toggleAccordion("pattern")}>
          <span>PATTERN</span>
          <span className={`accordion-icon ${expandedFilters.pattern ? "open" : ""}`}>{">"}</span>
        </button>
        {expandedFilters.pattern && (
          <div className="accordion-content">
            <div className="filter-group">
              {filterOptions.pattern.map((option) => (
                <label key={option} className="filter-label">
                  <input
                    type="checkbox"
                    className="filter-checkbox"
                    checked={filters.categories.includes(option)}
                    onChange={() => handleCheckboxChange("categories", option)}
                  />
                  <span className="filter-text">{option}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      <button className="sidebar-button" onClick={() => setFilters({ categories: [], price: [0, 0], sortBy: "" })}>
        CLEAR ALL
      </button>
    </aside>
  )
}

export default Sidebar
