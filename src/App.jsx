import React, { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Product_Cart/Component/Navbar/Navbar'
import Product from './Product_Cart/Pages/Product/Product'
import Cart from './Product_Cart/Pages/Cart/Cart'
import axios from 'axios'
import Wishlist from './Product_Cart/Pages/Cart/Wishlist/Wishlist'
const App = () => {
  const[data,setdata]=useState([])
  let task=async()=>{
    let Data=await axios.get("https://fakestoreapi.com/products")
    setdata(Data.data)
  }
  useEffect(()=>{
     task()
  },[])

// to send stored data when button is clicked by using atc method to the cart 
  const[atcdata,setatcdata]=useState([])

const atc=(e)=>{
  let x=confirm("do u want to add to cart")
  if(x){
    if(atcdata.includes(e)){
      alert("already present")
    }
    else{
      let copydata=[...atcdata]
       copydata.push(e)
       setatcdata(copydata)
    }
  }
}

//tp delete a itmes from cart 

const deleteProduct=(id)=>{

  let x=confirm("do u want to delete")
  if(x){
    let updatedata=atcdata.filter((e)=>{
      return e.id!==id
    })
    setatcdata(updatedata)
  }
}
const total=atcdata.reduce((sum,e)=>{
return sum+=e.price;
},0)


// to add the product to wishlist as card
const[awldata,setawldata]=useState([])

const awl=(e)=>{
  let x=confirm("do u want to add to wishlist")
  if(x){
    if(awldata.includes(e)){
      alert("already exits")
    }
    else{
      let copydata1=[...awldata]
      copydata1.push(e)
      setawldata(copydata1)
    }
  }
}



  return (
    <div>
      <div className="app-container">
        <BrowserRouter>
        <Navbar length={atcdata.length}/>
        <Routes>
         
         <Route path='/' element={<Product data={data} atc={atc} awl={awl}/>}/>
         <Route path='Cart/' element={<Cart atcdata={atcdata} deleteProduct={deleteProduct} total={total}/>}/>
         <Route path='Wishlist/' element={<Wishlist awldata={awldata} atc={atc}/>}/>
          </Routes>

        </BrowserRouter>
      </div>
    </div>
  )
}

export default App
