import { useState } from "react";

function Statefulstatic () {
    const [name] = useState ("Angel");
    return (
        <>
            Your Name is {name} <br/><br/>
        </>
    );
}

export default Statefulstatic;