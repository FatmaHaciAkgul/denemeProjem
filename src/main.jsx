import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Car from './Car.jsx'

let x = [1964, 1965, 1966];
let y = {name: "Ford", model: "Mustang"};
let marka = "Renault";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <Car brand="Ford" model="Mustang" color="red" year={1969} />
    <App />
  </StrictMode>,
)
