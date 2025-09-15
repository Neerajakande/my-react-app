import React, { useCallback, useState } from "react";
import Usestate from "./Usestate";

const Button=React.memo(({onClick,text})=>{
    console.log(`Child ${text} button rendered`);

return <button onClick={onClick}>{text}</button>
});
//parent
function UseCall()
{
    const[count1,setCount1]=useState(0);
    const[count2,setCount2]=useState(0);
    //func is recreated on every  render

    const handleClick1 =useCallback (()=>
    {
        setCount1(count1+1);
    },[count1]);
    const handleClick2 =useCallback( ()=>
    {
        setCount2(count2+1);
    },[count2]);
console.log("parent rendered")
    return(
        <>
        <h2>With callback</h2>
        <p>count1: {count1}</p>
         <p>count2: {count2}</p>

    <Button onClick={handleClick1} text="neeraja 1" />    
    <Button onClick={handleClick2} text="queen 2" />    

        </>
    )
}
export default UseCall;