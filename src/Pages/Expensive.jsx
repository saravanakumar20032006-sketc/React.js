import React, { useMemo, useState } from 'react'

const Expensive = () => {

    const [count, setCount] = useState(0);
    const [text, setText] = useState("");
           //UseMemo
    const ExpensiveCalculation = useMemo(()=>{
        console.log("Expensive function called....");
        
        let total = 0;
        for(let i = 0; i < 200000; i++){
            total += count;
        }
        return total;
    }, [count])

        
    // const ExpensiveCalculation = ()=>{
    //     console.log("Expensive call");
        
    //     let total = 0;
    //     for (let i = 0; i < 200000; i++){
    //         total += count;
    //     }
    //     return total;
    // };

  return (
    <div>
        <div>
            <h1>Count</h1>
            <button onClick={()=>{
                setCount(count + 1);
            }}
            >
                {" "}
                Change the count</button>
            <div>
                <input type="text" name="text" id="text" 
                onChange={(e)=>{
                    setText(e.target.value)
                }}
                placeholder="Text here"
                />
            </div>
        </div>
        <div>
            <h1>Heavy Result: ${ExpensiveCalculation}</h1>
        </div>
    </div>
  )
}

export default Expensive