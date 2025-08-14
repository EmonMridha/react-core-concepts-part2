
import './App.css'
import Counter from './Counter'
import Batsman  from './Batsman'
import {FunName} from './Bowler'

function App() {

  function handleClick(){
    alert("I am clicked")
  }

  const handleClick3 =()=>{
    alert('clicked3')
  }

  const handleClick4 =()=>{
    alert('clicked4')
  }

  const handleAdd5 =(num)=>{
    const newNum= num+5;
    alert (newNum);
  }

  return (
    <>
      <h3>Vite + React</h3>
      <FunName></FunName>
      <Batsman></Batsman>
      <Counter></Counter>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={()=>handleClick3()}>Click3</button>
      <button onClick={()=>handleAdd5(8)}>Click Add 5</button>


    </>
  )
}

export default App
