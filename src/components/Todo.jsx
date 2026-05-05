// import React, { useState } from "react";
// import { toast, ToastContainer } from "react-toastify";

// export const Todo = () => {
//   const [todo, setTodo] = useState("");
//   const [todoArray, setTodoArray] = useState([]);

//   const Addtodo = () => {
//     if (!todo)
//       // return alert("Fill this field")
//       return toast.error("Kindly input a todo");

//     setTodoArray([...todoArray, todo]);
//     console.log(todoArray);

//     toast.success("Todo added!!");
//   };

//   const handleDelete = (index) => {
//    const newArray = [...todoArray];

//    newArray.splice(index, 1)

//    setTodoArray(newArray)
    
//   }

//   const deleteWithFilter = (index) => {
//     console.log(index);
    
//    setTodoArray(todoArray.filter((_, i) => i !== index))
//   }

//   return (
//     <>
//       <div>Todo</div>
//       <h1>What are you doing today?</h1>
//       <input
//         onChange={(e) => setTodo(e.target.value)}
//         placeholder="Enter Todo"
//         type="text"
//       />
//       <button onClick={Addtodo}>Addtodo</button>

//       {todoArray.map((todo, index) => (
//         <div>
//           <h1>{todo}</h1>
//           <button>Edit</button>
//           {/* <button onClick={() => {handleDelete(index)}}>Delete</button> */}
//           <button onClick={() => {deleteWithFilter(index)}}>Delete</button>
//         </div>
//       ))}

//       <ToastContainer />
//     </>
//   );
// };


import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";

export const Todo = () => {
  const [todo, setTodo] = useState("");
  const [todoArray, setTodoArray] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addTodo = () => {
    if (!todo) return toast.error("Kindly input a todo");

    // If editing, update instead of adding
    if (editIndex !== null) {
      const updatedTodos = [...todoArray];
      updatedTodos[editIndex] = todo;
      setTodoArray(updatedTodos);
      setEditIndex(null);
      toast.success("Todo updated!");
    } else {
      setTodoArray([...todoArray, todo]);
      toast.success("Todo added!");
    }

    setTodo("");
  };

  const deleteTodo = (index) => {
    setTodoArray(todoArray.filter((_, i) => i !== index));
    toast.info("Todo deleted");
  };

  const editTodo = (index) => {
    setTodo(todoArray[index]);
    setEditIndex(index);
  };

  return (
    <>
      <h1>Todo App</h1>

      <input
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        placeholder="Enter Todo"
        type="text"
      />

      <button onClick={addTodo}>
        {editIndex !== null ? "Update Todo" : "Add Todo"}
      </button>

      <br /><br />

      {/* TABLE */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>S/N</th>
            <th>Student Name</th>
            <th>Course</th>
            <th>level</th>
            <th>Actions</th>
           
          </tr>
        </thead>

        <tbody>
          {todoArray.length === 0 ? (
            <tr>
              <td colSpan="3">No todos yet</td>
            </tr>
          ) : (
            todoArray.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item}</td>
                <td>
                  <button onClick={() => editTodo(index)}>Edit</button>
                  <button onClick={() => deleteTodo(index)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <ToastContainer />
    </>
  );
};
