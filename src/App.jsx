import { useState, useEffect } from 'react'

import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
 

function App() {
 
  const [todo, setTodo] = useState("")
  // const [todos, setTodos] = useState([])


 
const [todos, setTodos] = useState(() => {
  const saved = localStorage.getItem("todos");
  return saved ? JSON.parse(saved) : [];
});

const [showFinished, setshowFinished] = useState(true)

useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);

 




const handlAdd = ()=>{
setTodos([...todos, { id: uuidv4(),todo, isCompleted: false}])
setTodo('')



}



const handlEdit = (e, id)=>{
  let t = todos.filter(item=>
    item.id===id
  )
  setTodo(t[0].todo)

  let newTodos = todos.filter(item=>{
   return item.id!==id;
  })
  setTodos(newTodos)

 
}



const handlDelete = (e, id)=>{
  let newTodos = todos.filter(item=>{
   return item.id!==id;
  })
  setTodos(newTodos)

  
}



const handlChange = (e)=>{
  setTodo(e.target.value)
  
}



const handleCheckBox = (e)=>{
let id = e.target.name;

 
  let index = todos.findIndex(item =>{
    return item.id===id;
    
  })
 
  let newTodos = [...todos];
  newTodos[index].isCompleted = !newTodos[index].isCompleted;
 
  setTodos(newTodos)

 
}

const toggleFinished = () => {
  setshowFinished(prev => !prev);
};

  return (
   <div className="min-h-screen  from-violet-100 to-purple-200">
  <Navbar />

  <div className="max-w-3xl mx-auto my-10 rounded-xl bg-white shadow-lg p-6">
    
    <div className="addTodo my-6">
      <h2 className="text-xl font-bold text-black mb-3">Add a Todo</h2>
      
      <div className="flex gap-3">
        <input onChange={handlChange} value={todo} type="text" placeholder="Enter your todo..."
          className="w-full border border-violet-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black" />
        {/* Add Button */}
        <button onClick={handlAdd} disabled={todo.length <=3}
          className="bg-black hover:bg-violet-900 text-white px-4 py-2 rounded-lg text-sm font-semibold transition" > Add
        </button>
      </div>
     
    </div>
    {/* Show Finished Toggle */}
  <input type="checkbox" checked={showFinished} onChange={toggleFinished} /> Show Finished
    {/* Todos List */}
    <h2 className="text-xl font-bold text-black mb-4">Your Todos</h2>

    <div className="todos space-y-3">
      {todos.length === 0 && (
        <div className="text-gray-500 text-center py-6">
          No Todos to display
        </div>
      )}
{/* Add item in todos */}
      {todos.map((item) => {
        return (  
         (showFinished || !item.isCompleted)&& <div key={item.id}  className="todo flex items-start justify-between bg-violet-50 p-3 rounded-lg shadow-sm" >
            <div className="flex items-center gap-3  ">
              <input name={item.id} onChange={handleCheckBox} type="checkbox" checked={item.isCompleted} className="w-4 h-4 accent-violet-700" />

              <span className={`${ item.isCompleted ? "line-through text-gray-400" : "text-gray-800   " } ` } >{item.todo} </span>
            </div>

            <div className="buttons flex gap-2">
              {/* Edit Button */}
              <button onClick={(e) => handlEdit(e, item.id)}
                className="bg-black hover:bg-violet-800 text-white px-3 py-1 rounded-md text-sm transition" ><FaRegEdit /></button>
               {/* Delete Button */}
              <button onClick={(e) => { handlDelete(e, item.id);}}
                className="bg-black hover:bg-red-700 text-white px-3 py-1 rounded-md text-sm transition" ><MdDelete />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  </div>
</div>

  )
}

export default App
