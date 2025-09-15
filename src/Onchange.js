import { useState } from "react";

function Onchange()
{
    const[name,setName]=useState(" ");
    const handlechange=(e)=>{
        setName(e.target.value);
    };
    return(
        <div>
            <input type="text" value={name}
            onChange={handlechange}
            placeholder="enter your name">

            </input>
            <p> myname is<b>{name}</b></p>
        </div>
    );
}
export default Onchange;