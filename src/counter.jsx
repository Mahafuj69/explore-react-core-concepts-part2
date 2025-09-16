import { useState } from "react"

 export default function ciunter() {

const [count, setCount] = useState(0)

 const handleAdd = () => {
  const newcount = (count + 1);
    setCount(newcount);
 }

    const counterStyle = {
        border: '2px solid green',
        margin: '20px',}

    return (
        <div style={counterStyle}>
            <h3>counter: {count}</h3>
            <button onClick={handleAdd}>Add</button>
        </div>
    )
}