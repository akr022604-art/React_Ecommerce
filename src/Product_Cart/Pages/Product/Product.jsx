import React from 'react'
import Card from '../../Component/Cards/Card'
import Wishlist from '../Cart/Wishlist/Wishlist'
const Product = ({data,atc,awl}) => {
  return (
    <div>
      <div className="product-conatiner">
        <Card data={data} atc={atc} awl={awl}/>
      </div>
    </div>
  )
}

export default Product
