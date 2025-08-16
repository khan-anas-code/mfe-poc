import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.scss";
import ProductListing from "./pages/ProductListing";

const App = () => {
  return <ProductListing />;
 
};
const rootElement = document.getElementById("app");
if (!rootElement) throw new Error("Failed to find the root element");

const root = ReactDOM.createRoot(rootElement as HTMLElement);

root.render(<App />);
