import React from "react";
import "./ProductList.css";
import ProductItem from "./ProductItem";

export default function ProductList({ movies }) {
  return (
    <section className="product-list">
      <h1 className="list-title">Now Showing</h1>

      <div className="list-box">
        {movies.length === 0 ? (
          <h1>No movies found</h1>
        ) : (
          movies.map((m, index) => {
            return <ProductItem key={index} movie={m} no={index} />;
          })
        )}
      </div>
    </section>
  );
}