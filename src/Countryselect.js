import { useState } from "react";

function Countryselect()
{
    const[country,setCountry]=useState("");
    const handlechange=(e)=>{
        setCountry(e.target.value);
    };
    return(
        <div style={{padding:"20px"}}>
            <h2>select your country </h2>
            <select value={country}onChange={handlechange}>
                <option value=" ">--select--</option>
                <option value="India">India</option>
                  <option value="Usa">USA</option>
                    <option value="Russia">Russia</option>
                      <option value="UK">UK</option>
            </select>
            {country&&<p>you selected:<b>{country}</b></p>}
        </div>
    );
}
export default Countryselect;