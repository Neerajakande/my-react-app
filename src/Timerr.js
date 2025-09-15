import { useEffect, useState } from "react";

function Timerr()
{
    const[count,setCount]=useState(0);
    useEffect(() => {
        setTimeout(() => {
            setCount((count => count +1)
        )},10);
        
    }
    );
    return(
        <>
        <h1>the page rendered {count} times</h1>
        </>
    );
}
export default Timerr;