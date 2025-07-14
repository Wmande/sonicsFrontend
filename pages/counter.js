"use client";
import React, { useState } from 'react';
import '../app/globals.css'

const Counter = () => {
  const [count, setCount] = useState(0);

  const increm = () =>{
      setCount(count + 1)
  }

  const decrem = () =>{
    if(count > 0 ){
      setCount(count - 1)
    }
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px',  }} className='gvs font-bold text-2xl font-kalnia3'>
      <h1>Counter</h1>
      <button
        onClick={decrem}
        style={{
          padding: '10px 20px',
          margin: '60px 20px',
          fontSize: '16px',
          cursor: 'pointer',
        }}
        className='bg-gradient-to-r from-red-900 to-orange-900 rounded-xl'
      >
        Decrement
      </button>
      {count}
      <button
        onClick={increm}
        style={{
          padding: '10px 20px',
          margin: '60px 10px',
          fontSize: '16px',
          cursor: 'pointer',
        }}
         className='bg-gradient-to-r from-lime-900 to-green-900 rounded-xl'
      >
        Increment
      </button>
    </div>
  );
};

export default Counter;
