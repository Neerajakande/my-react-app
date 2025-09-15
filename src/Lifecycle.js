import { useEffect, useState } from "react";

function Lifecycle()
{
    const[Count,setCount]=useState(0);
    useEffect(()=>{
        console.log("component mounted");
        return()=>{
            console.log("component unmounted");
        };
    },[]);
    useEffect(()=>{
        console.log(`count updated:${Count}`);

    },[Count]);
    return(
        <div style={{textAlign:"center",marginTop:"30px"}}>
            <h1>react Lifecycle example</h1>
            <h2>count:{Count}</h2>
        <button onClick={()=>setCount(Count+1)}>Increase</button>
        </div>
    );
}
export default Lifecycle;