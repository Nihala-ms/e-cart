import { configureStore, createReducer } from "@reduxjs/toolkit";
import productSlice from './Slice/productslice';
import whishlistSlice from './Slice/whishlistSlice';
import cartSlice from './Slice/cartSlice';

const productStore=configureStore({
    reducer:{
        productReducer:productSlice,
        whishlistReducer:whishlistSlice,
        cartReducer:cartSlice

    }
})

export default productStore