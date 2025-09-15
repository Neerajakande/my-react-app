import { useEffect, useRef, useState } from "react";
import Usestate from "./Usestate";

function Ref1()
{
    const[inputV,setinputV]=useState("");
    const preinput=useRef("");
    useEffect(()=>{
        preinput.current=inputV;
    },[inputV]);
    return(
        <>
        <p>Enter Input</p>
        <input type="text" value={inputV} onChange={(e)=>setinputV(e.target.value)}></input>
        <h2>current value:{inputV}</h2>
        <h2>privious value:{preinput.current}</h2>
        </>
    );

}
export default Ref1;