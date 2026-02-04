import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Count from './components-Hook/Count.jsx'
import BookList from './components-API/BookList_Fetch.jsx'
import AxiosBookList from './components-API/BookList_Axios.jsx'
import SimpleEffect from './components-Hook/SimpleEffect.jsx'
import SimpleCallback from './components-Hook/SimpleCallback.jsx'
import SimpleReducer from './components-Hook/SimpleReducer.jsx'
import SimpleRef from './components-Hook/SimpleRef.jsx'
import SimpleMemo from './components-Hook/SimpleMemo.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Count></Count>

    {/* <BookList></BookList> */}
    <AxiosBookList></AxiosBookList>
    <SimpleEffect></SimpleEffect>
    <SimpleCallback></SimpleCallback>
    <SimpleReducer></SimpleReducer>
    <SimpleRef></SimpleRef>
    <SimpleMemo></SimpleMemo>
      </>
  )
}

export default App
