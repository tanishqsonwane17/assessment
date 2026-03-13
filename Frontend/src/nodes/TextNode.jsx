import React, { useState, useEffect } from "react";
import BaseNode from "../components/BaseNode";

export default function TextNode() {

  const [text, setText] = useState("");
  const [variables, setVariables] = useState([]);

  const extractVariables = (value) => {
    const regex = /{{(.*?)}}/g;
    const matches = [...value.matchAll(regex)];
    const vars = matches.map(m => m[1].trim());
    setVariables(vars);
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);
    extractVariables(value);
  };

  return (
    <BaseNode
      title="Text"
      inputs={variables}
      outputs={["output"]}
    >
      <textarea
        value={text}
        onChange={handleChange}
        style={{
          width: "100%",
          minHeight: "60px",
          resize: "both"
        }}
      />
    </BaseNode>
  );
}