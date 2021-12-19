import React from 'react';
import {
  Route,
  Routes,
  
  } from 'react-router-dom';



import './App.css';


import Homepage from './pages/homepage/homepage.component.jsx';
import ShopPage from './pages/shop/shop.component.jsx';
import CollectionPreview from './pages/preview-collection/collection-preview.component';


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
      <Routes>

        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<h2>About</h2>} />
        <Route path='/hats' element={<HatsPage />} />
        <Route path='/shop' element={<ShopPage />} />
        <Route path='/*' element={<h1> Page not found </h1>} />

      </Routes>
    </div>
  );
}

export default App;
