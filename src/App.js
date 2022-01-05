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

import { auth, createUserProfileDocument } from './firebase/firebase.utils';

import { onSnapshot } from 'firebase/firestore';


class App extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      currentUser: null,
    }
  }

  unsubscribeFromAuth = null;

  componentDidMount() {
    this.unsubscribeFromAuth = auth.onAuthStateChanged( async userAuth => {
      if(userAuth) {
        //this.setState({ currentUser: user })
        const userRef = await createUserProfileDocument(userAuth)

        onSnapshot(userRef, snapShot => {
          this.setState({
            id: snapShot.id,
            ...snapShot.data(),
          })
        })
        console.log('user auth   ', userAuth)

        console.log('after set state   ', this.state)

      } else {
        this.setState({currentUser: userAuth})
      }
    })
  }

  componentWillUnmount() {
    this.unsubscribeFromAuth()
  }


  render() {
    return (
      <div>
        <Header currentUser={this.state.currentUser}/>
        <Routes>
  
          <Route path="/" element={<Homepage />} />
          <Route path='/shop' element={<ShopPage />} />
          <Route path='/signin' element={<SignInAndSignUpPage />} />
          <Route path="/*" element={<h1> Page not found </h1>} />
  
  
  
        </Routes>
      </div>
    );
  }
  
}

export default App;
