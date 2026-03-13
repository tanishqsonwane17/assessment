import React from "react";
import BaseNode from "../components/BaseNode";

export default function LoggerNode() {
  return (
    <BaseNode
      title="Logger"
      inputs={["log"]}
    >
      <div>Logs Data</div>
    </BaseNode>
  );
}