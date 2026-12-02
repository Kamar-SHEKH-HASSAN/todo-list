import { useRef, useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false)

  const [todos, setTodos] = useState([]);

  const inputRef = useRef();
  const dateRef = useRef();

  const handleAddTodo = () => {
    const text = inputRef.current.value;
    const newItem ={compaleted: false, text, date: dateRef.current.value};
    setTodos([...todos, newItem]);
    inputRef.current.value = "";
  };

  const handleItemDone = (index) => {
    const newTodos =[...todos]
    newTodos[index].compaleted = !newTodos[index].compaleted
    setTodos(newTodos)

  };
  const hadleDeleteItem =(index) => {
    const newTodos =[...todos]
    newTodos.splice(index,1)
    setTodos(newTodos)

  }

  return (
    <div className={darkMode ? "App dark" : "App"}>
      <h2>To Do List</h2>
      <div className="to-do-container">
        <ul>
          {todos.map(({text, compaleted, date}, index) => {
            return (
              <div className="item">
              <li
                className={compaleted ? "done":""} 
                key={index}
                onClick={() => handleItemDone(index)}
              >
                {text}   
                <br/>
                <small>📅 {date}</small>    
               </li>
               <span onClick= {() => hadleDeleteItem (index)}>❌</span>
              </div>
            );
          })}
       </ul>
       <input ref={inputRef} placeholder="Enter item..." />
       <input ref={dateRef} type="date" />
       <button onClick={handleAddTodo}>Add</button>
       <div>
       <h3> change the mode </h3>
       </div>
       <button onClick={() => setDarkMode(!darkMode)}> {darkMode? "☀️ Light Mode" : "🌙 Dark Mode"}</button>
      </div>      
    </div>
  );
}
export default App;