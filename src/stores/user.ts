import {defineStore} from 'pinia';
import type {UserDTO} from '@/types/user';


interface UserState {
    
    currentUser: UserDTO | null;
    
}

export const useUserStore = defineStore('user', { 
    state: ():UserState=>({
        
        currentUser: null,
        
        }),
    getters:{
        hasUser:(state)=>state.currentUser !== null,
        levelLabel:(state)=> state.currentUser !== null ? "L"+state.currentUser.level: "-"
    }, 
    actions:{
        
        setCurrentUser(user: UserDTO){
            this.currentUser = user
        },
        clearCurrentUser(){
            this.currentUser=null
        },
        

    }
});

