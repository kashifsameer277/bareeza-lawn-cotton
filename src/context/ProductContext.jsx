
import { createContext, useState, useEffect } from "react";
import initialProducts from "../data/products";

export const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("bareeza-products");

    return savedProducts
      ? JSON.parse(savedProducts)
      : initialProducts;
  });

  useEffect(() => {
    localStorage.setItem(
      "bareeza-products",
      JSON.stringify(products)
    );
  }, [products]);

  const addProduct = (newProduct) => {
    setProducts((previousProducts) => [
      ...previousProducts,
      newProduct,
    ]);
  };

  return (
    <ProductContext.Provider
      value={{ products, addProduct }}
    >
      {children}
    </ProductContext.Provider>
  );
}
