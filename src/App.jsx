import { useState } from "react";
import among from "./assets/among.png";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen">
        <img src={among} alt="React Logo" className="h-40" />
        <h1 className="text-8xl font-bold text-white text-center">
          Welcome to the Crewmate Creator!
        </h1>

        <h4 className="text-xl text-center">
          Here is where you can create your very own set of crewmates before
          sending them all into space!
        </h4>
      </div>
    </>
  );
}

export default App;
