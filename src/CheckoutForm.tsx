import "./App.css";

import { loadStripe } from "@stripe/stripe-js";
import {
 Elements,
 CardElement,
 useStripe,
 useElements
} from "@stripe/react-stripe-js";

import { useState } from "react";

const stripePromise = loadStripe("pk_test_51TBsPFBzOXXidxxBzojKm615BHHigdeq4hLtZ7o8rZMhigwA961K8d19ZHIO0Wm3CWD3rIS8AjvgFYGLK61FTL7900ZtJQelfs");
// ✅ Checkout Form
function CheckoutForm(){

 const stripe = useStripe();
 const elements = useElements();

 const [amount,setAmount] = useState("");
 const [loading,setLoading] = useState(false);

 const handleSubmit = async (e:any)=>{
  e.preventDefault();

  if(!stripe || !elements){
   alert("Stripe not loaded");
   return;
  }

  if(!amount){
   alert("Enter amount");
   return;
  }

  setLoading(true);

  try{
   const res = await fetch("http://localhost:5000/create-payment-intent",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({ amount: Number(amount) })
   });

   const data = await res.json();

   if(!data.clientSecret){
    throw new Error("No client secret received");
   }

   const result = await stripe.confirmCardPayment(data.clientSecret,{
    payment_method:{
     card: elements.getElement(CardElement)!
    }
   });

   if(result.error){
    alert(result.error.message);
   }else if(result.paymentIntent?.status === "succeeded"){
    alert("✅ Payment Successful 🎉");
   }

  }catch(err:any){
   console.log(err);
   alert("Payment failed");
  }

  setLoading(false);
 };

 return(
  <form
   onSubmit={handleSubmit}
   style={{
    width:"300px",
    margin:"100px auto",
    display:"flex",
    flexDirection:"column",
    gap:"10px"
   }}
  >

   <input
    placeholder="Enter amount"
    onChange={(e)=>setAmount(e.target.value)}
    style={{padding:"10px"}}
   />

   <div style={{
    border:"1px solid gray",
    padding:"10px"
   }}>
    <CardElement
     options={{
      style:{
       base:{
        fontSize:"16px",
        color:"#000"
       }
      }
     }}
    />
   </div>

   <button
    type="submit"
    disabled={loading}
    style={{
     padding:"10px",
     background:"black",
     color:"white",
     border:"none"
    }}
   >
    {loading ? "Processing..." : "Pay"}
   </button>

  </form>
 );
}

// ✅ App
export default function App(){
 return(
  <Elements stripe={stripePromise}>
   <CheckoutForm />
  </Elements>
 );
}