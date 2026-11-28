import { useState } from 'react'

function App() {
  const [task, setTask] = useState('');
  const [toDoList, setToDoList] = useState([
    {id: 1, text: 'Finish React To-Do app', completed: false},
    {id: 2, text: 'Clean workspace', completed: false},
    {id: 3, text: 'Watch React Tutorial', completed: false},
    {id: 4, text: 'Solve one leetcode problem', completed: false},
  ])


  function addTask(){
    let newText = task.trim()

    const todoRegex = /^(?=.*[A-Za-z])[A-Za-z0-9.,!?'"/()\- ]+$/;

    if(newText === '' || !todoRegex.test(newText)){
      alert('please enter a valid task')
      setTask('')
      return
    }

    const exists = toDoList.filter((task) => task.text.toLowerCase() === newText.toLowerCase())

    if(exists){
      alert('Task is aready in your todo list')
      setTask('')
      return
    }

    let newTask = {
      id: toDoList.length + 1,
      text: newText,
      completed: false
    }

    setToDoList([...toDoList, newTask])
    setTask('')
  }

  function deleteTask(id){
    let confirmDelete = confirm('Are you sure want to delete?')
    if(confirmDelete) setToDoList(toDoList.filter((t) => id !== t.id))
  }

  function editTask(id){
    const taskToEdit = toDoList.find(t => t.id === id)

    const editedTask = prompt('Edit your task: ', taskToEdit.text)

    if(editedTask !== null && editedTask.trim() !== ""){
      setToDoList(toDoList.map((t) => t.id === id ?{...t, text: editedTask}: t))
    }else{
      alert('Please provide valid task')
    }
  }

  function triggerStatus(id){
    setToDoList(toDoList.map((t)=> {
      if(t.id === id){
        return {...t, completed : !t.completed}
      }else{
        return t
      }
    } ))
  }
  
  return (
    <div className="to-do-container">
       <h1>To Do List📋</h1>
       
       <div className='input-container'>
          <input type="text" placeholder='Enter Todo here...' 
                  value={task} onChange={(e) => setTask(e.target.value)}/>
          <button className='add-button' onClick={addTask}>Add</button>
       </div>

       <div className="list-container">
        <ol>
          {toDoList.map((t) => 
                   <li key={t.id}>
                    <input type="checkbox" checked={t.completed} onChange={()=>triggerStatus(t.id)}/>
                     <span className={t.completed ? "task": ""}> {t.text}</span>
                    <button className='delete-button' onClick={() => deleteTask(t.id)}>Delete</button>
                    <button className='edit-button' onClick={() => editTask(t.id)}>Edit</button>
                    </li>)}
        </ol>
       </div>
    </div>
  )
}

export default App
