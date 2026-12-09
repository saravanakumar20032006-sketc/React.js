import React, { use, useState } from 'react'

const Comments = () => {
            //Local state variables
    var [name, setName] = useState("");

    var [comment, setComment] = useState("");

    // console.log( "name",name , "comment" , comment);

      //Object
    const [user, setUser] = useState({
        name: "",
        comment: "",
        number: ""
    })
    // console.log("userData",user);
          //Array Create
    const [userData , setUserData] = useState([]);
    

    return (
        <div>
            <div className="flex flex-col gap-5 p-6 ">
                <div className="flex flex-col gap-4">
                    <label htmlFor="name">Name:</label>
                    <input className=" pl-2
                     py-2 rounded-lg outline-none" type="text" name="name" id="name"
                    placeholder="Enter Your name"
                    onChange={(e)=>{
                        // console.log(e.target.value);
                        // setName(e.target.value)

                        //DirectValue
                        // setUser({ name: e.target.value})

                        //Callback Function
                        setUser((prev)=>{
                            return {...prev, name: e.target.value}
                        })
                    }} 
                    />
                </div> 
                          {/* //Comment */}
                
                <div className=" flex flex-col gap-4">
                    <label htmlFor="comment">Comment:</label>
                    <input className="pl-2 py-2 rounded-lg outline-none" type="text" name="comment" id="comment" 
                    placeholder="Enter Your comment"
                    onChange={(e)=>{
                        // console.log(e.target.value);
                        // setComment(e.target.value)
                        // setUser({ comment: e.target.value})
                        //CallBack Function
                        setUser((prev)=>{
                            return {...prev, comment: e.target.value}
                        })
                    }}
                    />
                </div>

                              {/* //Number  */}
                 <div className="flex flex-col gap-4">
                    <label htmlFor="mobile">Phone:</label>
                    <input className=" pl-2
                     py-2 rounded-lg outline-none" type="text" name="mobile" id="mobile"
                    placeholder="Enter Your Number"
                    onChange={(e)=>{
                        // console.log(e.target.value);
                        // setName(e.target.value)
                        //Direct Value
                        // setUser({ number: e.target.value})
                        //CallBack Function
                        setUser((prev)=>{
                            return {...prev, number: e.target.value}
                        })
                        
                    }} 
                    />
                </div> 
                {/* //Button */}
                <div>
                    <button onClick={()=>{
                        //Direct Value
                        // setUserData([user])
                        // console.log("userData:", userData);
                        //Callback Function
                        setUserData((prev)=>{
                            return [...prev, user]
                        })
                        
                    }} className="px-5 py-2 rounded-lg bg-green-500 w-full">Post</button>
                </div>
            </div>
              {/* //User UI Object replece String using JSON() */}
            <div className=" p-4 grid grid-cols-1 md:grid-cols-4 gap-4  ">
                {/* <h1>{JSON.stringify(user)}</h1> */}
                {/* //Array map() */}
                {
                    userData.map((item, index)=>{
                        return <div key={index} className=" shadow-2xl gap-3 p-4">
                            <h1>{item.name}</h1>
                            <p className="text-red-500">{item.comment}</p>
                            <p className=" text-black underline hover:text-cyan-500">{item.number}</p>
                        </div>
                    })
                }
            </div>
        </div>
    )
}

export default Comments;