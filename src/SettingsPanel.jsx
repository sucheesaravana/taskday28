// SettingsPanel.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

function SettingsPanel() {
   const navigate = useNavigate();

   const saveAndRedirect = () => {
    console.log("Settings saved!");
    navigate("/Dashboard");
    navigate("/suchee/:202126");
    // navigate("/");
  };

  return (
    <div style={{width:"100%",
        height:"100%",
        backgroundColor:"palevioletred",
        textAlign:"center"
    }}>
      <h2>Settings Panel</h2>
      <button style={{backgroundColor:"orangered"}} onClick={saveAndRedirect}>
        Save and Go to Dashboard
      </button>
    </div>
  );
}

export default SettingsPanel;