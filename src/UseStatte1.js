import { useState } from "react";
function UseState1()
{
    const[user,setUser]=useState(101);
    const[error,setError]=useState(0);
    return(
        <>
        <h1>We hired new users{user}</h1>
        <p>error is zero {error}</p>
        <button onClick={()=>setUser(102)}>click</button>
        <button onClick={()=>setError(1)}>click</button>
        </>
    );
}
export default UseState1;