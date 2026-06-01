import React, { createContext, useEffect, useState } from 'react';

// create context
export const ProductContext = createContext();

const ProductProvider = ({children}) => {
  const [ products, setProducts ] = useState([]);
  // fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      // オリジナルAPI localhost:3000/api/productsから
      const response = await fetch('http://localhost:3000/api/products');
      const data = await response.json();
      console.log(data);
      setProducts(data);
    };
    fetchProducts();
  },[]);
  return (
    // {{}}に注意
    <ProductContext.Provider value={{products}}>
      {children}
    </ProductContext.Provider>
  )
};

export default ProductProvider;
