import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Products</h2>
      {products.map(product => (
        <div key={product._id}>
          <h3>{product.name} - ${product.price}</h3>
          <p>Category: {product.category}</p>
          <ul>
            {product.variants.map((v, index) => (
              <li key={index}>{v.color} - {v.size} - Stock: {v.stock}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
