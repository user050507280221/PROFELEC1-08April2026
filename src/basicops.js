import { useState } from "react";

function Basicops() {
    const [num1, setNum1] = useState();
    const [num2, setNum2] = useState();
    const [answer, setAnswer] = useState();

    return(
        <>
            Enter First Number: <input type="text" value ={num1} onChange = {(e) => setNum1 (e.target.value)}/><br/>
            Enter Second Number: <input type="text" value ={num2} onChange = {(e) => setNum2 (e.target.value)}/><br/>

            <button onClick = {() => {setAnswer(Number (num1)+ Number (num2))}}>Operate</button>

            <p>The Answer is {answer} </p>
        </>
    )
}

export default Basicops;