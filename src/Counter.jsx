import { useState } from "react"

export default function FunName(){
    const [veri1,veri2]=useState(0);
    const funName2 =()=>{
        const veri3 = veri1 +1;
        veri2(veri3);
    }
    return(
        <div>
            <h3>Count: {veri1}</h3>
            <button onClick={funName2}>Click to add</button>
        </div>
    )
}