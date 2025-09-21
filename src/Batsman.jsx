import { useState } from "react";
export default function Batsman(){
 
  const [runs, setRuns] = useState(0);
   const [sixes, setSixes] = useState(0);
  const handleSingle = () => {
    const newRuns = runs + 1;
    setRuns(newRuns);
  }
   const handleSix = () => {
    const newRuns = runs + 6;
    const newSixes = sixes + 1;
    setSixes(newSixes);
    setRuns(newRuns);
   }
  
  return(
    <div>
      <h3>Player: Bangladeshi Batsman</h3>
      <p><small>Six: </small></p>
       {
        runs > 50 && <p>You score: 50</p>
       }
      
       <h1>Score: {runs} </h1>
       <button onClick={handleSingle}>Single</button>
       <button>Four</button>
       <button onClick={handleSix}>Six</button>
    
    </div>
  )
}