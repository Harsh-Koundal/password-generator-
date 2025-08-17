import React, { useCallback, useEffect, useRef, useState } from 'react'

const Pass = () => {
    const [length, setLength] = useState(8);
    const [numberAllowed,setNumberAllowed] = useState(false);
    const [charAllowed,setCharAllowed] = useState(false);
    const [pass,setPass] = useState("");
    const passRef = useRef(null)

    const generatePass = useCallback(()=>{
        let password = "";
        let str = 
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
        if(numberAllowed) str+="0123456789";
        if(charAllowed) str+="!@#$%^&*()_+";

        for(let i=1; i<length;i++){
          const char = Math.floor(Math.random() *str.length + 1);
          password +=str.charAt(char)
        }

        setPass(password)
    },[length,numberAllowed,charAllowed]);

    useEffect(()=>{
        generatePass();
    },[length,numberAllowed,charAllowed]);
    function copyPass(){
        window.navigator.clipboard.writeText(pass);
        passRef.current?.select()
    }
  return (
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 bg-gray-800 text-orange-500'>
      <h1 className='text-white text-center my-3'>Password Generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        <input type="text" value={pass} placeholder='password' readOnly className='outline-none w-full py-1 px-3' ref={passRef}/>
        <button className='bg-blue-600 text-white w-20' onClick={copyPass}>copy</button>
      </div>
      <div className='flex gap-3'>
      <div className='flex text-sm gap-x-2'>
        <input type="range" min={6} max={20} value={length} className='cursor-pointer' onChange={(e)=>setLength(e.target.value)}/>
        <label htmlFor="length">Length : {length}</label>
      </div>
      <div className='flex text-sm gap-x- '>
        <input type="checkbox" defaultChecked={numberAllowed} id='numbers' className='cursor-pointer' onChange={()=>{setNumberAllowed((prev)=> !prev)}}/>
        <label htmlFor="numbers" className='cursor-pointer'>Numbers</label>
      </div>
      <div className='flex text-sm gap-x- '>
        <input type="checkbox" defaultChecked={charAllowed} id='character' className='cursor-pointer' onChange={()=>{setCharAllowed((prev)=> !prev)}}/>
        <label htmlFor="character" className='cursor-pointer'>Character</label>
      </div>
      </div>
    </div>
  )
}

export default Pass
