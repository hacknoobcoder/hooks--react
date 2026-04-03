import { useState, useCallback , useEffect,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

function App() {
  const [length, setlength] = useState(8)
  const [numberAllowed , setnumberAllowed] = useState(false)
  const [characterAllowed, setcharacterAllowed] = useState(false)
  const [password,setPassword] = useState()

  const passwordRef = useRef(null)

  const passGenrator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed){
      str+= "123456789"
    }
    if(characterAllowed){
      str+= "!@#$%^&"
    }

    for(let i = 1; i<=length; i++){
      let char = Math.floor(Math.random()*str.length+1)
      pass += str.charAt(char)

    }
    setPassword(pass)
  },[length,numberAllowed,characterAllowed ,setPassword])

  const copyPasswordToClipboard = useCallback(()=>{
    window.navigator.clipboard.writeText(password)
    passwordRef.current?.select()
  },[password])

  useEffect(()=>{
    passGenrator()
  },[length,numberAllowed,characterAllowed , passGenrator])

  return (
    <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 bg-gray-700 text-white sticky'>
      <h2 className='text-white text-center my-3'>Password Genrator</h2>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
      <input  type="text"
      value={password}
      className='outline-non w-full py-1 px-3 bg-white text-black rounded-1xl'
      placeholder='password'
      readOnly
      ref={passwordRef}
      />

      <button className='bg-blue-500'
      onClick={copyPasswordToClipboard}
      >Copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
    <div className='flex items-center gap-x-1'>
      <input 
      type="range"
      min={6}
      max={50}
      value={length}
      className='cursor-pointer outline-non w-full py-1 px-3 bg-white text-black rounded-2xl'
      onChange={(e)=>{setlength(e.target.value)}}
      />
        <label>length:{length}</label>
    </div>
    <div className='flex items-center gap-x-1'>
      <input 
      type="checkbox" 
      defaultChecked={numberAllowed}
      id='numberinput'
      onChange={()=>{
        setnumberAllowed((prev)=>!prev)
      }}
      />
      <label htmlFor="numberAllowed">Numbers</label>

    </div>
    <div className='flex items-center gap-x-1'>
            <input 
      type="checkbox" 
      defaultChecked={characterAllowed}
      id='characterInput'
      onChange={()=>{
        setcharacterAllowed((prev)=>!prev)
      }}
      />
      <label htmlFor="characterAllowed">Characters</label>
    </div>
      </div>
    </div>
          </>
  )
}

export default App
