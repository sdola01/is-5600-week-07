import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { BASE_URL } from "../config";
import AddToCart from "./AddToCart";

export default function SingleView() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  const fetchProductById = async (id) => {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    const data = await res.json();
    return data;
  };

  useEffect(() => {
    const getProduct = async () => {
      const data = await fetchProductById(id);
      setProduct(data);
    };
    getProduct();
  }, [id]); // don't include fetchProductById since it's defined inside

  if (!product) return <div className="loading-spinner"></div>;

  return (
    <div className="pa4">
      <h1 className="f2">{product.name}</h1>
      <p>{product.description}</p>
      <p className="b">${product.price}</p>

      {/* Add to cart button */}
      <AddToCart product={product} />
    </div>
  );
}
