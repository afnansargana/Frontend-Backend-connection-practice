import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] =useState(0)

  return (
    <div style={{ textAlign: 'center', padding: '20rem 0' }}>
      <h1>Wellcome Afnan</h1>
      <button
      onClick={() => setIsLoggedIn(!isLoggedIn)}>Toggle  Login</button>

    <div>
      <h2>&& operator</h2>
      {!!isLoggedIn && <p>Wellcome to Afnan</p>}
      //yha hm sirf true chk kr rhai hn y opr ! is lia lgare=a h k y is s staet shi d g wrn astate m agr 0 d g to y first rerendering m 0 d g phr shi ho ga


    </div>

    <div>
      <h3>Ternary operator</h3>
      {isLoggedIn ? <p>Wellcome Afnan Bhai</p>:
      "Please login"}
    </div>

    </div>

    
  );
}

export default App
