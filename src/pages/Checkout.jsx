import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Checkout = ({ cart, totalAmount, clearCart }) => {

  const [message, setMessage] = useState("");
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  const navigate = useNavigate();



  const increaseQty = (id) => {

    const updatedCart = cart.map((item)=>{

      if(item._id === id){

        return {
          ...item,
          quantity:item.quantity + 1
        };

      }

      return item;

    });


    localStorage.setItem(
      "bm_cart",
      JSON.stringify(updatedCart)
    );

    window.location.reload();

  };




  const decreaseQty = (id)=>{


    const updatedCart = cart.map((item)=>{


      if(item._id === id && item.quantity > 1){

        return {
          ...item,
          quantity:item.quantity - 1
        };

      }


      return item;


    });


    localStorage.setItem(
      "bm_cart",
      JSON.stringify(updatedCart)
    );


    window.location.reload();


  };




  const removeItem = (id)=>{


    const updatedCart = cart.filter(
      item=>item._id !== id
    );


    localStorage.setItem(
      "bm_cart",
      JSON.stringify(updatedCart)
    );


    window.location.reload();


  };




  const applyCoupon = ()=>{


    if(coupon === "FLIPKART10"){


      setDiscount(totalAmount * 0.10);

      setMessage(
        "Coupon Applied Successfully"
      );


    }
    else{


      setDiscount(0);

      setMessage(
        "Invalid Coupon"
      );


    }


  };




  const deliveryCharge =
  totalAmount > 500 ? 0 : 40;



  const finalTotal =
  totalAmount - discount + deliveryCharge;




  const placeOrder = async()=>{


    if(cart.length === 0){

      setMessage(
        "Cart is empty"
      );

      return;

    }




    const user = JSON.parse(
      localStorage.getItem("bm_user")
    );



    if(!user || !user._id){

      setMessage(
        "Please login again"
      );

      return;

    }





    try{


      const orderProducts = cart.map(
        (item)=>({

          product:item._id,

          name:item.name,

          price:item.price,

          quantity:item.quantity

        })
      );




      const response = await api.post(

        "/orders",

        {

          user:user._id,

          products:orderProducts,

          amount:finalTotal

        }

      );



      console.log(
        "ORDER RESPONSE:",
        response.data
      );



      setMessage(
        "Order placed successfully"
      );



      clearCart();



      navigate("/orders");



    }
    catch(error){


      console.log(
        "ORDER ERROR:",
        error.response?.data || error
      );


      setMessage(
        "Order failed"
      );


    }


  };





  return (

<section>


<h1 className="page-title">
Checkout
</h1>



{
message &&

<div className="notice">

{message}

</div>

}



<div className="checkout-card">



{
cart.length === 0 ?


<p>
Your cart is empty
</p>



:


<>



{
cart.map((item)=>(


<div key={item._id}>


<h3>
{item.name}
</h3>


<p>
Price: ₹{item.price}
</p>


<p>
Quantity: {item.quantity}
</p>



<button
onClick={()=>increaseQty(item._id)}
>

+

</button>



<button
onClick={()=>decreaseQty(item._id)}
>

-

</button>



<button
onClick={()=>removeItem(item._id)}
>

Remove

</button>


<hr/>


</div>


))
}




<h3>
Price : ₹{totalAmount}
</h3>


<h3>
Discount : ₹{discount}
</h3>


<h3>
Delivery : ₹{deliveryCharge}
</h3>


<h2>
Total : ₹{finalTotal}
</h2>





<input

type="text"

placeholder="Enter Coupon"

value={coupon}

onChange={
(e)=>setCoupon(e.target.value)
}

/>



<button
onClick={applyCoupon}
>

Apply

</button>



<br/><br/>




<button

className="order-btn"

onClick={placeOrder}

>

Place Order

</button>



</>


}



</div>



</section>

  );

};


export default Checkout;