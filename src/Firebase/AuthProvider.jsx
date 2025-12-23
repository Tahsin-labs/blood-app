import React, { createContext, useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import app from './Firebase.config';
import axios from 'axios';
// import { app } from './Fire.config';

// import app from '../Firebase/Fire.config';
// import auth from '../Firebase/Fire.config';

export const AuthContext = createContext()
const auth = getAuth(app);

// const googleProvider = New GoogleAuthProvider();
const googleProvider = new GoogleAuthProvider();


const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoding] = useState(true);
    const [roleLoading, setRoleLoding] = useState(true);
    const [role, setRole] = useState('')
    const [userStatus, setuserStatus] = useState('')
  const [userCreated,setUserCreated] = useState(false)
    console.log(user,userStatus)

    const creatUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    }


    const handleGoogleIn = () => {

        return signInWithPopup(auth, googleProvider)
    }


    const signIn = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    }

    const updateUser = (updaterData) => {
        return updateProfile(auth.currentUser, updaterData);

    }


    const logOut = () => {
        return signOut(auth);
    }




    // const handleForgetPass=( email)=>{
    //       sendPasswordResetEmail(auth , email)

    //   }





    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoding(false);

        })


        return () => {
            unsubscribe();
        }
    }, [])


    useEffect(() => {
        if (!user) return;
        axios.get(`https://blood-back-ten.vercel.app/users/role/${user?.email}`)
            .then(res => {
                setRole(res.data.role)
                setuserStatus(res.data.status)
                // console.log(res.data)
                setRoleLoding(false)

            })
    }, [user?.email,userCreated])



    const authData = {
        user,
        setUser,
        creatUser,
        logOut,
        signIn,
        loading,
        setLoding,
        updateUser,
        handleGoogleIn,
        auth,
        getAuth,
        role,
        roleLoading,
        userStatus,userCreated,setUserCreated

    };
    return <AuthContext value={authData}>{children}</AuthContext>

};

export default AuthProvider;