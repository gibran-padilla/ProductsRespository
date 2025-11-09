import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductList from './ProductList';
import AddProducts from './AddProducts';

const Products = () => {
  const [products, setProducts] = useState([]);
  const myURL = 'https://localhost:7029/api/Products'

  useEffect(() => {
    axios.get(myURL)
      .then(response => setProducts(response.data))
      .catch(error => console.error('Error fetching products:', error));
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${myURL}/${id}`);
      setProducts(products.filter(product => product.id !== id));
    } catch (error) {
      console.error('Error deleting product: ', error);
    }
  };

  return (
    <>
      <ProductList products={products} handleDelete={handleDelete}/>
      <AddProducts setProducts={setProducts} />
    </>
  );
};

export default Products;
