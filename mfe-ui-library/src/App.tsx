import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/header/Header";
import "./index.scss";

const App = () => (
  <div>
    <Header title="UI Library" />
  </div>
);
const rootElement = document.getElementById("app");
if (!rootElement) throw new Error("Failed to find the root element");

const root = ReactDOM.createRoot(rootElement as HTMLElement);

root.render(<App />);
