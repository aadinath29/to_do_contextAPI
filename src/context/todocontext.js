import { createContext, useContext } from "react";


export const todocontext  = createContext({
    todo : {
        id : 1 , 
        todo : "text here",
        complete  : false
 
    } ,
    addtodo : (id) =>{},
    updatetodo : (id , prev) => {} ,
    deletetodo : (id) => {},
    toddlecomplete : (id) =>{}

})

export const usetodo = () => { return useContext(todocontext)}

export const todoprovider = todocontext.Provider ;