import { useMemo, useState } from "react";

 const userList= [
        {id:101, name:"Nishanth"},
         {id:102, name:"Mounika"}, 
         {id:103, name:"Indu"}, 
         {id:104, name:"Srikar"},
          {id:105, name:"Nithin"},
           {id:106, name:"Venkat"},
    ];
function UseMemoo()
{
 const[search, setSearch]=useState('');
//memorizes filtered users
const filterUsers= useMemo(()=>{
    console.log("filtering users....");
    return userList.filter((user)=>
user.name.toLowerCase().includes(search.toLowerCase())
    );
},[search])//only re- runs when search modifies

return(
    <>
    <h2>USer Search</h2>
    <input type="text"
    placeholder="search users...."
    value={search}
    onChange={(e)=>setSearch(e.target.value)}
    ></input>
    <ul>
        {filterUsers.map((user)=>(
            <li key={user.id}>{user.name}</li>
        ))}
    </ul>
    </>
)
}
export default UseMemoo;