import React, { useEffect, useState } from 'react';
 import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';
import { AuthContext } from './AuthContext';
  
const AuthProvider = ({children}) => {
  const [loading,setLoading]= useState(true)
     const googleProvider = new GoogleAuthProvider();

  const [user,setUser]=useState(null)
  const createUser = (email , password)=>{
    return createUserWithEmailAndPassword(auth,email,password)
  }
    const updateUserProfile = (profile) => {
    if (auth.currentUser) {
      return updateProfile(auth.currentUser, profile);
    }
    return Promise.reject(new Error("No user is logged in"));
  };
    const googleSignIn = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider);
  };
   const signIn = (email,password)=>{
  return signInWithEmailAndPassword(auth,email,password)
 }
useEffect(()=>{
  const unSubsCribe = onAuthStateChanged(auth,(loggedUser)=>{
    setUser(loggedUser)
    setLoading(false)
    
  })
  return ()=> unSubsCribe()
},[])
const logOut = ()=>{
  return signOut(auth)
 }
 const userInfo = {
  createUser,
  user,
  setUser,
  googleSignIn,
  signIn,
  logOut,
  loading,
  updateUserProfile

 }

  return <AuthContext value={userInfo}>{children}</AuthContext>
};

export default AuthProvider;