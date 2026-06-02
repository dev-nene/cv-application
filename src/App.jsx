import { useState } from "react";
import "./App.css";
import GeneralInfo from "./components/GeneralInfo";
import Preview from "./components/Preview";
import Education from "./components/Education";

function App() {
  const [generalInfo, setGeneralInfo] = useState({});
  const [education, setEducation] = useState({});

  return (
    <div className="app-main">
      <div className="inputs">
        <GeneralInfo
          generalInfo={generalInfo}
          setGeneralInfo={setGeneralInfo}
        />
        <Education education={education} setEducation={setEducation} />
      </div>
      <div className="preview">
        <Preview generalInfo={generalInfo} education={education}/>
      </div>
    </div>
  );
}

export default App;
