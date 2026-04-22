import { useState } from "react"


function App() {
 
  const[name,setName]= useState('');
  const[email,setEmail]= useState('');
  const[pass,setPass]= useState('');
 const[count,setCount]= useState(0);
 const[click,setClick]= useState(false);
 const[buttonclick,setButtonClick]= useState(false);
 const[step,setStep] = useState(1);

 function nextBtn(){
  setButtonClick(true);
  setCount((count=>count+1));
  setStep((step=>step+1));
}

 function backBtn(){
  setButtonClick(false);
  setCount((count=>count-1));
  setStep((step=>step-1));
}


  return (
    <>
      
               
  <div className="h-screen flex justify-center items-center">


   <div className="flex flex-col justify-center items-center gap-8 p-8 text-white relative">


  <div className={`w-[500px] h-[350px] bg-gray-800 rounded-xl flex flex-col justify-center items-center gap-10 p-8 text-white absolute ${count===2? 'hidden':'block'}`}>

   <div className="font-bold text-2xl">Step-{step}</div>

   <div className="w-full flex justify-center items-center relative">

    <input onChange={(e)=>setName(e.target.value)} className={`w-full h-[60px] rounded-md border-1 border-gray-400 pl-2 absolute ${count===0? 'block':'hidden'}`} placeholder="Enter name" type="text" />

    <input onChange={(e)=>setEmail(e.target.value)} className={`w-full h-[60px] rounded-md border-1 border-gray-400 pl-2 absolute ${count===1? 'block':'hidden'}`} placeholder="Enter email" type="text"/>

    {/* <input onChange={(e)=>setPass(e.target.value)} className={`w-full h-[60px] rounded-md border-1 border-gray-400 pl-2 absolute ${count===2? 'block':'hidden'}`} placeholder="Enter password" type="password" /> */}

   </div>


   <div className="text-red-600 text-xl font-bold"></div>

  <div className='w-full flex justify-center items-center gap-4'> 

    <button onClick={backBtn} className={`w-[200px] h-[65px] bg-pink-600 rounded-md text-white text-xl ${buttonclick? 'block':'hidden'}`}>Back</button>

    <button onClick={nextBtn} className={`w-[200px] h-[65px] bg-pink-600 rounded-md text-white text-xl ${buttonclick? 'w-1/2':'w-full'}`}>Next</button>
   </div> 


   </div>


   <div className={`w-[500px] h-[350px]  bg-gray-300 rounded-xl flex flex-col justify-start text-black p-8 gap-6 absolute ${count===2? 'block':'hidden'}`}>


   <div className="w-full flex justify-center font-bold text-2xl ">Step-{step}</div>

    <div>Review</div>
   <div className="font-bold">Name : {name}</div>
   <div className="font-bold">Email : {email}</div>
    {/* <div className="font-bold">Password: {pass}</div> */}

   

   </div>

   </div>
   </div>

    </>
  )
}

export default App
