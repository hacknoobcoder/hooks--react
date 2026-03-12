import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/card'

function App() {
  

  let myObj = {
    username: 'cahi aur code'
  }


      let [count,setCount] = useState(0)

      function addValue(){
      if(count<20){
          setCount(count+1)
      }else{
        return 0;
      }

        
      }

      function removeValue(){
        if(count>0){
        setCount(count-1)
      }  else{
        return 0;
      }
      }
  return (
    <>
      <h1 className='bg-green-400'>Chai Aur Tailwind</h1>
      <Card username='naveen'/>
      <Card username='Chai or Code'/>
      <button onClick={addValue}>ADD VALUE:{count}</button>
      <button onClick={removeValue}>REMOVE VALUE: {count}</button>
    </>
  )
}

export default App
