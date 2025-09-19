import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Card,Button } from 'react-bootstrap';

function Viewproduct() {
//STEP-1 TO GET ID FROM CURRENT URL USE PARAMS

// const params=useParams();
//Returns an object of key/value-pairs of the dynamic params from the current URL that were matched by the routes. Child routes inherit all params from their parent routes.

// Assuming a route pattern like /posts/:postId is matched by /posts/123 then params.postId will be "123".
// console.log(params); //{id: '1'} here we need only the value not the full object so we destructure the params {id}

//4. Create a state to hold the object data

const[productdetails,setproductdetails]=useState({})
const {id}=useParams();
console.log(id);

// STEP-2

//GET THE BASE URL 

const baseurl=`https://dummyjson.com/products/${id}`;

//STEP-3

//API FETCH

const viewproduct=async()=>{
  try{
const response = await fetch(baseurl);
console.log(response);

const arraydata=await response.json();

console.log(arraydata); 
setproductdetails(arraydata)

  }
  catch(err){
    console.log(`error`);
    
  }










}



useEffect(()=>{
  viewproduct();

},[])








  return (
    <div className="min-vh-100 py-5" style={{ backgroundColor: '#FFF200' }}>
      <div className="container py-5">
<div className="row align-items-center">
{/* Left: Product Image */}
<div className="col-lg-6 text-center mb-4 mb-lg-0">
<img
src={productdetails.thumbnail}
alt={productdetails.title}
className="img-fluid"
style={{ maxHeight: "700px", objectFit: "contain" }}
/>
</div>


{/* Right: Product Details */}
<div className="col-lg-6 text-center">
<h1 className=" text-uppercase mb-4">
{productdetails.title}
</h1>
<p
className="text-muted mb-4 fs-5"
style={{ maxWidth: "500px", margin: "0 auto" }}
>
{productdetails.description}
</p>
<h2 className="fw-bold fs-2 mb-4">${productdetails.price}</h2>


<div className="d-flex justify-content-center gap-4">
<button className="btn btn-dark px-5 py-3 text-uppercase  rounded-3">
Add To Wishlist
</button>
<button className="btn btn-dark px-5 py-3 text-uppercase  rounded-3">
Add To Cart
</button>
</div>
</div>
</div>

    </div>
   
</div>
  )
}

export default Viewproduct
