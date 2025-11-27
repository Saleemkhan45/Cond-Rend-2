import React, { useState } from 'react'

const HideShoeToggle = () => {
    const [Dark, setDark] = useState(false);

    const theme = {
        backgroundColor : Dark ? "#222" : "#FFF",
        height: "100vht",
        textAlign: "center",
        paddingTop: "50px",
        text: "white"
    }

  return (
    <div style={theme}>
        <h1>{Dark ? "Dark Moode" : "Light Mode"}</h1>

        <button onClick={() => setDark(!Dark)}>{Dark ? "ligth Mode" : "Dark Mode"}</button>
    </div>
  )
}

export default HideShoeToggle