import React, { useState } from 'react'

const ReactNormalForm = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    console.log(name, email);
    
    return (
        <div className="flex flex-col gap-5 py-5 pl-3">
            <div>
                <h1 className="text-[35px] font-bold ">Login</h1>
            </div>
            <div className="flex flex-col gap-5">
                <label htmlFor="name">Name:</label>
                <input type="text" name="text" id="text"
                    className="py-2 pl-2 rounded-lg border outline-none"
                    placeholder="Enter your name"
                    onChange={(e)=>{
                        // console.log(e.target.value);
                        setEmail(e.target.value)
                        
                    }} />
            </div>
            <div className="flex flex-col gap-5">
                <label htmlFor="email">Email:</label>
                <input type="text" name="email" id="email"
                    className="py-2 pl-2 rounded-lg border outline-none"
                    placeholder="Enter your email" 
                    onChange={(e) => {
                        // console.log(e.target.value);
                        setEmail(e.target.value)
                        
                    }}/>
            </div>
            <div>
                <button className="px-5 py-2  rounded-lg bg-green-500 text-white">Submit</button>
            </div>
        </div>
    )
}

export default ReactNormalForm