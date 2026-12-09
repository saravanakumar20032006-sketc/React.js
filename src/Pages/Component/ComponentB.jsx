import React from 'react'

const ComponentB = ({ setName }) => {
    return (
        <div>
            <div>ComponentB</div>
            <button onClick={()=>{
                setName("MERN STACK DEVELOPER")
            }}>Change</button>
        </div>
    )
}

export default ComponentB