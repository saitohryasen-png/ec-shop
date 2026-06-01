import React, { createContext, useEffect, useState } from 'react';

export const ProductContext = createContext();

const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      // const response = await fetch('http://localhost:3000/api/products');
      const response = await fetch((process.env.REACT_APP_API_URL || 'http://localhost:3000') + '/api/products');
      const data = await response.json();
      console.log(data);
      setProducts(data);
    };
    fetchProducts();
  }, []);
  return (
    <ProductContext.Provider value={{ products }}>
      {children}
    </ProductContext.Provider>
  )
};

export default ProductProvider;

// const ProductContext = () => {
//   return <div>ProductContext</div>;
// };

// export default ProductContext;
