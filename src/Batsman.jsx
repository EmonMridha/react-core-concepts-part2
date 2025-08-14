import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns] =useState(0);

    const [sixes,setSixes]=useState(0);

    const handleSingle =()=>{
        const updatedRuns = runs + 1;
        setRuns(updatedRuns);
    }
    const handleSix =()=>{
        const updatedRuns= runs + 6;
        const updatedSix = sixes + 1;
        setSixes(updatedSix)
        setRuns(updatedRuns)
    }
    const handleFour=()=>{
        const updatedRuns = runs + 4;
        setRuns(updatedRuns);
    }
    const handleThree=()=>{
        const updateRuns = runs + 3;
        setRuns(updateRuns);
    
    }
    const handlePair=()=>{
        const updatedRuns = runs +2;
        setRuns(updatedRuns)
    }
    return(
        <div>
            <h3>Player: Banga Batsman</h3>
            <h1>Score: {runs}</h1>
            <button onClick={handleSingle}>Singles</button>
            {
                runs>=50 && <h2>Congrats! Half Century</h2>
            }
            <button onClick={handlePair}>Pair</button>
            <button onClick={handleThree}>Triple</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
            <h2>Sixes: {sixes}</h2>
        </div>   
    )
}