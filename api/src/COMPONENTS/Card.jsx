import React from 'react';
import Products from '../PAGES/Products';
import './Cardcss.css';
import { Link } from 'react-router-dom';


function Card({ products }) {
  console.log(products);//ARRAY OF OBJECTS

  return (
    //LOGIC ORO PRODUCT CLICK CHAIYYUMBO NEW PAGE ILEKE POONAM
    <>
      <h2>Child Component</h2>
      <div className='card-container'>
        {
          products.map((item =>
            //  USE LINK TAG FROM REACT ROUTER DOM

            <Link to={`/viewproducts/${item.id}`} style={{textDecorationLine:'none'}}>
              <div className='card' style={{ display: 'flex', justifyContent: 'center', }}>
                <img src={item.thumbnail} alt="" />
                <h2>{item.title}</h2>

              </div>



            </Link>







          ))}

      </div>



    </>
  );
}

export default Card;
