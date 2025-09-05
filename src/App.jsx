import { useState,useCallback,useEffect,useRef } from 'react'


function App() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(8);
  const [numbersAllowed, setNumbersAllowed] = useState(false);
  const [charactersAllowed, setCharactersAllowed] = useState(false);

  const passwordRef = useRef(null);


  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyZ"
    if (numbersAllowed) {
      str += "0123456789";
    }
    if (charactersAllowed) {
      str += "!@#$%^&*()_+=-[]{}|;':.<>/?";
    }

    for(let i=1;i<=length;i++){
  let index = Math.floor(Math.random() * str.length);
  pass += str.charAt(index);
    }
  setPassword(pass);

  },[length,numbersAllowed,charactersAllowed,setPassword])

  useEffect(() => {
    passwordGenerator();
  },[length,numbersAllowed,charactersAllowed])
  
  const handleNo = () => {
    setNumbersAllowed(!numbersAllowed);
  }
  const handleChar = () => {
    setCharactersAllowed(!charactersAllowed);
  }
  const handleLength = (e) => {
    setLength(e.target.value);
  }

  const copyToClip = () => {
    passwordRef.current.select();
    window.navigator.clipboard.writeText(password)
  }
  
  

  return (
    <>
    <div id="main" className='h-screen w-full bg-zinc-900 flex flex-col justify-start items-center'>
      <h1 className='text-4xl text-white font-bold mt-10 '>Password Generator</h1>
      <div className="container md:h-[200px] h-[60vw] md:w-[550px] w-[95vw] bg-zinc-800 mt-[5vw]">
  
   <input type="text" ref={passwordRef} readOnly value={password} className='h-[30%] w-[75%] bg-zinc-950 ml-5 mt-5 outline-none text-white text-xl px-5' />
   <button onClick={copyToClip}  className='h-[29%] w-[18%] bg-blue-500 font-bold mt-5 active:bg-blue-600 transition-all'>Copy</button>
   
    <div className="inputcontainer flex gap-5 mt-10 ml-5 flex-wrap ">
      <div className=' flex gap-5'>
      <input type="range" min={8} max={40} onChange={(e) => handleLength(e)}/>
      <label className='text-white font-bold'>Length ({length})</label>
      </div>
     <div className=' flex gap-5'> <input type="checkbox" onClick={handleNo} /><span className='text-white font-bold'>Numbers</span></div>
     <div className=' flex gap-5'> <input type="checkbox" onClick={handleChar} /><span className='text-white font-bold'>Characters</span></div>
    </div>
      </div>
    </div>
    </>
  )
}

export default App
