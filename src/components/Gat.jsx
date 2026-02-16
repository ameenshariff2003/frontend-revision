import axios from 'axios'
import React, { useEffect, useState } from 'react'
const apiUrl = import.meta.env.VITE_URL
import { useNavigate } from 'react-router-dom'





const Gat = () => {
    const [data, setData] = useState([])
    const navigate = useNavigate()

     const handelDelete = async(id)=>{

        const delData = await axios.delete(`${apiUrl}/${id}`)
        .then(()=>{
            console.log("delete success")
window.location.reload()
        })

    

    }
    const  onUpdate = (id)=>{
        navigate(`/${id}`)

    }

    useEffect(() => {

        const fetchData = async () => {
            const res = await axios.get(apiUrl)
            setData(res.data)



        }

        fetchData()
        console.log(data)

    }, [])
    return (
        <div className='flex flex-col items-center bg-black justify-start p-5' >
            {data.map((item, id) => {
                return (
                    <div key={id} className='w-[100%] mb-7 p-4 h-[100px] border-1 flex justify-between text-red-300 bg-black '>
                        <div>

                            <p> title -- {item.title}</p>
                            <p>Desc -- {item.desc}</p>

                        </div>


                        <div>

                            <button className="bg-black border-1 red-300 text-red-300 px-4 mr-4 py-2 active:bg-red-500"  onClick={()=>onUpdate(item._id)} type='submit'>update</button>
                            <button className="bg-black border-1 red-300 text-red-300 px-4 py-2 active:bg-red-500" onClick={()=>handelDelete(item._id)} type='submit'>delete</button>


                        </div>

                    </div>
                )
            })}


        </div>
    )
}

export default Gat
