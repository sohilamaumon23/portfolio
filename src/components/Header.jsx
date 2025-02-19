import React from 'react'

import {
  Navbar,
  Collapse,
  Typography,
  IconButton,
} from "@material-tailwind/react";
import { Button } from "@material-tailwind/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { NavLink } from 'react-router-dom';

function NavList() {
    return (
        <div >
      <ul className="my-2 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-6  ">
      <Typography
          as="li"
          color="white"
          className="p-1 font-medium"
         
        >
          <NavLink to={'/'} > Home </NavLink>
        </Typography>

        <Typography
          as="li"
          color="white"
          className="p-1 font-medium"
         
        >
          <NavLink to={'/aboutme'} > AboutMe </NavLink>
        </Typography>
        <Typography
          as="li"
          color="white"
          className="p-1 font-medium"
        >
     <NavLink to={'/services'}>Services</NavLink>
            
         
        </Typography>
        <Typography
          as="li"
          color="white"
          className="p-1 font-medium"
        >
           <NavLink to={'/por'}>Portfolio</NavLink>
            
         
        </Typography>
        <Typography
          as="li"

          color="white"
          className="p-1 font-medium"
        >
            <NavLink to={'/contact'}>Contact</NavLink>
            
         
        </Typography>
        <Button  className="rounded-full" variant="gradient" color='purple'>Contact With Me</Button>
      </ul>
      </div>
    );
  }
  

const Header = () => {
    const [openNav, setOpenNav] = React.useState(false);
 
    const handleWindowResize = () =>
      window.innerWidth >= 960 && setOpenNav(false);
   
    React.useEffect(() => {
      window.addEventListener("resize", handleWindowResize);
   
      return () => {
        window.removeEventListener("resize", handleWindowResize);
      };
    }, []);
   
    return (
      <Navbar className="mx-auto max-w-screen-xl px-13 py-3 m-3 
       ">
        <div className="flex items-center justify-between text-blue-gray-900">
          <Typography
   
          variant="h6"
              color="white"
            className=" cursor-pointer "
          >
          SoHilA
          </Typography>
          <div className="hidden lg:block">
            <NavList />
          </div>
          <IconButton
            variant="text"
            className="ml-auto h-6 w-6 text-inherit hover:bg-transparent focus:bg-transparent active:bg-transparent lg:hidden"
            ripple={false}
            onClick={() => setOpenNav(!openNav)}
          >
            {openNav ? (
              <XMarkIcon className="h-6 w-6" strokeWidth={2} />
            ) : (
              <Bars3Icon className="h-6 w-6" strokeWidth={2} />
            )}
          </IconButton>
        </div>
        <Collapse open={openNav}>
          <NavList />
        </Collapse>
      </Navbar>
    );
  }

export default Header