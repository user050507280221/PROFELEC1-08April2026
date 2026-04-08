import { useState } from "react";

function Statefuldynamic() {
    const [name, setName] = useState();
    const [age, setAge] = useState();
    const [nameInput, nameEnter] = useState();
    const [ageInput, ageEnter] = useState();
    return (
        <>
            <input type="text" value={name} onChange={(e) => nameEnter (e.target.value)}/><br></br>
            <input type="text" value={age} onChange={(e) => ageEnter (e.target.value)}/><br></br>
            <button onClick={() => {setName(nameInput); setAge (ageInput)}}>Enter</button> {/* You can delete this */}

            <p>Your Name: {name}</p>
            <p>Your Age: {age}</p>
        </>
    );
}

export default Statefuldynamic;