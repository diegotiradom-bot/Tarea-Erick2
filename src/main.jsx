import { StrictMode } from 'react'

import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router-dom";
import ReactDOM from "react-dom/client";
import { AlumnoProvider } from "./context/AlumnoContext";


ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AlumnoProvider>
      <App />
    </AlumnoProvider>
  </BrowserRouter>
);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
