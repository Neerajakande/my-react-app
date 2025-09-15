import { useRef, useState } from "react";

function StopWatch()
{
    const[time,setTime]= useState(0)
    const intrId =useRef(null);

    const startTimer=()=>{
        //prevent multiple intervals
        if(intrId.current!==null)return;
        intrId.current=setInterval(()=>{
            setTime(preTime => preTime+1)
        },1000)
    }

    const stopTimer =()=>{
        clearInterval(intrId.current);
        intrId.current=null;
    }

    const resetTimer =()=>
    {
        stopTimer();
        setTime(0);
    }
 return (
    <>
    <div style={{textAlign:'center', color:'red'}}>
        <h2> StopWatch</h2>
        <h1>{time}s</h1>
        <div style={{marginTop:20}}>
            <button onClick={startTimer}>Start </button>{''}
            <button onClick={stopTimer}>Stop </button>{''}
            <button onClick={resetTimer}>Reset </button>{''}

        </div>
        
    </div>
    
    </>
 )
}
export default StopWatch;