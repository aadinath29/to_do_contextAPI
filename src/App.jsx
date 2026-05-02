import { useEffect, useState } from "react"
import TodoForm from "./components/todoform";
function App() {
    const [todos , settodos] = useState([]);
    const addtodo = (todo) => {
        settodo( (prev) =>  [ {id:Date.now() , ...todo} , {...prev}])
    }

    const updatetodo = (id , updatedTodo) =>{

        // settodo( (prev) => prev.map( (todo) => {
        //     if(id===todo.id){
        //         return updatedTodo ;
        //     }
        //     return todo
        // }))

         settodo((prev) =>  prev.map((item)=> item.id == id ? updatedTodo : item) );

    }
    const deletetodo = (id) => {
        settodo((prev) => prev.filter( (eachid) => eachid.id != id))
    }
    const togglecomplete = (id) => {
        settodo((prev) => prev.map((item) => item.id==id? {...item , completed : !item.completed} : prevtodo))
    }
    useEffect((prev)=>{
        const  xyz = JSON.parse(localStorage.getItem("todos"))
        if(todos && todos.length > 0){
            settodo(todos)
        }
    },[todos])

    useEffect(() => {
        localStorage.setItem("todos" , JSON.stringify("todos"))
    } , [todos])

  return (
    <>
    <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        {/* Todo form goes here */} 
                        <TodoForm/>
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {/*Loop and Add TodoItem here */}
                       { todos.map((todo) => (
                        <div key={todo.id} className="w-full">
                            <TodoItem todo = {todo}/>
                        </div>
                        ))}
                    </div>
                </div>
            </div>
    </>
  )
}

export default App
