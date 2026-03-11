import React from 'react'
import { Button, Card, Col, Row } from 'react-bootstrap'
import { Link } from 'react-router'
import Header from '../components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../Redux/Slice/cartSlice'


function Whishlist() {
    const dispatch=useDispatch()
    const {Whishlist}=useSelector(state=>state.whishlistReducer)

    const handleCart=(product)=>{
      dispatch(addToCart(product))
      dispatch(removeWishlist(product.id))
    }


  return (
    <>
    <Header/>
    <div style={{marginTop:"100px"}} className='container-fluid'>
      <Row>
        {Whishlist.length>0?Whishlist.map((product=>(
        <Col className='m-3'>
        <Card style={{ width: '18rem' }} key={product.id}>
          
      <Card.Img variant="top" src={product.thumbnail} />
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>
          {product.description.slice(1,30)}...
        </Card.Text>
        <div className='d-flex justify-content-between'>
        <Button className='btn btn-light' onClick={()=>dispatch(removeWhishlist(product.id))}><i className='fa-solid fa-trash text-danger'></i></Button>
        <Button className='btn btn-light' onClick={()=>handleCart(product)}><i className='fa-solid fa-cart-shopping text-info'></i></Button>
        </div>
      </Card.Body>
    </Card>
        </Col>
        ))):null}
      </Row>
      
    </div>
    </>
  )
}

export default Whishlist
