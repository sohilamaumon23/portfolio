import React from 'react'
import assets from '../assets/Portfolio_React_Assets/assets/theme_pattern.svg'
import image from '../assets/Portfolio_React_Assets/images/sea.jpg'

const AboutMe = () => {
  return (
  <div > 
  <div className=' flex   justify-center '>
  <h1 className='  text-5xl font-semibold p-0px '> About Me </h1> 
    <img className='w-32 top-5 '
    src={assets}
    alt=""
  />
  </div>
 
        <div className='flex gap-8 m-6'>
        <img  className=' w-90 h-70 object-left ms-5 object-cover '
          src={image}
          alt=""
          />
    
    
<div className='flex flex-col gap-10 ' >
<p className=' flex  text-2xl font-medium'>Iam an computer science graduate 2022 from Future university in Egypt experienced Frontend Developer in the field. 
          I make many projects and Iam freelancer , I have experience in Animation because my major is Digital media technology.
          </p>
        <p>  My passion for frontend development is not only reflected in my extensive experience but also in the enthusiasm and dedication I bring to each project.
           </p> 

   <div className='about-skills flex flex-col gap-4 '> 
  <div className='about-skill  flex items-center gap-7 transition duration-300 min-w-2xl text-xl font-medium ' ><p>HTML & CSS</p><hr className='h-2 rounded-full outline-none border-none bg-gradient-to-r from-[#DF8908] to-[#B415FF]' style={{width:"70%"}} /></div>
  <div className='about-skill flex items-center  gap-7 transition duration-300 min-w-2xl text-xl font-medium'><p>React JS</p><hr className='h-2 rounded-full outline-none border-none bg-gradient-to-r from-[#DF8908] to-[#B415FF]' style={{width:"60%"}} /></div>
  <div className='about-skill flex items-center  gap-7 transition duration-300 min-w-2xl text-xl font-medium '><p>JavaScript</p><hr className='h-2 rounded-full outline-none border-none bg-gradient-to-r from-[#DF8908] to-[#B415FF]' style={{width:"50%"}} /></div>
  <div className='about-skill flex items-center  gap-7 transition duration-300 min-w-2xl text-xl font-medium '><p>Next JS</p><hr className='h-2 rounded-full outline-none border-none bg-gradient-to-r from-[#DF8908] to-[#B415FF]'style={{width:"10%"}} /></div> 
  <div className='about-skill flex items-center  gap-7 transition duration-300 min-w-2xl text-xl font-medium '><p>Blender</p><hr className='h-2 rounded-full outline-none border-none bg-gradient-to-r from-[#DF8908] to-[#B415FF]'style={{width:"50%"}} /></div> 
</div>
    </div>



</div>
</div>
    


  )
}

export default AboutMe