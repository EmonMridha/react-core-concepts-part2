import { useState } from "react"

export const FunName=()=>{
    const [bowl, setBowls] = useState(0);
    const handleBowl = () =>{
        const updateBalls = bowl + 1;
        setBowls(updateBalls);
    }

    return(
        <div>
            <h3>Balls: {bowl}</h3>
            <button onClick={handleBowl}>Add Ball</button>
        </div>
    )
} 