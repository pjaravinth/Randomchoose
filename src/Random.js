import React, { useState } from "react";

function Random() {
  const [randomNumber, setRandomNumber] = useState(null);

  const generateNumber = () => {
    const number = Math.floor(Math.random() * 100) + 1;
    setRandomNumber(number);
  };

  return (
    <div style={styles.container}>
      <img style={styles.album} src="https://picsum.photos/id/175/367/267" alt="Random verify" />
      <h2>🎲 Random Number Generator</h2>

      {randomNumber === null ? (
        <p style={styles.message}>No number generated yet</p>
      ) : (
        <h3 style={styles.number}>{randomNumber}</h3>
      )}

        Generate Random Number
        <br />
      <button style={styles.button} onClick={generateNumber}>Click🎲
      </button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial",
    border: "solid black 0px",
    padding: "10px,10px",
    borderRadius: "30px",
    boxShadow: "rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px"

  },
  message: {
    fontSize: "18px",
    color: "red",
    // fontSize: "30px",
  },
  number: {
    fontSize: "40px",
    color: "blue",
    margin: "20px 0",
  },

  album:{
    width:"35%"
  },



  button: {
    marginTop: "20px",
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    font:"bolder",
    // fontSize:"large",
  },
};

export default Random;