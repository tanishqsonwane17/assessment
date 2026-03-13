import React from "react";
import { Handle, Position } from "reactflow";

const BaseNode = ({ title, inputs = [], outputs = [], children }) => {
  return (
    <div
      style={{
        border: "1px solid #444",
        borderRadius: "10px",
        padding: "10px",
        background: "#fff",
        minWidth: "150px",
        position: "relative",
      }}
    >
      <div style={{ fontWeight: "bold", marginBottom: "8px" }}>
        {title}
      </div>

      {inputs.map((input, index) => (
        <Handle
          key={index}
          type="target"
          position={Position.Left}
          id={input}
        />
      ))}

      {outputs.map((output, index) => (
        <Handle
          key={index}
          type="source"
          position={Position.Right}
          id={output}
        />
      ))}

      {children}
    </div>
  );
};

export default BaseNode;