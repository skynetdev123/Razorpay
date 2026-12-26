import React from 'react'
import "../styles/Products.css";
import axios from 'axios';  
import Jacket from "../assets/Jacket.webp";
import Bag from "../assets/Bag.avif";
import Headphones from "../assets/Headphones.jpeg";
import Jeans from "../assets/Jeans.webp";

const product = ({ data }) => {

 

  const checkoutHandler = async (amount) => {
    

    const {data : orderData} = await axios.post("/api/v1/payment/process", { amount });
    const {order} = orderData
    

    const {data : keyData}= await axios.get('/api/v1/getkey');
    const {key} = keyData;
    
 const options = {
        key, // Replace with your Razorpay key_id
        amount: amount, // Amount is in currency subunits.
        currency: 'INR',
        name: 'Acme Corp',
        description: 'Test Transaction',
        order_id: order.id, // This is the order_id created in the backend
        callback_url: '/api/v1/paymentVerification', // Your success URL
        prefill: {
          name: 'Parth',
          email: 'Parth@gmail.com',
          contact: '9999999999'
        },
        theme: {
          color: '#F37254'
        },
      };

      const rzp = new Razorpay(options);
      rzp.open();
    
    

  }


  return (
    <div className='product-container'>
        {
          data.map((item)=>{
            return(
            <div className='product-card' key={item.id}>
            <img src={Jacket} alt="Product" className='product-image' />
            <img src={item.image} alt="Product" className='product-image' />
            <h3 className='product-title'>{item.title}</h3>
            <p className='product-price'>${item.price.toFixed(2)}</p>
            <button className='pay-button' onClick={()=>checkoutHandler(item.price)}>Pay {item.price}</button>
        </div>)
          })
        }


        

        
    </div>
  )
}

export default product