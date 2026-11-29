import DiscountProducts from "./Components/DiscountProducts";
import "./index.css";
import "./App.css";
import Navbar from "./Components/Navbar";
import About from "./Components/About";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <div className="site-shell">
        <Navbar></Navbar>
        <Routes>
          <Route path="/about" element={<About />}></Route>
          <Route path="/" element={<DiscountProducts />}></Route>
        </Routes>
        <footer className="site-footer">
          <a className="brand brand--footer" href="/">
            <span className="brand__mark" aria-hidden="true">
              V
            </span>
            <span className="brand__text">
              <strong>V Mart</strong>
              <small>Good things for every day.</small>
            </span>
          </a>
          <p>
            Main Road, Near Desai Mahal, Porumamilla, Andhra Pradesh
          </p>
          <a href="tel:+919441156698">Call +91 94411 56698</a>
          <span>© {new Date().getFullYear()} V Mart</span>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
