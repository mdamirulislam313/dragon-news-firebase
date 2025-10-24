import React, { useEffect, useState } from 'react';
import logo from "../../assets/logo.png";
import { format } from 'date-fns';

const Header = () => {
  const [now, setNow] = useState(new Date());

  useEffect(()=>{
    const timer = setInterval(()=>{
      setNow(new Date())
    },1000);
      return ()=> clearInterval(timer);
  },[]);

  return (
    <div className='flex flex-col justify-center items-center gap-3 py-4'>
      <img className='w-[400px]' src={logo} alt="logo" />
      <p className='text-accent text-lg font-semibold'>
        Journalism Without Fear or Favour
      </p>
     <div className='text-center md:flex gap-2'>
         <p className='text-gray-500'>
        {format(now, "EEEE, MMMM d, yyyy")}
      </p>
      <p className=' text-purple-600 md:text-accent'>
        {format(now, "hh:mm:ss a")}
      </p>
     </div>
    </div>
  );
};

export default Header;
