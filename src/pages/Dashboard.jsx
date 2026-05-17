import { useState, useEffect } from "react";
import { products } from "../data/Product";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import "./Dashboard.css";

export default function Dashboard() {
  const [selected, setSelected] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();

  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/");
    }
  }, [isLoggedIn, navigate]);

  const filteredProducts = selected
    ? products.filter(
        (item) => (item.category || item.name) === selected
      )
    : products;

  return (
    <div>
      <Navbar setIsOpen={setIsOpen} />

      <div className="dashboard-layout">
        <Sidebar
          setSelected={setSelected}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />

        <div className="products-container">
          {filteredProducts.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}