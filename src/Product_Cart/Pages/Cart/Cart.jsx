import React from 'react'
import "./Cart.css"
const Cart = ({atcdata,deleteProduct,total}) => {
  return (
    <div>
      <div className="cart-conatiner">
       <table class="table table-striped">
        <thead>
            <tr>
                <th>Id</th>
                <th>Title</th>
                <th>image</th>
                <th>category</th>
                <th>price</th>
                <th>Action</th>
            </tr>

        </thead>
        <tbody>
            {
                atcdata.map((e,i)=>{
                     let{id,title,image,category,price}=e;
                return(
                 <tr>
                    <td>{i+1}</td>
                 <td>{title}</td>
                 <td><img src={image} alt="" /></td>
                 <td>{category}</td>
                 <td>{price}</td>
                 <td><button  onClick={()=>deleteProduct(id)}><i className="fa-solid fa-trash"></i></button></td>
                 </tr>
                )
                })
            }
        </tbody>
       </table>
       <h1>Total:{total}</h1>
      </div>
    </div>
  )
}

export default Cart
