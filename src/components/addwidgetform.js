import React from "react";

function Widget({ widget, removeWidget }) {
  return (
    <div style={{ border: "1px solid gray", margin: "5px", padding: "5px" }}>
      <h4>{widget.name}</h4>
      <p>{widget.text}</p>
      <button onClick={() => removeWidget(widget.id)}>X</button>
    </div>
  );
}

export default Widget;
