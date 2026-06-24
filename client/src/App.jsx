import { useState } from 'react'
import { io } from "socket.io-client";
import './App.css'
import { useEffect } from 'react';

function App() {
  const [formInputs, setFormInputs] = useState({})
  const [crudData,setCrudData] = useState([])
  const [isEdit,setIsEdit] = useState(false)
  const socket = io('localhost:3000')
  function handleInput(event){
const {name, value} = event.target;
  let obj = {[name] : value}
setFormInputs((prev)=>({...prev, ...obj}))
  }
  function handleSubmit(){
    console.log(formInputs)
    socket.emit('data',formInputs)

    socket.on('crudData',(response)=>{
    setCrudData(response)
  })
  setFormInputs({
    name:'',
    age:'',
    phone:'',
  })
  }
  function getEditData(data){
    setFormInputs(data)
    setIsEdit(true)
  }
  function handleEdit(){
    console.log(formInputs)

    socket.emit('editData', formInputs)

    setIsEdit(false)
  }
  function handleDelete(id){
     
socket.emit('deleteData', id) 
 console.log("ID:", id)
  console.log("crudData:", crudData)
  }
useEffect(()=>{
socket.on("crudData",(response)=>{
  console.log(response)
  setCrudData(response)
})
},[])
  return (
    <>
     <h1>CRUD Operations</h1>
     <div className='form-field'>

     <input value={formInputs.name} onChange={handleInput} name="name" className='input-field' placeholder="Enter Your Name" />
     <input value={formInputs.age} onChange={handleInput} name="age" className='input-field' placeholder="Enter Your Age" />
     <input value={formInputs.phone} onChange={handleInput} name="phone" className='input-field' placeholder="Enter Your Phone Number" />
     <button onClick={isEdit? handleEdit : handleSubmit}>{isEdit? 'Edit' : 'Add'} Data</button>
     </div>
     <table style={{marginTop: "1rem"}}>
      <tbody>
  <tr>
    <th>Name</th>
    <th>Age</th>
    <th>Phone Number</th>
  </tr>
    {crudData.map((data)=>(
      <>
      
        <tr>
    <td>{data?.name}</td>
    <td>{data?.age}</td>
    <td>{data?.phone}</td>
    <td><button onClick={()=>getEditData(data)}>Edit</button></td>
    <td><button onClick={()=>handleDelete(data?.id)}>Delete</button></td>
  </tr>
        </>
      ))}
 
  </tbody>
</table>
     
    </>
  )
}

export default App
