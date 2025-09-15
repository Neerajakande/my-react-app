import { useEffect, useRef, useState } from "react";

function Reference()
{
    const[inputval,setinputval]=useState("");
    const count=useRef(0);
    useEffect(()=>{
        count.current=count.current+1;
    });
    return(
        <>
        <p>Enter input</p>
        <input type="text" value={inputval}
        onChange={(e)=>
            setinputval(e.target.value)}></input>
            <h1>render count:{count.current}</h1>


        
        </>
    );
}
export default Reference;