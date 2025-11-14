
import { useState } from "react"
import  "./Theme.css"

function Dark() {
  const [isDark, setIsDark] = useState(false)
  function toggleTheme(){
    setIsDark(prev => !prev)
  }

  return (
    <>
    <div className={isDark ? "dark" : "light"}>
         <button onClick={toggleTheme}> Change Theme to {isDark ? "Light" : "Dark"}</button>
    </div>

      
    </>
  )
}
export default Dark