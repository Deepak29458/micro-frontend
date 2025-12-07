import React, { useState } from "react";
import "./App.css";
import RemoteAppModule from "./modules/AppModule";
import RemoteExtModule from "./modules/ExternalModule";

function App() {
  // Step 1: Define dynamic tabs with content
  const tabs = [
    {
      title: "Mobile",
      img: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/cd6aca4f61e8ea95.png?q=100",
      content: "This is Mobile tab content",
    },
    {
      title: "TVs & Appliances",
      img: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/9c64dfa667885ca9.png?q=100",
      content: <RemoteAppModule></RemoteAppModule>,
    },
    {
      title: "Fashion",
      img: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/ec2982e5564fe07c.png?q=100",
      content: <RemoteExtModule></RemoteExtModule>,
    },
  ];

  // Step 2: State to track active tab
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="App">
      <header className="App-header">
        {/* Header with search and login/cart */}
        <nav className="navbar bg-body-tertiary mb-3">
          <div className="container d-flex align-items-center">
            <a className="navbar-brand" href="#">
              <img
                src="/docs/5.3/assets/brand/bootstrap-logo.svg"
                alt="Bootstrap"
                width="30"
                height="24"
              />
            </a>

            <form className="flex-grow-1 mx-3" role="search">
              <input
                className="form-control"
                type="search"
                placeholder="Search for Products and more ..."
                aria-label="Search"
              />
            </form>

            <a className="navbar-brand d-flex align-items-center me-3" href="#">
              <img
                width="40"
                height="40"
                src="https://img.icons8.com/ios-glyphs/60/test-account.png"
                alt="test-account"
                className="me-1"
              />
              Login
            </a>

            <a className="nav-link d-flex align-items-center" href="#">
              <img
                width="30"
                height="30"
                src="https://img.icons8.com/ios/50/shopping-cart-loaded--v1.png"
                alt="shopping-cart"
                className="me-1"
              />
              Cart
            </a>
          </div>
        </nav>

        {/* Sub-header with dynamic tabs */}
        <div className="Sub-header mb-3">
          <nav className="nav nav-fill">
            {tabs.map((tab, index) => (
              <a
                key={index}
                className={`nav-link d-flex flex-column align-items-center ${
                  activeTab === index ? "active" : ""
                }`}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveTab(index);
                }}
              >
                <img
                  src={tab.img}
                  alt={tab.title}
                  width="60"
                  height="60"
                  className="me-1"
                />
                {tab.title}
              </a>
            ))}
          </nav>
        </div>

        {/* Tab content */}
        <div className="">
          <div className="tab-content bg-light p-3 rounded">
            <p>{tabs[activeTab].content}</p>
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;
