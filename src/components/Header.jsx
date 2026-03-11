import React, { useEffect, useState } from 'react'
import { Button, Container, Nav, Navbar, NavDropdown,Form, Badge } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { searchProduct } from '../Redux/Slice/productslice'


function Header({insideHome}) {

  const dispatch=useDispatch()
  const {whishlist}=useSelector(state=>state.whishlistReducer)
  const cart=useSelector(state=>state.cartReducer)

  const [whishlistCount,setWhishlistCount]=useState(0)
  const[cartCount,setCartCount]=useState(0)

  useEffect(()=>{
    setWhishlistCount(whishlist.length)
    setCartCount(cart.length)
  },[whishlist,cart])

  

  return (
    <div>

      <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand>
          <Link to={'/'} style={{textDecoration:"none",fontSize:"30px",color:"orange"}}>
          <i class="fa-solid fa-truck-fast fa-bounce"></i>E-cart</Link>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll"/>
        { insideHome&&<Form.Control
              type="search"
              placeholder="Search"
              className="ms-5 w-25"
              onChange={e=>dispatch(searchProduct(e.target.value.toLowerCase()))}
              aria-label="Search"
            /> }
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="ms-auto" 
          >
            <Nav.Link className='btn btn-outline-light'>
              <Link to={'/whishlist'} style={{color:"black",fontWeight:"bold",textDecoration:"none"}}>
            <i class="fa-solid fa-heart text-danger"></i>Wishlist<Badge bg='success rounded ms-2'>0</Badge>
            </Link></Nav.Link>
            <Nav.Link className='btn btn-outline-light'>
              <Link to={'/cart'} style={{color:"black",fontWeight:"bold",textDecoration:"none"}}>
            <i class="fa-solid fa-cart-shopping"></i>Cart<Badge bg='success rounded ms-2'>0</Badge>
            </Link></Nav.Link>
            
            
            
          </Nav>
          
        </Navbar.Collapse>
      </Container>
    </Navbar>
      
    </div>
  )
}

export default Header
