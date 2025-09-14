import { Header } from "./components/Header";
import { Tabs } from "./components/Tabs";
import { TodoList } from "./components/TodoList";
import { TodoInput } from "./components/TodoInput";
import { useState, useEffect } from "react";

function App() {
  // const todos = [
  //   { input: 'Hello! Add your first todo!', complete: true},
  //   { input: 'This is a second todo!', complete: false},
  //   { input: 'This is a third todo!', complete: false},
  //   { input: 'This is a fourth todo!', complete: true},
  // ]

  const [todos, setTodos] = useState([
    { input: 'Hello! Add your first todo!', complete: true}
  ]) // useState is a hook that allows us to manage state in a functional component

  const [selectedTab, setSelectedTab] = useState('Open')

  function handleAddTodo(newTodo) {
    const newTodoList = [...todos, {input: newTodo, complete: false}]
    setTodos(newTodoList)
    handleSaveData(newTodoList)
  }

  function handleCompleteTodo(index) {
    let newTodoList = [...todos]
    let completedTodo = todos[index]
    completedTodo['complete'] = true
    newTodoList[index] = completedTodo
    setTodos(newTodoList)
    handleSaveData(newTodoList)
  }

  function handleDeleteTodo(index) {
    let newTodoList = todos.filter((todo, todoIndex) => {
      return todoIndex !== index
    })
    setTodos(newTodoList)
    handleSaveData(newTodoList)
  }

  function handleSaveData(currTodos) {
    localStorage.setItem('todo-app', JSON.stringify({ todos: currTodos }))
  }

  useEffect(() => {
    if(!localStorage || !localStorage.getItem('todo-app')) return;
    let db = JSON.parse(localStorage.getItem('todo-app'))
    setTodos(db.todos)
    
  }, [])


  return (
    <>
      <Header todos={todos} />
      <Tabs selectedTab={selectedTab} setSelectedTab=
      {setSelectedTab} todos={todos} />
      <TodoList  handleCompleteTodo = {handleCompleteTodo} handleDeleteTodo = {handleDeleteTodo} todos={todos} selectedTab={selectedTab} />
      <TodoInput handleAddTodo={handleAddTodo} />
    </>
  )
}

export default App
