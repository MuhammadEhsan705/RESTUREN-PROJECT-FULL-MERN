import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const Hero = () => {
    const {navigate}=useContext(AppContext);
  return (
    <section
  className="relative h-[90vh] flex items-center justify-center bg-center bg-cover"
  style={{
    backgroundImage:
      "url('https://unsplash.com/photos/a-table-topped-with-lots-of-plates-of-food-hatqfX3b9Vo')",
  }}
>
</section>

  );
}

export default Hero;
