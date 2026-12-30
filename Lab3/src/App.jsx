import React, { useState } from "react";
import "./App.css";
import {
  Laptop,
  Smartphone,
  Headphones,
  Watch,
  Keyboard,
  Mouse,
  Speaker,
  Shirt,
  Footprints,
  Package,
  Milk,
  Apple,
  Coffee,
  Search,
} from "lucide-react";
function App() {
  // Product data
  const products = [
    {
      id: 1,
      name: "Laptop",
      category: "Electronics",
      price: 50000,
      quantity: 5,
      image: "💻",
    },
    {
      id: 2,
      name: "Mobile Phone",
      category: "Electronics",
      price: 20000,
      quantity: 0,
      image: "📱",
    },
    {
      id: 3,
      name: "Headphones",
      category: "Electronics",
      price: 2500,
      quantity: 8,
      image: "🎧",
    },
    {
      id: 4,
      name: "Smart Watch",
      category: "Electronics",
      price: 3500,
      quantity: 4,
      image: "⌚",
    },
    {
      id: 5,
      name: "Keyboard",
      category: "Electronics",
      price: 1200,
      quantity: 7,
      image: "⌨️",
    },
    {
      id: 6,
      name: "Computer Mouse",
      category: "Electronics",
      price: 600,
      quantity: 12,
      image: "🖱️",
    },
    {
      id: 7,
      name: "Bluetooth Speaker",
      category: "Electronics",
      price: 1800,
      quantity: 0,
      image: "🔊",
    },

    {
      id: 8,
      name: "T-Shirt",
      category: "Clothing",
      price: 800,
      quantity: 10,
      image: "👕",
    },
    {
      id: 9,
      name: "Jeans",
      category: "Clothing",
      price: 1500,
      quantity: 3,
      image: "👖",
    },
    {
      id: 10,
      name: "Running Shoes",
      category: "Clothing",
      price: 2200,
      quantity: 6,
      image: "👟",
    },
    {
      id: 11,
      name: "Jacket",
      category: "Clothing",
      price: 2500,
      quantity: 4,
      image: "🧥",
    },
    {
      id: 12,
      name: "Cap",
      category: "Clothing",
      price: 400,
      quantity: 15,
      image: "🧢",
    },
    {
      id: 13,
      name: "Socks",
      category: "Clothing",
      price: 200,
      quantity: 20,
      image: "🧦",
    },

    {
      id: 14,
      name: "Rice",
      category: "Grocery",
      price: 600,
      quantity: 20,
      image: "🍚",
    },
    {
      id: 15,
      name: "Milk",
      category: "Grocery",
      price: 60,
      quantity: 0,
      image: "🥛",
    },
    {
      id: 16,
      name: "Bread",
      category: "Grocery",
      price: 50,
      quantity: 12,
      image: "🍞",
    },
    {
      id: 17,
      name: "Apples",
      category: "Grocery",
      price: 180,
      quantity: 8,
      image: "🍎",
    },
    {
      id: 18,
      name: "Cooking Oil",
      category: "Grocery",
      price: 150,
      quantity: 10,
      image: "🫗",
    },
    {
      id: 19,
      name: "Coffee",
      category: "Grocery",
      price: 450,
      quantity: 5,
      image: "☕",
    },
    {
      id: 20,
      name: "Chocolate",
      category: "Grocery",
      price: 100,
      quantity: 0,
      image: "🍫",
    },
  ];
  // Search
  const [searchText, setSearchText] = useState("");
  const [search, setSearch] = useState("");
  // Category
  const [category, setCategory] = useState("All");
  // Availability
  const [availability, setAvailability] = useState("All");
  // Price
  const [priceOption, setPriceOption] = useState("Any Price");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(50000);
  //  SEARCH 
  const handleSearch = () => {
    setSearch(searchText);
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };
  //  CATEGORY 
  const handleCategoryChange = (value) => {
    setCategory(value);
  };
  //  AVAILABILITY 
  const handleAvailabilityChange = (value) => {
    setAvailability(value);
  };
  // PRICE OPTIONS 
  const handlePriceOption = (option) => {
    setPriceOption(option);
    if (option === "Any Price") {
      setMinPrice(0);
      setMaxPrice(50000);
    }
    if (option === "Up to ₹200") {
      setMinPrice(0);
      setMaxPrice(200);
    }
    if (option === "₹200 - ₹1,000") {
      setMinPrice(200);
      setMaxPrice(1000);
    }
    if (option === "Over ₹1,000") {
      setMinPrice(1000);
      setMaxPrice(50000);
    }
  };
  //  MIN PRICE 
  const handleMinPrice = (value) => {
    let newValue = Number(value);
    if (newValue < 0) {
      newValue = 0;
    }
    if (newValue > maxPrice) {
      newValue = maxPrice;
    }
    setMinPrice(newValue);
    setPriceOption("");
  };
  //  MAX PRICE 
  const handleMaxPrice = (value) => {
    let newValue = Number(value);
    if (newValue > 50000) {
      newValue = 50000;
    }
    if (newValue < minPrice) {
      newValue = minPrice;
    }
    setMaxPrice(newValue);
    setPriceOption("");
  };
  //  FILTER PRODUCTS 
  const filteredProducts = products.filter((product) => {
    // Search
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());
    // Category
    const matchesCategory =
      category === "All" ||
      product.category === category;
    // Availability
    let matchesAvailability = true;
    if (availability === "In Stock") {
      matchesAvailability = product.quantity > 0;
    }
    if (availability === "Out of Stock") {
      matchesAvailability = product.quantity === 0;
    }
    // Price
    const matchesPrice =
      product.price >= minPrice &&
      product.price <= maxPrice;
    return (
      matchesSearch &&
      matchesCategory &&
      matchesAvailability &&
      matchesPrice
    );
  });
  return (
    <div className="app">
      {/* NAVBAR  */}
      <nav className="navbar">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search products..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button onClick={handleSearch}>
            Search
          </button>
        </div>
      </nav>
      {/*  MAIN  */}
      <div className="main-container">
        {/*  SIDEBAR  */}
        <aside className="sidebar">
          <h2>Filters</h2>
          {/* CATEGORY */}
          <div className="filter-section">
            <h3>Category</h3>
            <label>
              <input
                type="checkbox"
                checked={category === "All"}
                onChange={() =>
                  handleCategoryChange("All")
                }
              />
              All
            </label>
            <label>
              <input
                type="checkbox"
                checked={category === "Electronics"}
                onChange={() =>
                  handleCategoryChange("Electronics")
                }
              />
              Electronics
            </label>
            <label>
              <input
                type="checkbox"
                checked={category === "Clothing"}
                onChange={() =>
                  handleCategoryChange("Clothing")
                }
              />
              Clothing
            </label>
            <label>
              <input
                type="checkbox"
                checked={category === "Grocery"}
                onChange={() =>
                  handleCategoryChange("Grocery")
                }
              />
              Grocery
            </label>
          </div>
          {/* PRICE */}
          <div className="filter-section">

            <h3>Price</h3>

            <label>
              <input
                type="checkbox"
                checked={priceOption === "Any Price"}
                onChange={() =>
                  handlePriceOption("Any Price")
                }
              />
              Any Price
            </label>

            <label>
              <input
                type="checkbox"
                checked={priceOption === "Up to ₹200"}
                onChange={() =>
                  handlePriceOption("Up to ₹200")
                }
              />
              Up to ₹200
            </label>

            <label>
              <input
                type="checkbox"
                checked={priceOption === "₹200 - ₹1,000"}
                onChange={() =>
                  handlePriceOption("₹200 - ₹1,000")
                }
              />
              ₹200 - ₹1,000
            </label>

            <label>
              <input
                type="checkbox"
                checked={priceOption === "Over ₹1,000"}
                onChange={() =>
                  handlePriceOption("Over ₹1,000")
                }
              />
              Over ₹1,000
            </label>
            {/* CUSTOM PRICE */}
            <div className="custom-price">
              <h4>Custom Price Range</h4>
              {/* MIN / MAX INPUTS */}
              <div className="price-inputs">
                <div>
                  <span>Min (Rs.)</span>
                  <input
                    type="number"
                    min="0"
                    max={maxPrice}
                    value={minPrice}
                    onChange={(e) =>
                      handleMinPrice(e.target.value)
                    }
                  />
                </div>
                <div>
                  <span>Max (Rs.)</span>
                  <input
                    type="number"
                    min={minPrice}
                    max="50000"
                    value={maxPrice}
                    onChange={(e) =>
                      handleMaxPrice(e.target.value)
                    }
                  />
                </div>

              </div>
              {/* TWO-HANDLE SLIDER */}
              <div className="range-slider">
                <div className="slider-track"></div>
                <div
                  className="slider-selected"
                  style={{
                    left: `${(minPrice / 50000) * 100}%`,
                    right: `${100 - (maxPrice / 50000) * 100}%`,
                  }}
                ></div>
                {/* MIN HANDLE */}
                <input
                  type="range"
                  min="0"
                  max="50000"
                  step="100"
                  value={minPrice}
                  onChange={(e) =>
                    handleMinPrice(e.target.value)
                  }
                  className="range-min"
                />
                {/* MAX HANDLE */}
                <input
                  type="range"
                  min="0"
                  max="50000"
                  step="100"
                  value={maxPrice}
                  onChange={(e) =>
                    handleMaxPrice(e.target.value)
                  }
                  className="range-max"
                />
              </div>
              <div className="range-labels">
                <span>₹0</span>
                <span>₹50,000</span>
              </div>
            </div>
          </div>
          {/* AVAILABILITY */}
          <div className="filter-section">
            <h3>Availability</h3>
            <label>
              <input
                type="checkbox"
                checked={availability === "All"}
                onChange={() =>
                  handleAvailabilityChange("All")
                }
              />
              All
            </label>
            <label>
              <input
                type="checkbox"
                checked={availability === "In Stock"}
                onChange={() =>
                  handleAvailabilityChange("In Stock")
                }
              />
              In Stock
            </label>
            <label>
              <input
                type="checkbox"
                checked={availability === "Out of Stock"}
                onChange={() =>
                  handleAvailabilityChange("Out of Stock")
                }
              />
              Out of Stock
            </label>
          </div>
        </aside>
        {/*  PRODUCTS  */}
        <main className="products-area">
          <div className="products-header">
            <div>
              <h1>Online Shopping Product Catalog</h1>
            </div>
            <span className="product-count">
              {filteredProducts.length} products
            </span>
          </div>
          {/* PRODUCT GRID */}
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <div
                className="product-card"
                key={product.id}
              >
                {/* STOCK LABEL */}
                {product.quantity > 0 ? (
                  <span className="stock-label in-stock">
                    IN STOCK
                  </span>

                ) : (
                  <span className="stock-label out-stock">
                    OUT OF STOCK
                  </span>

                )}
                {/* PRODUCT IMAGE */}
                <div className="product-image">
                  {product.image}
                </div>
                {/* PRODUCT DETAILS */}
                <div className="product-info">
                  <div className="name-category">
                    <h2>
                      {product.name}
                    </h2>
                    <span className="category-text">
                      {product.category}
                    </span>
                  </div>
                  {/* PRICE */}
                  <p className="product-price">
                    ₹{product.price}
                  </p>
                  {/* QUANTITY */}
                  {product.quantity > 0 ? (
                    <p className="available">
                      {product.quantity} available
                    </p>
                  ) : (
                    <p className="not-available">
                      0 available
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
          {/* NO RESULTS */}
          {filteredProducts.length === 0 && (
            <div className="no-results">
              <h2>No products found</h2>
              <p>Try changing your search or filters.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
export default App;