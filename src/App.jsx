
import './App.css'
import Counter from './Counter'
import Batsman from './Batsman'

function App() {

  function handleClick() {
    alert('Button clicked')
  }

 const handleClick3 = () => {
    alert('click me 3')
 }

const handleadd5 = (num) => {
  const newnum = num + 6;
  alert(newnum);
}

  return (
    <>
      <h1>Vite + React</h1>
      <button onClick={handleClick}>click me</button>
      <button onClick={function handleClick2 (){
        alert('click me 2')
      }}>click me 2</button>
      <button onClick={handleClick3}>click me 3</button>
      <button onClick={() => alert('click me 4')}>click me 4 </button>
      <button onClick={() => handleadd5(5)}>click me 5 </button>
      <Counter></Counter>
      <Batsman></Batsman>
    </>
  )
}

export default App
