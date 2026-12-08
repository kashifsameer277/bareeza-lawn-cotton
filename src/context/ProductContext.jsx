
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
const deleteProduct = (productCode) => {
  setProducts((previousProducts) =>
    previousProducts.filter(
      (product) => product.code !== productCode
    )
  );
};
const updateProduct = (updatedProduct) => {
  setProducts((previousProducts) =>
    previousProducts.map((product) =>
      product.code === updatedProduct.code
        ? updatedProduct
        : product
    )
  );
};
  return (
    <ProductContext.Provider
      value={{ products, addProduct, deleteProduct, updateProduct }}
    >
      {children}
    </ProductContext.Provider>
  );
}
