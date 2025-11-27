import React from 'react'
import ShowHidePassword from './CodiRendering/ShowHidePassword.jsx'
import HideShoeToggle from './CodiRendering/HideShoeToggle.jsx'
import InputEmptyError from './CodiRendering/InputEmptyError.jsx'

const App = () => {
  return (
    <div>
     <ShowHidePassword />
     <HideShoeToggle />
     <InputEmptyError />
    </div>
  )
}

export default App