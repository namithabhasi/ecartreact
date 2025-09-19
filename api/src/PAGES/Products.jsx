import React, { useEffect, useState } from 'react'

import { Await } from 'react-router-dom';
// import Card from '../COMPONENTS/Card'
import { Button, Card } from 'react-bootstrap';

import Mycard from '../COMPONENTS/Card';




function Products() {
    // STEP -1 define the url
    const baseurl = 'https://dummyjson.com/products'

    //STEP-2 define function for api fetching as arrow function

    //STEP -4 CREATING STATE for holding product details

    const [items, setitems] = useState([]);

    const productfetching = async () => {
        try {
            // fetch the api url

            const response = await fetch(baseurl);

            console.log(response);

            //convert the response received in json format to js

            const arraydata = await response.json();
            console.log(arraydata.products); //array OF OBJECT received

            // DISPLAY IT IN HTML WITHIN COMPONENT DATA PASS CHAIYYAN USE STATE
            setitems(arraydata.products);




        }




        catch (err) {
            console.log('error');


        }

    }
    console.log(items);
    //STEP -3  here we are not using any button click for display the contents it has to load when the page loads for that we use hook use effect

    // useEffect is a React hook that lets you run code after your component renders.

    // Think of it as:

    // “Do this effect when the component loads or when something changes.”
    // SYNTAX
    //useEffect(() => {
    // code that should run
    // }, [dependencies]);

    useEffect(() => {
        productfetching();
        //response received go to productfetching function
    }, [])


    return (
        <div>
            {/* STEP -5 CONTENT DISPLAY THAT IS IN CARD.JSX SO PASS DATA FROM PARENT TO CHILD VIA PROPS */}
         {/* <MyCard item = {items} /> */}

{/* <ul>
        {items.map((i) => (
       <div className='d-flex justify-center align-item-center'>
 <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="holder.js/100px180" />
      <Card.Body>
        <Card.Title>{i.Title}</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
       </div>
          
        ))}
      </ul> */}
      < Mycard products={items}/>

        </div>
    )
}

export default Products
