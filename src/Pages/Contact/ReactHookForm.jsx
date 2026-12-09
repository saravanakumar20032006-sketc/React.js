import React from 'react'
import {  useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { email, z } from 'zod';


const ReactHookForm = () => {

const schema = z.object({
  name: z.string().min(1, {message: "Required"}),
  email: z.email(),
});

 const { register,handleSubmit,formState: { errors },} = useForm({resolver: zodResolver(schema),
  });

const onsubmit = (data)=>{
console.log("Data", data);
};

  return (
    <div>
      <form  onSubmit={handleSubmit(onsubmit)} 
        className="flex flex-col gap-5 py-5 pl-3">
            <div>
                <h1 className="text-[35px] font-bold ">Login</h1>
            </div>
            <div className="flex flex-col gap-5">
                <label htmlFor="name">Name:</label>
                <input type="text" name="text" id="text"
                    className="py-2 pl-2 rounded-lg border outline-none"
                    placeholder="Enter your name"
                    {...register("name")}
                    />
                    {errors.name?.message && <p>{errors.name?.message}</p>}
                    
            </div>
            <div className="flex flex-col gap-5">
                <label htmlFor="email">Email:</label>
                <input type="text" name="email" id="email"
                    className="py-2 pl-2 rounded-lg border outline-none"
                    placeholder="Enter your email" 
                    {...register("email")}
                   />
                    {errors.email?.message && <p>{errors.email?.message}</p>}
            </div>
            <div>
                <button type="submit" className="px-5 py-2  rounded-lg bg-green-500 text-white">Submit</button>
            </div>
        </form>
    </div>
        
    );
};

export default ReactHookForm;