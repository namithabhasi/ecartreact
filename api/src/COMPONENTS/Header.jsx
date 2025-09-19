import React from 'react';
import { Navbar, Container, Nav, NavDropdown, Button, Badge } from 'react-bootstrap';
import { FaShoppingCart, FaHeart } from 'react-icons/fa';
import { BsCartFill } from 'react-icons/bs';
import { TbMarquee } from 'react-icons/tb';
import Products from '../PAGES/Products';


function Header() {
  return (
  
    <div>
      <div style={{height:'10px',fontFamily:'monospace', fontSize:'10px'}}>
      <marquee behavior="scroll" direction="left" scrollamount="5">
        🚀 GREAT INDIAN FLASH SALE 🚀
      </marquee>
    </div>
      
      <div style={{color:'black',textAlign:'center',marginTop:'7px'}}>
<Navbar.Brand href="#!"style={{color:'black',textAlign:'center', fontSize:'28px',fontFamily:'monospace',}}>
          <FaShoppingCart className="me-2"style={{color:'black'}} />
         STYLE PLUS 
        </Navbar.Brand>
      </div>
      
    <Navbar 
  expand="lg" 
  fixed="top"  
  className="fs-6 mt-5 bg-transparent"
  style={{
    height:"50px",
   background: "linear-gradient(to right, rgba(255, 252, 252, 0.3), rgba(225, 221, 221, 1))", 
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)", // for Safari
    border: "1px solid rgba(255,255,255,0.2)", // subtle border
    color: "black",
    
  }}
>
      <Container className="px-4 px-lg-5 ">
        {/* Brand */}
        

        {/* Toggle for mobile */}
        <Navbar.Toggle aria-controls="navbarSupportedContent"  style={{color:'black'}}/>

        <Navbar.Collapse id="navbarSupportedContent"  style={{color:'black'}}>
          {/* Left Links */}
          <Nav className="me-auto mb-2 mb-lg-0 ms-lg-4"style={{color:'black'}}>
            <Nav.Link href="/Landing" active style={{color:'black'}}>
              Home
            </Nav.Link>
            <Nav.Link href="#!"style={{color:'black'}}>About</Nav.Link>
            <NavDropdown title="Shop" id="navbarDropdown" className='text-white' style={{color:'black'}} >
              <NavDropdown.Item href= "/Products" style={{color:'black'}} >All Products</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#!"style={{color:'black'}}>Popular Items</NavDropdown.Item>
               <NavDropdown.Divider />
              <NavDropdown.Item href="#!"style={{color:'black'}}>New Arrivals</NavDropdown.Item>
            </NavDropdown>
          </Nav>

          {/* Right Buttons */}
          <div className="d-flex">
            <Button variant="outline-warning" style={{color:'black'}}>
              WhishList <FaHeart style={{ color: '#e42f2f' }} className="ms-1" />
              <Badge bg="warning" text="black" className="ms-1 rounded-pill">
                0
              </Badge>
            </Button>
            <Button variant="outline-warning" className="ms-3"style={{color:'black'}}>
              <BsCartFill className="me-1" style={{color:'black'}}/>
              Cart
              <Badge bg="warning" text="white"style={{color:'black'}} className="ms-1 rounded-pill">
                0
              </Badge>
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    <div>
      
    </div>
    </div>
  )
}

export default Header
