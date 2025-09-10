import React from 'react'
import Product from './Components/Product'
import './App.css';

const product =[
  {
    id:1,
    title:"Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    price:109.95,
    image:"https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
  },
  {
    "id":2,
    "title":"Mens Casual Premium Slim Fit T-Shirts ",
    "price":22.3,
    "image":"https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
  },
    {
      "id":3,
      "title":"Mens Cotton Jacket",
      "price":55.99,
      "image":"https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png",

    },
    {
      "id":4,
      "title":"Mens Casual Slim Fit",
      "price":15.99,
      "image":"https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png",
    },
    {
      "id":5,
      "title":"John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
      "price":695,
      "image":"https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png",
    }
]

const App = () => {
  return (
    <>
    <h2> Product List</h2>
    <div className="product-card">
      <Product products ={product[0]}/>      
      <Product products ={product[1]}/>      
      <Product products ={product[2]}/>      
      <Product products ={product[3]}/>      
      <Product products ={product[4]}/>      
    </div>
    </>
  )
}

export default App
