import React, { useContext } from 'react'
import { AppContext } from '../../context/AppContext';

const ComponentC = () => {
  const {values , setValues} = useContext(AppContext)
  // console.log(data);
  
  return (
    <div>ComponentC {values}
    <div>
      <button onClick={()=>{
        setValues("Welcome Mern Stact Developer")
      }}>Update</button>
    </div>
    </div>
  )
}

export default ComponentC;