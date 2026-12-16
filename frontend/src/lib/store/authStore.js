import { User } from "lucide-react";
import { create } from "zustand";
import {persist } from 'zustand/middleware'

const useAuthStore = create(

    persist(

        (set, get) =>({

            user: null,
            token: null,
            isAuthenticated: false,

            //set user data and token after sucesfully

            setAuth: (userData, token)=> set({
                user: userData,
                token,
                isAuthenticated: true
            }),

            // clear data after logout

            clearAuth: ()=>set({
                user: null,
                token: null,
                isAuthenticated: false
            }),


            // Get token (for use outside of react component)

            getToken : ()=> get().token

            

        }),

        {
            name: "auth-storage",
            partialize: (state)=>({
                user: state.user,
                token: state.token,
                isAuthenticated: state.isAuthenticated
            })
        }


    )

)

export default useAuthStore;