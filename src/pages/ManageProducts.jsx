import { useEffect, useState } from 'react';
import api from '../services/api';

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState('');
  const [message, setMessage] = useState('');

  const fetchProducts = async () => {
    try {
      const response = await api.get('/products');
      setProducts(response.data);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to load products.');
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    try {
      const response = await api.post('/products', { name, description, price: Number(price), image, category });
      setProducts((current) => [response.data, ...current]);
      setName('');
      setDescription('');
      setPrice('');
      setImage('');
      setCategory('');
      setMessage('Product added successfully.');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to add product.');
    }
  };

  return (
    <section>
      <h1 className="page-title">Manage Products</h1>
      {message && <div className="notice">{message}</div>}
      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="product-name">Name</label>
            <input
              id="product-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="product-description">Description</label>
            <input
              id="product-description"
              type="text"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              required
            />
          </div>
          <div className="inline-grid">
            <div className="input-group">
              <label htmlFor="product-price">Price</label>
              <input
                id="product-price"
                type="number"
                min="0"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <label htmlFor="product-category">Category</label>
              <input
                id="product-category"
                type="text"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <label htmlFor="product-image">Image URL</label>
              <input
                id="product-image"
                type="url"
                value={image}
                onChange={(event) => setImage(event.target.value)}
                required
              />
            </div>
          </div>
          <button type="submit" className="submit-button">
            Add Product
          </button>
        </form>
      </div>
      <div className="grid product-grid" style={{ marginTop: '1.5rem' }}>
        {products.map((product) => (
          <article className="card" key={product._id}>
            <img src={product.image} alt={product.name} />
            <div className="card-body">
              <h2>{product.name}</h2>
              <p>{product.description}</p>
              {product.category && <p className="product-category">Category: {product.category}</p>}
            </div>
            <div className="card-footer">
              <span>₹{product.price}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ManageProducts;
