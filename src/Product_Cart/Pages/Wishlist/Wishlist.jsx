import React from 'react'
import "./Wishlist.css"
const Wishlist = ({awldata,atc}) => {
  return (
    <div>
      <div className="wishlist-container">
        <div className="Cards">
            {
                awldata.map((e)=>{
                    let{id,title,image,price,category,description}=e
                    return(
                        <div className="card">
                           <h1>{id}</h1>
                           <h3>{title}</h3>
                           <img src={image} alt="" />
                           <h3>{category}</h3>
                           <h1>{price}</h1>
                           <p>{description}</p>
                          <button onClick={() => atc(e)}><i class="fa-solid fa-cart-shopping"></i></button>

                        </div>
                    )
                })
            }
        </div>
      </div>
    </div>
  )
}

export default Wishlist
