import React from "react";
import BaseNode from "../components/BaseNode";

export default function FilterNode() {
  return (
    <BaseNode
      title="Filter"
      inputs={["data"]}
      outputs={["filtered"]}
    >
      <div>Filter Data</div>
    </BaseNode>
  );
}