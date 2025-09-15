import { useState } from "react";

function Usestate()
{
    const[color,setColor]=useState("purple");
    const[carname,setCarName]=useState("Benz");
    return(
    <>
    <h1>this is an example for useState in state management{color} </h1>
    <p>my favourite car is{carname}</p>
    <button onClick={() => setColor("red")} > click </button>
    <button onClick={() => setCarName("volswagon")}> click </button>
    </>
    );
}
export default Usestate;