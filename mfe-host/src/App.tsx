import React from "react";
import ReactDOM from "react-dom/client";
import Header from "mfeUILibrary/Header";
import Sidebar from "mfeUILibrary/Sidebar";

import "./index.scss";
import { BrowserRouter, useRoutes } from "react-router-dom";
import { routes } from "./routes";
import { Provider } from "react-redux";
import store from "./store";

const navItems = [
  { to: "/", title: "Manage Products" },
  { to: "/category", title: "Manage Categories" },
];

const App = () => {
  const routeElements = useRoutes(routes);
  return (
    <div className="h-screen flex flex-col">
      <Header title={"Shell App Header"} />

      <div className="flex flex-1">
        <Sidebar navItems={navItems} />
        <main className="flex-1 bg-gray-50 p-4 overflow-auto">
          <React.Suspense fallback={<div>Loading...</div>}>
            {routeElements}
          </React.Suspense>
        </main>
      </div>
    </div>
  );
};
const rootElement = document.getElementById("app");
if (!rootElement) throw new Error("Failed to find the root element");

const root = ReactDOM.createRoot(rootElement as HTMLElement);

root.render(
  <BrowserRouter>
    <Provider store={store}>
      <App />
    </Provider>
  </BrowserRouter>
);
