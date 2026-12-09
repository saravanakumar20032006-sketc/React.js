import React, { useState } from 'react'

const Counter = () => {
     //Local  Variable
  // var value  = 10;

      //Local State variable
      var [ value, setValue] = useState(0);

      var [update, setUpdate] = useState("Saravana")

      var [valid, setValid] = useState(false)

      
  return (
      //  Number
    <div>
        <div className=" p-6 flex flex-col gap-4">
            <h1 className=" text-[30px] font-bold">Count</h1>
            <h1 className="text-[30px], font-body"> {value}</h1>
        </div>
        <div className="flex gap-6">
            <button onClick={()=>{
              setValue( value - 1);
            }} 
            className="px-5 py-2 rounded-lg bg-red-600 text-white">-</button>
            <button onClick={()=>{
               setValue(value + 1);     // => Re-render the  UI dom
              // value = value + 1;
              // console.log(value);
              
            }} className=" px-5 py-2 rounded-lg bg-green-500 text-white">+</button>
        </div>
        {/* //String */}
        <div className=" p-5 flex flex-col gap-4">
          <h1 className="font-bold text-[35px]">String</h1>
          <h1 className="font-bold text-[35px]">{update}</h1>
          <button onClick={()=>{
            setUpdate("Ramesh")
          }} className="px-5 py-2 rounded-lg bg-green-500">Chnage</button>
          
        </div>
         {/* // Boolean */}
        <div className=" p-5 flex flex-col gap-4">
          <h1 className="font-bold text-[35px]">Boolean</h1>
          <h1 className="font-bold text-[35px]">{valid ? "On" : "Off"}</h1>
          <button onClick={()=>{
            setValid(!valid)
          }} className={`"px-5 py-2 rounded-lg ${valid ? " bg-red-500" : " bg-green-500"} bg-green-500"`}>
            {valid ? "Off": "On"}
          </button>
          
        </div>
    </div>
    
  )
}

export default Counter;