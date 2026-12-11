import React from 'react'
import "./Card.css"
const Card = ({data,atc,awl}) => {
  return (
    <div>
      <div className="app-conatiner">
        <div className="Cards">
            {
                data.map((e,i)=>{
                    let{id,title,image,price,category}=e
                    return(
                        <div className="card">
                           <h1>{i+1}</h1>
                           <h3>{title}</h3>
                           <img src={image} alt="" />
                           <h3>{category}</h3>
                           <h1>{price}</h1>
                <button  onClick={()=>atc(e)}><i class="fa-solid fa-cart-shopping"></i></button>
                                <button onClick={()=>awl(e)}><i class="fa-solid fa-heart"></i></button>

                        </div>
                    )
                })
            }
        </div>
      </div>
    </div>
  )
}

export default Card
