import Header from './components/Header.jsx'
import UserInput from './components/UserInput.jsx'
import Results from './components/Results.jsx'
import {useState} from 'react'


function App() {
const [inputData, setInputData] = useState({
        initialInvestment:12000,
        annualInvestment:1000,
        expectedReturn:100,
        duration:1
    })


    function handleClick(inputIdentifier, newValue)
    {
        setInputData(prevInputData => ({
            ...prevInputData,
            [inputIdentifier]:+newValue
        }))
    }

    const isValidInput = inputData.duration >= 1
  return (
    <div>
      <Header />
      <UserInput inputData={inputData} onClick={handleClick}/>
      {!isValidInput && <p className="center">Please type correct input</p>}
      {isValidInput &&<Results inputData={inputData}/>}
    </div>
  )
}

export default App
