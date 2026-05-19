import { products } from "../../data/Product";
import "../../data/Product";
import "../../styles/sidebar.css";

export default function Sidebar({ setSelected, isOpen, setIsOpen }) {

  const categories = [...new Set(products.map(p => p.category || p.name))];

  return (
    <>
      {isOpen && (
        <div
          className="overlay"
          onClick={() => setIsOpen(false)}
        />
      )}
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>

        <h3>Categories</h3>

        <ul>
          <li onClick={() => { setSelected(null); setIsOpen(false); }}>
            All Products
          </li>

          {categories.map((cat, i) => (
            <li key={i} onClick={() => { setSelected(cat); setIsOpen(false); }}>
              {cat}
            </li>
          ))}
        </ul>

      </aside>
    </>
  );
}

