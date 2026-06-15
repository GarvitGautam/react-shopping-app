import React from 'react'
import { useState } from "react";
import "./counter.css";

const Counter = () => {

    const [CountValue , setCountValue] = useState(0);   
  return (
    <div>
        <h2>Shopping</h2>
        <h1>{CountValue}</h1>
        <div className="btn-grp">
        <button onClick={() => setCountValue(CountValue +1) } >Increment</button>
        <button onClick={() => setCountValue(CountValue -1) } >decrement</button>
        </div>

    </div>
  );
};

export default Counter;
