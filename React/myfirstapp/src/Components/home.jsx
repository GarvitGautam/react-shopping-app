import React from 'react'
import "./home.css"
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <h1>Home Page</h1>
      <div className='link-wrapper'>

        <div>  
        <Link to ="/counter">
        Counter
        </Link>
        </div>

        <div>
        <Link to ="/shopping">
        Shopping
        </Link>
        </div>


      </div>
    </div>
  )
}

export default Home
