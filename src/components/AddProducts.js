import { useState } from "react";
import axios from 'axios';

function AddProducts({setProducts}) {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        const product = {
            name: name,
            price: parseFloat(price),
        };
    

    try {
        const response = await axios.post('https://localhost:7029/api/Products', product);
        setMessage(` Product added: ${response.data.name} (ID: ${response.data.id})`);
        setName('');
        setPrice('');
        setProducts(prev=> [...prev, response.data])

    } catch (error) {
        console.error('Error adding product: ', error);
        setMessage('Failed to add product. Check console for details.');
    }
};

return (
    <div>
        <h2>Add New Product</h2>
        <form onSubmit={handleSubmit}>
            <input
             type='text'
             placeholder="Product Name"
             value={name}
             onChange={(e) => setName(e.target.value)}
             required
            />
            <input 
             type="number"
             placeholder="Price"
             value={price}
             onChange={(e) => setPrice(e.target.value)}
             required
            />
            <button type="submit">submit</button>
        </form>
        {message && <p>{message}</p>}

    </div>
  );
};  

export default AddProducts;