import React from 'react';
import Hero from '../components/Hero';
import Category from '../components/Category';
import Menus from '../components/Menus';
import Newsletter from '../components/Newsletter';


const Home = () => {
  return (
    <div className=''>
      <Hero/>
      <Category/>
      <Menus/>
      <Newsletter/>
    </div>
  );
}

export default Home;

