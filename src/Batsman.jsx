import { useState } from "react"

export default function Batsman() {
    const [runs, setRuns] = useState(0)

   const [sixes, setSixes] = useState(0)

   const handleSingles = () => {
    const updatedRuns = runs + 1;
    setRuns(updatedRuns);
   }
   const handleFour = () => {
    const updatedRuns = runs + 4;
    setRuns(updatedRuns);
   }
   const handleSix = () => {
    const updatedSixes = sixes + 1;
    setSixes(updatedSixes);
    const updatedRuns = runs + 6;
    setRuns(updatedRuns);
   }

    return(
        <div>
            <h3> Player: Bangladeshi Batsman  </h3>
            <h5>sixes: {sixes}</h5>
            {
                runs >= 50 && <h4> Congratulations Half Century </h4>
            }
            <h1>Score: {runs}</h1>
            <button onClick={handleSingles}>Singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}