
import React, {useEffect, useState} from 'react'
//import { useState } from 'react'

import './App.css'

function App() {
  const [word, setChange] = useState("")
  const [data, setData] = useState([]);

  useEffect(()=>{
  async function API(){
    try{
  const url = `https://api.datamuse.com/words?sl=${word}`;

  const response = await fetch(url,{
    method:"get",
    //cache:"no-cache",
  })
    const dat = await response.json();
    setData(dat)
}
  catch(e){
    console.error(e)
  }
}

API()

} , [word])
  return (
    
      <div className='App'>
        <h2>Words similar to: {word}</h2>
        <input 
        type='text'
         className='area'
         name='text'
         onChange={(e)=>setChange(e.target.value)}
         placeholder='Enter a word...'
        value={word}
        autoFocus
         />
         <div className='div'>
          {data.length > 0 ? (
          data.map((item, index) => <pre key={index}><em>{item.word}</em></pre>)
        ) : (
          <p>No results yet...</p>
        )}
      
        </div> 

        
     </div>
     
  )
}

export default App
