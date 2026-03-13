import React from "react";
import BaseNode from "../components/BaseNode";

export default function MathNode() {
  return (
    <BaseNode
      title="Math"
      inputs={["a","b"]}
      outputs={["result"]}
    >
      <div>Math Operation</div>
    </BaseNode>
  );
}