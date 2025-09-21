
import './App.css'
import Counter from './Counter';
import Batsman from './Batsman';
function App() {
  function handleClick() {
    alert('I am clicked')
  }
  // most imprtant case arrow function//
  const handleClick2 = () => {
    alert('I am clicked 2')
  }

  return (
    <>
      
      <h1>Vite + React</h1>
   <Batsman></Batsman>
        <Counter></Counter>

      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick2}>Click Me 2</button>
    </>
  )
}

export default App
