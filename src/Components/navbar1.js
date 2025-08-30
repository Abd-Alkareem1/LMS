import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';

function MyNavbar() {
  return (
    <Navbar className=" navbarStyle1">
      <Container >
        <Navbar.Brand className='text-light' href="https://themeforest.net/item/edusion-education-lms-wordpress-theme/49120881">
        <img
            src='/img/logo1.png'
            width="30"
            height="30"
            className="d-inline-block align-top me-1"
            alt="logo One"
          />
          envato market
        </Navbar.Brand>
        <Nav className="ms-auto">
          <Button variant="success" href='https://themeforest.net/checkout/111190562/create_account' className='buttonNavbar1'>
            Buy Now
          </Button>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;