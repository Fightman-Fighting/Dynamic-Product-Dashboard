import React from 'react';
import './FilterPanel.css';

const FilterPanel = ({ categories, selectedCategory, onCategoryChange }) => {
  return (
    <div className="filter-panel card">
      <div className="filter-panel-header">
        <h3 className="filter-panel-title">Filter Products</h3>
        <p className="filter-panel-subtitle">Choose a category to filter products</p>
      </div>
      
      <div className="filter-panel-content">
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`category-filter-btn ${
                selectedCategory === category ? 'active' : ''
              }`}
              onClick={() => onCategoryChange(category)}
            >
              <span className="category-name">{category}</span>
              <span className="category-count">
                {category === 'All' 
                  ? categories.length - 1 
                  : categories.filter(cat => cat === category).length
                }
              </span>
            </button>
          ))}
        </div>
        
        <div className="filter-info">
          <div className="info-item">
            <span className="info-label">Selected:</span>
            <span className="info-value">{selectedCategory}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Total Categories:</span>
            <span className="info-value">{categories.length - 1}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
