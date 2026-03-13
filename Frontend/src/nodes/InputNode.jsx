import React from "react";
import BaseNode from "../components/BaseNode";

const InputNode = () => {
  return (
    <BaseNode
      title="Input"
      outputs={["output"]}
    >
      <div>Input Node</div>
    </BaseNode>
  );
};

export default InputNode;