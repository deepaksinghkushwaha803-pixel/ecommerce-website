import { useEffect, useState } from "react";
import api from "../services/api";


const Orders = () => {

  const [orders, setOrders] = useState([]);


  useEffect(() => {


    const fetchOrders = async () => {


      try {


        const user = JSON.parse(
          localStorage.getItem("bm_user")
        );


        if(!user || !user._id){

          return;

        }



        const response = await api.get(
          `/orders/${user._id}`
        );


        setOrders(response.data);



      }
      catch(error){

        console.log(
          "Orders Error:",
          error
        );

      }


    };


    fetchOrders();


  },[]);




  return (

    <section className="orders-page">


      <h1>
        My Orders
      </h1>



      {
        orders.length === 0 ?


        <p>
          No Orders Found
        </p>



        :



        orders.map((order)=>(


          <div
          className="order-card"
          key={order._id}
          >


            <h2>
              Order ID:
              {order._id}
            </h2>



            <p>
              Status:
              {order.status}
            </p>



            <p>
              Amount:
              ₹{order.amount}
            </p>




            <h3>
              Products:
            </h3>



            {
              order.products.map((item,index)=>(


                <p key={index}>

                  {item.name}
                  {" "}
                  x
                  {item.quantity}

                </p>


              ))
            }



          </div>


        ))


      }



    </section>


  );

};


export default Orders;