import React from 'react'

const Product = ({products}) => {
    const {title, image, price} = products;
  return (
    <div className="card">
        <img src={image} alt='product'/>
        <h3>{title}</h3>
        <h4>${price}</h4>
    </div>
  )
}

export default Product
