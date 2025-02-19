import React from 'react'
import { Button } from "@material-tailwind/react";
import image from '../assets/Portfolio_React_Assets/images/personal.jpg'

const Home = () => {
  return (
    <div className=' hero flex flex-col items-center justify-center'  >
    <img
    className="imag h-60 w-60 rounded-full object-cover p-5   "
    src={image}
    alt=""
  />
  <h1 className='flex flex-col text-5xl text-center font-semibold   '><span >Iam Sohila Maumon,</span> frontend developer based in EGP.</h1>
  <p className=' flex text-center text-base font-normal  p-5' >Iam a frontend developer from future university in Egypt with 2 years  
   experience in multipule<br/> component like Microsoft,blender
    
     </p>
     <div className=' flex gap-4 p-5 '>
     <Button className="rounded-full" variant="gradient" color='purple' >Connect Me </Button>
     <Button className="rounded-full"  variant="outlined" color='blue'> My resume  </Button>
     </div>

   
  </div>
);
}


export default Home