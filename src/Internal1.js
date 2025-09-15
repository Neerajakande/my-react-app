import Inline1 from "./Inline1";

function Internal1()
{
    const mystyle={color:"purple",
             border:"3px solid black",
             padding:"3px"
    }
    return(
        <>
        <h1 style={mystyle}>It is a internal css</h1>
        <p style={mystyle}>we uses internal css</p>
        <Inline1></Inline1>
        </>
    );
}
export default Internal1;