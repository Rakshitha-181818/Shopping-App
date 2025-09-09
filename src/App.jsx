import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Detaisofproduct from "./component/Detaisofproduct";
import Homepage from "./component/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./component/Footer";
import Navbar from "./component/Navbar";
import CartPage from "./component/CartPage";
import ProductListing from "./pages/ProductListing";
// import { Navbar } from 'react-bootstrap';

function App() {
  return (
    <>
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/products" element={<ProductListing />} />
          <Route path="/products/category/:category" element={<ProductListing />} />
          <Route path="/product-detail/:id" element={<Detaisofproduct />} />

          <Route path="/cart" element={<CartPage />} />
        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;
