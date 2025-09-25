import React, {useContext} from "react";
import { ThemeContext } from "../context/ThemeContext";

const ThemeToggle = ()=>{
    const {darkMode, setDarkMode} = useContext(ThemeContext)

    return (
        <div className="card">
            <button onClick={()=> setDarkMode(!darkMode)}>
                {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode" }
            </button>
        </div>
    )
}

export default ThemeToggle;