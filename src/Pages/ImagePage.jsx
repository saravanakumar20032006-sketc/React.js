import React from 'react'
import car1 from "../assets/Admin/car1.jpg"
import { Definder_car_2, Luxuri_car_1 } from '../assets/Admin/Profile/Profile';

const ImagePage = () => {
  return (
    <div>
       {/* //Local Image Optimization */}
      <h1>image_page</h1>
      <div>
        <img src={car1} alt="" />       
      </div>
       {/* //CDN Image Optimization */}
      <div className="flex ">
        <img src={Luxuri_car_1} alt="" />      
        <img src={Definder_car_2} alt="" />
      </div>
    </div>
  )
}

export default ImagePage