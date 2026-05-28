import { useRef } from "react";
import Board from "./components/Board";
import Toolbar from "./components/Toolbar";

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  return (
      <div className="app">
        <div className="controls">
          <Toolbar canvasRef={canvasRef} />
        </div>

        <div className="board-wrapper">
          <Board canvasRef={canvasRef} />
        </div>
      </div>
  );
}
