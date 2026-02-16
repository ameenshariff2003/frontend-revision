import React, { useState } from 'react'
import axios from 'axios'
const apiUrl = import.meta.env.VITE_URL

const Add = () => {
    const [data,setData] = useState({
        title:"",
        desc:""
    })


    const onSumit=async(e)=>{
                        e.preventDefault()
                       const post = await axios.post(apiUrl,data)
                       .then(()=>{
                        console.log("post success")
                        window.location.reload()
                       })
                       .catch((err)=>{
                        console.log(err)
                       })




    }
    const handelChange = (e) =>{

        const {name,value} = e.target

        setData((prev)=>({


            ...prev,
            [name]:value

        }))
    }

   
  return (
    <div className='w-[100%] bg-black p-7  h-[50%] flex flex-start items-center  justify-between gap-5'>
    <form onSubmit={onSumit}>

    <div className='w-[100%] mb-4 flex gap-7'>
    
    <label className='text-red-300' htmlFor="title">title</label>
    <input type="text" name='title' id='title' className=' w-[200px] h-[100px] bg-red-300'  value={data.title} onChange={handelChange} />
    
    </div>

    <div className='w-[100%] mb-4 flex gap-7'>
    
    <label className='text-red-300' htmlFor="desc">desc</label>
    <textarea className=' bg-red-300 w-[200px] h-[100px]' name="desc" id="desc"   value={data.desc} onChange={handelChange} ></textarea>
    
    </div>
         
    
    <button className="bg-black border-1 red-300 text-red-300 active:bg-red-500 px-4 py-2" type='submit'>add</button>
    </form>
   
      
    </div>
  )
}

export default Add
