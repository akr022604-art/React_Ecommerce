import React from 'react'
import "./Navbar.css"
import Product from '../../Pages/Product/Product'
import Cart from '../../Pages/Cart/Cart'
import Wishlist from '../../Pages/Cart/Wishlist/Wishlist'
import { Link } from 'react-router-dom'
const Navbar = ({length}) => {
  return (
    <div>
      <div className="nav-container">
        <Link to="/">Product</Link>
        <Link to="Cart/">Cart {length}</Link>
        <Link to="Wishlist/">WishList</Link>
      </div>
    </div>
  )
}

export default Navbar
