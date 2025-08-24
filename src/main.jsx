import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Element from "./screens/Element/Element";
import axios from "axios";
import { Provider } from "react-redux";
import store from "./store/store";
import App from "./App";

 axios.defaults.baseURL = "https://gifnodebackend.dotlinkertech.com/api/";
// axios.defaults.baseURL = "http://localhost:5173/api/";
// const isLocalhost = window.location.hostname === "localhost";

// axios.defaults.baseURL = isLocalhost
//   ? "http://localhost:5031/api/" // Localhost API
//   : "https://gifnodebackend.dotlinkertech.com/api/";

//"https://gif-node.onrender.com/api/"
createRoot(document.getElementById("app")).render(
  <Provider store={store}>
      <App />
  </Provider>
);
