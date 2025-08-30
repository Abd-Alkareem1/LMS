import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Button, Col, Row } from 'react-bootstrap';
import "./style.css"
import { Link } from 'react-router-dom';

function NavbarTwo() {
  return (
    <Navbar bg="white" expand="lg" className='mt-5 navbarStyle2' fixed='top'>
      <Container className='bg-white'>
        <Navbar.Brand as={Link} to="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="me-4">
          <img
            src='/img/logo2.png'
            width="180"
            height="50"
            className="d-inline-block align-top"
            alt="logo Two"
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-dark-example" />
        <Navbar.Collapse id="navbar-dark-example">
          <Nav className="mx-auto">
            <NavDropdown title="Home" id="nav-dropdown-home" menuVariant="light">
              <NavDropdown.Item>Home 1</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Home 2</NavDropdown.Item>
              <NavDropdown.Item>Home 3</NavDropdown.Item>
            </NavDropdown>
            <NavDropdown title="Pages" id="nav-dropdown-pages" menuVariant="light">
              <NavDropdown.Item as={Link} to="/about" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>About Us</NavDropdown.Item>
              <NavDropdown.Item >Instructors Style 1</NavDropdown.Item>
              <NavDropdown.Item >Instructors Style 2</NavDropdown.Item>
              <NavDropdown.Item >Events</NavDropdown.Item>
              <NavDropdown.Item >Event Details</NavDropdown.Item>
              <NavDropdown.Item >FAQ</NavDropdown.Item>
              <NavDropdown.Item >404</NavDropdown.Item>
              <NavDropdown.Item >Registration</NavDropdown.Item>
              <NavDropdown.Item >Login</NavDropdown.Item>
            </NavDropdown>
            <NavDropdown title="Courses" id="nav-dropdown-courses" menuVariant="light">
              <NavDropdown.Item as={Link} to="/course" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Course Style 1</NavDropdown.Item>
              <NavDropdown.Item >Course Style 2</NavDropdown.Item>
              <NavDropdown.Item >Course Style 3</NavDropdown.Item>
              <NavDropdown.Item >Course Detials Style 1</NavDropdown.Item>
              <NavDropdown.Item >Course Detials Style 2</NavDropdown.Item>
            </NavDropdown>
            <NavDropdown title="Blog" id="nav-dropdown-blog" menuVariant="light">
              <NavDropdown.Item >Standard Blog</NavDropdown.Item>
              <NavDropdown.Item >Blog Details</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link as={Link} to="/contact" className='contactLink' onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Contact</Nav.Link>
          </Nav>
          <Nav className="">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="50" 
              height="30" 
              fill="currentColor" 
              className="bi bi-search " 
              viewBox="0 0 16 16"> 
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/> 
            </svg>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="50" 
              height="30" 
              fill="currentColor" 
              className="bi bi-cart me-5" 
              viewBox="0 0 16 16"> 
              <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l1.313 7h8.17l1.313-7zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2"/>
            </svg>
          </Nav>
          <Nav>
            <Row>
              <Col md={12} xs={12}>
              <Button className="me-3 btnLogin fw-bold" as={Link} to="/login" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Login</Button>
              <Button className="btnSignup fw-bold" as={Link} to="/signup" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Sign Up</Button>
              </Col>
            </Row>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarTwo;