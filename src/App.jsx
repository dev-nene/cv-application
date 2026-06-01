import { useState } from "react";
import "./App.css";
import GeneralInfo from "./components/GeneralInfo";
import Preview from "./components/Preview";

function App() {
  const [generalInfo, setGeneralInfo] = useState({});

  return (
    <div className="app-main">
      <GeneralInfo generalInfo={generalInfo} setGeneralInfo={setGeneralInfo} />
      <Preview generalInfo={generalInfo} />
    </div>
  );
}

export default App;
