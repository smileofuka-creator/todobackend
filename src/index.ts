


import { Hono } from "hono";
import { cors } from "hono/cors";

const app = new Hono();

app.use("*",cors())

const todos = [
  {
    id: "1",
    title: "Geree tseverleh",
    isDone: false,
  }, {
    id: "2",
    title: "hool hiih",
    isDone: false,
  }, {
    id: "3",
    title: "bank oroh",
    isDone: false,
  },
   {
    id: "4",
    title: "uulzalt tovloh",
    isDone: false,
  },
] 

app.get("/todos/:id", (c)=> {
  const id= c.req.param("id");
  const foundTodo= todos.find((todo)=> todo.id === id);
  return c.json(foundTodo)
})
 
 app.post("/todos", async (c)=>{
  const input = await c.req.json();
  todos.push(input);
  console.log("TODOS", todos)
  return c.json({
    message:"Nemlee",
    todos: input,
  })
 })

app.put("/todos/:id", async (c) => {

  const id = c.req.param("id");
  const updates = await c.req.json();
  
  const todo = todos.find((todo) => todo.id === id);

  if (!todo) {
    return c.json({ message: "Todo олдсонгүй!" }, 404);
  }


  if (updates.title !== undefined) todo.title = updates.title;
  if (updates.isDone !== undefined) todo.isDone = updates.isDone;
  console.log("ШИНЭЧЛЭГДСЭН TODOS:", todos);

  return c.json({
    message: "Амжилттай шинэчлэгдлээ",
    todo: todo
  });
});


app.delete("/todos/:id", (c) => {

  const id = c.req.param("id");

  const index = todos.findIndex((todo) => todo.id === id);

  if (index === -1) {
    return c.json({ message: "Todo олдсонгүй!" }, 404);
  }


  const deletedTodo = todos.splice(index, 1);


  console.log("УСТГАГДСАНЫ ДАРААХ TODOS:", todos);


  return c.json({
    message: "Амжилттай устгагдлаа",
    todo: deletedTodo[0]
  });
});





app.get("/", (c) => {
  return c.json(todos
    );
});

console.log(todos)
export default app;
 




// "use client"
// import axios from "axios";
// import React, { useState, useEffect } from "react";




// type TodoType = {
//   id: string;
//   title: string;
//   idDone: boolean;
// }

// export default function Home() {
//   const [todos, setTodos] = useState<TodoType[]>([])
//   const getTodos= async ()  =>{
//     const response = await axios.get("http://localhost:3000/")
//     console.log("RESPONSE", response);
//     setTodos(response.data)
//   };

//   useEffect(()=>{
//     getTodos();
//   },[]);


//   return (
//     <div className="flex flex-col text-black">
//       {todos?.map((todo)=>{
//         return <div key ={todo.id}>{todo.title}</div>;
//       })}

//     </div>
//   );
// }
