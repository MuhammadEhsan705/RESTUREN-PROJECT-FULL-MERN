import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const Menu = () => {
  const { menuse}=useContext(AppContext);
  return (
    <div>
      <h1>menu</h1>
    </div>
  );
}

export default Menu;
