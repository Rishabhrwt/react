import React, { useState } from 'react'

const App = () => {


const [student, setStudent] = useState({ name: "Rishabh", age: 25, course: "React" })

const changeinput = (e)=>{
  setStudent(prev=>({...prev, name:e.target.value}))
}

return (
  <div>
    <h1>{student.name}, {student.age}, {student.course}</h1>
    <input type="text" onChange={changeinput} value={student.name} />
  </div>
)
}

export default App