import React from "react";
import ReactDOM from "react-dom/client";
import {Provider} from "react-redux";

import {BrowserRouter} from "react-router";
import App from "./src/App";


import "./src/styles/reset.module.scss";

import {store} from "./src/redux/store";
import "./src/styles/globalStyles.module.scss";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Provider store={store}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </Provider>
);
