import React from 'react'
import { Container, Row, Col, Button } from "react-bootstrap";

function Landingpage() {
  return (
    <>
    <div
       style={{
    backgroundImage: "url('https://i.pinimg.com/1200x/45/bd/cc/45bdcc1e9eaafb5a27d7032e8dde59c4.jpg')",
    backgroundSize: "",
    backgroundPosition: "top",
    backgroundAttachment: "scroll", // makes it fixed
    height: "700px", // full screen height
    width: "100%", marginTop:"50px",
     backgroundColor: "rgba(9, 102, 46, 1)", // black overlay (semi-transparent)
    backgroundBlendMode: "overlay", 
    
  }}>
     </div>
    <section className="my-5">
      <Container>
        <Row className="align-items-center">
          {/* Left Side Text */}
          <Col lg={6} className="mb-4">
            <h6 style={{ fontFamily: "cursive", color: "#666" }}>Fancy Style</h6>
            <h2 className="fw-bold">Latest Collections</h2>
            <p style={{ color: "#555", }}>
              Fame is turpis egestas integer eget aliquet nibh praesent tristique.
              Facilisi morbi sit amet massa vitae tortor condimentum lacinia quis
              vel eros donec. Faucibus purus in massa tempor nec feugiat nisl
              pretium fusce.
            </p>
            <Button variant="dark">Shop Now</Button>
          </Col>

          {/* Right Side Image */}
          <Col lg={6} className="text-center mb-4">
            <img
              src="https://i.pinimg.com/1200x/58/0a/e3/580ae35aff541787a79b4a41e41b72eb.jpg"
              alt="Woman Model"
              className="img-fluid rounded"
            />
          </Col>
        </Row>

        {/* Product Cards */}
        <Row className="text-center mt-5">
          <Col xs={6} md={3} className="mb-4">
            <img
              src="https://i.pinimg.com/736x/c1/2e/76/c12e76a2f1760447fd74dfacc03af3ea.jpg"
              alt="Women's Dress"
              className="img-fluid mb-2" style={{height:'150px'}}
            />
            <h6>Women's Dress</h6>
            <p className="text-muted">Starts at 20.00</p>
          </Col>

          <Col xs={6} md={3} className="mb-4">
            <img
              src="https://i.pinimg.com/736x/f0/bf/07/f0bf0758feaed94072f60a3aa1905a3e.jpg"
              alt="Winter Shirts"
              className="img-fluid mb-2"style={{height:'150px'}}
            />
            <h6>Winter Shirts</h6>
            <p className="text-muted">Starts at 15.00</p>
          </Col>

          <Col xs={6} md={3} className="mb-4">
            <img
              src="https://i.pinimg.com/736x/0a/f2/c8/0af2c81af2a1a07c0ac08abb27280b78.jpg"
              alt="Kid's Dress"
              className="img-fluid mb-2"style={{height:'150px'}}
            />
            <h6>Kid's Dress</h6>
            <p className="text-muted">Starts at 12.00</p>
          </Col>

          <Col xs={6} md={3} className="mb-4">
            <img
              src="https://i.pinimg.com/736x/3e/b7/e6/3eb7e6311cfc3d6365dad86f2f1d697e.jpg"
              alt="Jean Dress"
              className="img-fluid mb-2"style={{height:'150px'}}
            />
            <h6>Jean Dress</h6>
            <p className="text-muted">Starts at 18.00</p>
          </Col>
        </Row>
      </Container>
    </section>
    
    
        
     
    </>
   
  )
}

export default Landingpage
