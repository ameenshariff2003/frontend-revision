import axios from 'axios'
import React,{useState,useEffect } from 'react'
import { useParams } from 'react-router-dom'
const apiUrl = import.meta.env.VITE_URL
import { useNavigate } from 'react-router-dom'



const Update = () => {
    const navigate = useNavigate()
    const {id} = useParams()
        const [data, setData] = useState(null)
        const [change,setChange] = useState(null)

         const handelChange = (e) =>{

        const {name,value} = e.target

        setChange((prev)=>({


            ...prev,
            [name]:value

        }))
    }
    const onSubmit = async(e)=>{
        e.preventDefault()
        console.log(change)
        const updateNotes = await axios.put(`${apiUrl}/${id}`,change)
        .then(()=>{
            console.log("done")
        })
        navigate("/")
        
    }
    


     useEffect(() => {

        const fetchData = async () => {
            const res = await axios.get(`${apiUrl}/${id}`)
            console.log(res.data)
            setData(res.data)
            setChange(res.data)



        }

        fetchData()
        console.log(data)

    }, [])
  return (
    <>

{change ? (
 <div>
    <div className='w-[100%] bg-black p-7  h-[50%] flex flex-start items-center  justify-between gap-5'>
    <form onSubmit={onSubmit} >

    <div className='w-[100%] mb-4 flex gap-7'>
    
    <label className='text-red-300' htmlFor="title">title</label>
    <input type="text" name='title' id='title' className=' text-black w-[200px] h-[100px] bg-red-300'  value={change.title} onChange={handelChange} />
    
    </div>

    <div className='w-[100%] mb-4 flex gap-7'>
    
    <label className='text-red-300' htmlFor="desc">desc</label>
    <textarea className=' bg-red-300 text-black w-[200px] h-[100px]' name="desc" id="desc"   value={change.desc} onChange={handelChange} />
    
    </div>
         
    
    <button className="bg-black border-1 red-300 text-red-300 active:bg-red-500 px-4 py-2" type='submit'>add</button>
    </form>
   
      
    </div>
      
    </div>
) : (
  <p>Loading...</p>
)}    
  </>)
}

export default Update
