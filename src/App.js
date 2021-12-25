import React from 'react';
import {
  Route,
  Routes,
  
  } from 'react-router-dom';



import './App.css';


import Homepage from './pages/homepage/homepage.component.jsx';
import ShopPage from './pages/shop/shop.component.jsx';
import SignInAndSignUpPage from './pages/sign-in-and-sign-up/sign-in-and-sign-up.component';

import Header from './components/header/header.component';


const HatsPage = (props) => {
console.log(props)
return (
  <div>
    <h1> HATS PAGE </h1>
  </div>
)};

function App() {
  return (
    <div>
      <Header />
      <Routes>

        <Route path="/" element={<Homepage />} />
        <Route path='/shop' element={<ShopPage />} />
        <Route path='/signin' element={<SignInAndSignUpPage />} />
        <Route path="/*" element={<h1> Page not found </h1>} />



      </Routes>
    </div>
  );
}

export default App;
