import { createContext, useContext, useState } from "react";
import { createCookie } from "react-router-dom";
const UserContext = createContext();
function Component()

{
   
    const[user,setUser]=useState("Chikky");
    return(
        <UserContext.Provider value={user}>
        <h1>{`Hello ${user}!`}</h1>
        <Component1></Component1>

        </UserContext.Provider>
    );
}
function Component1()
{
return(
    <>
    <h2>Sowmya Component</h2>
    <Component2></Component2>
    </>
);
}
function Component2()
{
    return(
        <>
    
    <h2>Neeraja Component</h2>
    <Component3></Component3>
    </>
    );
}
function Component3()
{
    return(
        <>
        <h3>Likhita Component </h3>
        <Component4></Component4>
        </>
    );
}
function Component4()
{
    const a=useContext(UserContext);
    return(
        <>
        <h3>Srikar Coponent</h3>
        <h2>{`Hello${a}again!`}</h2>
        </>
    );
}
export default Component;
       
  