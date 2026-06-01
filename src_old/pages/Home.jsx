import React, { useContext } from 'react';

import { ProductContext } from '../contexts/ProductContext';

const Home = () => {
  const {products} = useContext(ProductContext);
  // console.log(products);
  // get only men's & women's clothing category
  const filteredProducts = products.filter((item) => {
    return (
      item.category === "men's clothing" || item.category === "women's clothing"
    );
  });
  // console.log(filteredProducts);
  return (
    <section className='p-16'>
      <div className="cotntainer mx-auto">
        {filteredProducts.map((product) => {
          return <div key={product.id}>{product.title}</div>
        })}
      </div>
    </section>
)};

export default Home;
