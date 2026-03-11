import React, { useEffect } from 'react'
import Header from '../components/Header'
import { Button } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import Cart from './Cart'
import Whishlist from './Whishlist'
import { fetchProducts } from '../Redux/Slice/productslice'




function View() {

    const dispatch = useDispatch()
    const {whishlist}=useSelector(state=>state.whishlistReducer)
    const cart=useSelector(state=>state.cartReducer)



  useEffect(() => {
      dispatch(fetchProducts())
    },[])
  
    // console.log(allProducts);
  
    const handleWhishlist=(product)=>{
      const existingProduct=whishlist.find(item=>item.id==product.id)
      if(existingProduct){
        alert("already existing")
      }
      else{
        dispatch(addtoWhishlist(product))
        alert("product added")
      }
    }

  const handleCart=(product)=>{
      const existingProduct=cart.find(item=>item.id==product.id)
      if(existingProduct){
        dispatch(addToCart(product))
        alert("items added")
      }
      else{
        dispatch(addToCart(product))
        alert("item added")
      }
    }
  return (
    <>
    <Header/>
    <div style={{ marginTop: "200px" }}>
      <div className='row w-100 container'>
        <div className='col-lg-4 mt-5'>
          <img src="" alt="loading" />
        </div>
        <div className='col-lg-2'></div>
        <div className='col-lg-6 mt-5'>
          <p>p_id:</p>
          <h1>title</h1>
          <p>Description</p>
          <h3>Price: <span className='text-danger'>525</span></h3>
          <div className='d-flex justify-content-between'>
            <Button className='btn btn-info rounded' onClick={()=>handleWhishlist(product)}>Wishlist<i className='fa-solid fa-heart text-danger'></i></Button>
            <Button className='btn btn-info rounded' onClick={()=>handleCart(product)}>Cart<i className='fa-solid fa-cart-shopping text-success'></i></Button>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default View
