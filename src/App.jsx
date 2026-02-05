import React from "react";
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import ProductP from "./components/ProductP.jsx";
import Cart from "./pages/Cart.jsx";
import Contact from "./pages/Contact.jsx";
import Checkout from "./pages/Checkout.jsx";
const App = () => {
	return (
		<Router>
		<div className="min-h-screen font-nunito bg-gryy">
		<Navbar />
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/shop" element={<Shop />} />
				<Route path="/ProductP" element={<ProductP />} />
				<Route path="/Cart" element={<Cart />} />
				<Route path="/Contact" element={<Contact />} />
				<Route path="/Checkout" element={<Checkout />} />
			</Routes>
		<Footer />
		</div>
		</Router>
	);
};

export default App;
