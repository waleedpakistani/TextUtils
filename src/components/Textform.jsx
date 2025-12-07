import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("Enter your text");

  const HandleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
  };

  const HandlelowClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
  };

  const HandleClear = () => {
    let newText = "";
    setText(newText);
  };

  const HandleonChange = (event) => {
    setText(event.target.value);
  };

  return (
    <>
      <div className="container">
        <div className="mb-3">
          <h2>{props.heading}</h2>

          <textarea
            className="form-control"
            value={text}
            onChange={HandleonChange}
            id="myBox"
            rows="8"
          ></textarea>
          <button className="btn btn-primary mt-3" onClick={HandleUpClick}>
            Convert to UpperCase
          </button>
          <button
            className="btn btn-primary mt-3 mx-2"
            onClick={HandlelowClick}
          >
            Convert to UpperCase
          </button>

          <button className="btn btn-primary mt-3 mx-2" onClick={HandleClear}>
            Clear Text
          </button>
        </div>
      </div>

      <div className="container">
        <h3>Summary Text</h3>
        <p>
          {text.split(" ").length} words and {text.length} characters
        </p>
        <h3>Priview</h3>
        <p>{text.length > 0 ? text : "Please something to write a text"}</p>
      </div>
    </>
  );
}
