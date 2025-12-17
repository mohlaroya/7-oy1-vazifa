import { useContext, useState } from "react";
import Navbar from "./components/layouts/Navbar";
import { contextProvider } from "./context/MainContext";

function App() {
  const { state, dispatch } = useContext(contextProvider);
  const [userInput, setUserInput] = useState("");
  const [uiMessage, setUiMessage] = useState("");
  const [visible, setVisible] = useState(false);

  const handleInput = () => {
    if (!userInput) {
      return;
    }
    setUiMessage(userInput);
    setVisible(true);

    setTimeout(() => {
      setVisible(false);
    }, 3000);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        minHeight: "100vh",
        padding: "40px 20px",
        gap: "30px",
        backgroundColor: state.theme === "dark" ? "#1a1a1a" : "#f5f5f5",
        color: state.theme === "dark" ? "#fff" : "#000",
        transition: "all 0.3s ease",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        position: "relative"
      }}
    >
      <Navbar />

      <h1 style={{ fontSize: "3rem", textAlign: "center", marginTop: "20px" }}>
        Ahmadjonova Mohlaroy
      </h1>

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center"
        }}
      >
        <button
          onClick={() => dispatch({ type: "CHANGE_THEME" })}
          style={{
            padding: "12px 25px",
            fontSize: "16px",
            cursor: "pointer",
            borderRadius: "8px",
            border: "none",
            backgroundColor: state.theme === "dark" ? "#fff" : "#333",
            color: state.theme === "dark" ? "#333" : "#fff",
            fontWeight: "600",
            boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
            transition: "all 0.2s ease",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}
        >
          <span style={{ display: "inline-block", width: "16px", height: "16px" }}>
            <svg viewBox="0 0 24 24" fill={state.theme === "dark" ? "#333" : "#fff"}>
              <path d="M12 2a9.931 9.931 0 0 0-7.07 2.93A10 10 0 1 0 12 2zm0 18a8 8 0 0 1 0-16 8 8 0 0 1 0 16z"/>
            </svg>
          </span>
          {state.theme === "dark" ? "Switch to Light" : "Switch to Dark"}
        </button>

        <button
          onClick={handleInput}
          style={{
            padding: "12px 25px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#b91c1c",
            color: "#fff",
            boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
            transition: "all 0.2s ease",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}
        >
          <span style={{ display: "inline-block", width: "16px", height: "16px" }}>
            <svg viewBox="0 0 24 24" fill="#fff">
              <path d="M2 3h20v18H2V3zm2 2v14h16V5H4zm2 2h12v2H6V7zm0 4h12v2H6v-2zm0 4h8v2H6v-2z"/>
            </svg>
          </span>
          Show Input
        </button>
      </div>

      <input
        type="text"
        placeholder="Bu yerga malumot kiriting"
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        style={{
          padding: "10px",
          fontSize: "16px",
          borderRadius: "5px",
          border: "1px solid #ccc",
          width: "250px",
          textAlign: "center"
        }}
      />

      {visible && (
        <p
          style={{
            fontSize: "1.3rem",
            textAlign: "center",
            position: "fixed",
            bottom: "30px",
            backgroundColor: state.theme === "dark" ? "#333" : "#fff",
            color: state.theme === "dark" ? "#fff" : "#000",
            padding: "10px 20px",
            borderRadius: "8px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
            transition: "all 0.3s ease",
            zIndex: 1000
          }}
        >
          {uiMessage}
        </p>
      )}
    </div>
  );
}

export default App;
