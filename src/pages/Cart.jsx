import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment } from '../Redux/Slice/cartSlice'

function Cart() {
  const cart=useSelector(state=>state.cartReducer)
  const dispatch=useDispatch()
  const[total,setTotal]=useState(0)
  useEffect(()=>{
    if(cart.length>0)
    {
      setTotal(cart.map(product=>product.totalPrice).reduce((p1,p2)=>p1+p2))
    }
    else{
      setTotal(0)
    }
  },[cart])
  return (
    <>
    <Header/>
    <div style={{marginTop:"100px"}}>
      {Cart.length>0?(<div className='container-fluid row w-100'>
        <div className='col-lg-1'></div>
        <div className='col-lg-6'>
          <div className='card rounded mt-3 p-3'>
            <table className='mt-2'>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Title</th>
                  <th>Image</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((product,index)=>(<tr>
                  <td>{index+1}</td>
                  <td>{product.title}</td>
                  <td><img src={product.thumbnail} alt="" /></td>
                  <td><button className='btn text-danger fw-bolder' onClick={()=>dispatch(decrement(product.id))}>-</button>
                  <input type="text" className='text-center' readOnly value={product.quantity} style={{width:"25px"}} />
                  <button className='btn text-success fw-bolder' onClick={()=>dispatch(increment(product.id))}>+</button></td>
                  <td className='text-danger'>{product.totalPrice}</td>
                  <td><button className='btn' onClick={()=>dispatch(removeCart(product.id))}><i className='fa-solid fa-trash text-danger'></i></button></td>
                </tr>))}
              </tbody>
            </table>
            <div className='d-flex justify-content-between mt-2'>
              <button className='btn btn-danger' onClick={()=>dispatch(emptyCart())}>Empty Cart</button>
              <Link to={'/'} className='btn btn-warning'>Shop More</Link>
            </div>
          </div>
        </div>

        <div className='col-lg-4'>
          <div className='card shadow p-5'>
            <h1>Cart Summary</h1>
            <h2>Total products: <span>.length</span></h2>
            <h3>Total Price: <span className='text-danger'>total</span></h3>
          </div>
          <div className='d-grid m-2'>
            <button className='btn btn-success rounded'>Checkout</button>
          </div>
        </div>
        <div className='col-lg-1'></div>
      </div> 
):
<div className=''>

</div>
}
    </div>
</>
    
  )
}

export default Cart
