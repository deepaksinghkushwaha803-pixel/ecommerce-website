import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const ProductDetails = ({ addToCart }) => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');



  useEffect(() => {

    const fetchProduct = async () => {

      try {

        const response = await api.get(`/products/${id}`);

        setProduct(response.data);

      } catch (err) {

        setError('Product not found');

      }

    };


    fetchProduct();

  }, [id]);



  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };


  const decreaseQuantity = () => {

    if (quantity > 1) {
      setQuantity(quantity - 1);
    }

  };



  const handleAddToCart = () => {

    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    navigate('/checkout');

  };



  const buyNow = () => {

    addToCart(product);

    navigate('/checkout');

  };



  if (error) {
    return (
      <div className="notice">
        {error}
      </div>
    );
  }



  if (!product) {

    return (
      <h2>
        Loading...
      </h2>
    );

  }



  return (

    <section className="product-details">


      <div className="product-image">

        <img
          src={product.image}
          alt={product.name}
        />

      </div>



      <div className="product-info">


        <h1>
          {product.name}
        </h1>


        <p className="description">
          {product.description}
        </p>


        <h2 className="price">
          ₹{product.price}
        </h2>



        <div className="quantity-box">

          <button onClick={decreaseQuantity}>
            -
          </button>


          <span>
            {quantity}
          </span>


          <button onClick={increaseQuantity}>
            +
          </button>

        </div>



        <div className="product-buttons">


          <button
            className="button"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>



          <button
            className="buy-button"
            onClick={buyNow}
          >
            Buy Now
          </button>


        </div>



      </div>


    </section>

  );

};


export default ProductDetails;