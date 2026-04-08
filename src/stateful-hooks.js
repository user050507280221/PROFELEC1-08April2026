import { useState } from "react";

function Statefulhooks () {
     const [lname, setLName] = useState();
     const [fname, setFName] = useState();
     const [mname, setMName] = useState();
     const [age, setAge] = useState();
     const [nameInput, setName] = useState();
     const [ageInput, ageEnter] = useState();

     function nameDisplay () {
        setName (lname + ', ' + fname + ' ' + mname);
     }
     return (
        <>
        Enter Last Name: <input type="text" value ={lname} onChange = {(e) => setLName (e.target.value)}/><br/>
        Enter First Name: <input type="text" value ={fname} onChange = {(e) => setFName (e.target.value)}/><br/>
        Enter Middle Name: <input type="text" value ={mname} onChange = {(e) => setMName (e.target.value)}/><br/>
        Enter Age: <input type="text" value ={age} onChange = {(e) => ageEnter (e.target.value)}/><br/>

        <button onClick = {() => {nameDisplay(); setAge (ageInput)}}>Enter</button>

        <p>Your Name: {nameInput}</p>
        <p>Your Age: {age}</p>
        </>
     );
}
export default Statefulhooks;