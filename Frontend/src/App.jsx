import ReactFlow from "reactflow";
import "reactflow/dist/style.css";

import InputNode from "./nodes/InputNode";
import TextNode from "./nodes/TextNode";
import ApiNode from "./nodes/ApiNode";
import MathNode from "./nodes/MathNode";
import FilterNode from "./nodes/FilterNode";
import LoggerNode from "./nodes/LoggerNode";

const nodeTypes = {
  inputNode: InputNode,
  textNode: TextNode,
  apiNode: ApiNode,
  mathNode: MathNode,
  filterNode: FilterNode,
  loggerNode: LoggerNode,
};

const nodes = [
  {
    id: "1",
    type: "inputNode",
    position: { x: 100, y: 100 },
    data: {},
  },
  {
    id: "2",
    type: "textNode",
    position: { x: 400, y: 100 },
    data: {},
  },
  {
    id: "3",
    type: "apiNode",
    position: { x: 700, y: 100 },
    data: {},
  },
];

const edges = [];

function App() {
  return (
    <div style={{ height: "100vh" }}>
      <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} />
    </div>
  );
}

export default App;