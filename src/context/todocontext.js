import { createContext, useContext } from "react";


export const todocontext  = createContext({
    todos : {
        id : 1 , 
        todo : "text here",
        complete  : false
 
    } ,
    addtodo : (todo) =>{},
    updatetodo : (id , prev) => {} ,
    deletetodo : (id) => {},
    togglecomplete : (id) =>{}

})

export const usetodo = () => { return useContext(todocontext)}

export const todoprovider = todocontext.Provider ;