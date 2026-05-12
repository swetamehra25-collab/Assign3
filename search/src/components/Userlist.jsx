import { useEffect, useState } from "react";

function Userlist(){
   
    const [user, setUser] = useState([])
    const[search,setSearch]=useState("")
    const [loading, setLoading] = useState(false)




    useEffect(()=>{
        const getData=async()=>{
            try{
                const response=await fetch('https://jsonplaceholder.typicode.com/users')
                const data=response.json()
                setUser(data)
                // console.log(data)
                setLoading(false)
            }

            catch(error){
                console.log("something went wrong ",error)
                setLoading(false)

            }
        }



        getData()
    },[])
    if (loading && <p> Loading...</p>)
        useEffect(()=>{
            const timer=setTimeout(()=>{
                if(search.trim()!==""){
                    getData(search)
                }
            },5000)
            return()=> clearTimeout(timer)
        },[search])

   
    // const filteredData= user.filter((item)=>{
    //       item.name.toLocalLowerCase().includes(search.toLowerCase())

    // })
        

    return(

<>
<div>
    <h1> User List</h1>
    
 <input  type="text" placeholder="something" value={search} onChange={(e)=>setSearch(e.target.value)}/> 

{/* {user.map (items=>{
    <p> <b> Nmae:</b> {items.name}<b> Email</b> {items.email}</p> */}
{/* })} */}
</div>
</>
    
    )}

export default Userlist;