import React from "react";
import styles from "./Navbar.module.css";
import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Link to="/products" className={styles.brand}>
        Products
      </Link>

      <form className={styles.searchBox}>
        <input type="search" placeholder="Search..." />
        <button type="submit">Search</button>
      </form>
    </nav>
  );
}
