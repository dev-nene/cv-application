import { useState } from "react";
import "./App.css";
import GeneralInfo from "./components/GeneralInfo";
import Preview from "./components/Preview";
import EducationSection from "./components/EducationSection";

function App() {
  const [generalInfo, setGeneralInfo] = useState({});
  const [educationList, setEducationList] = useState([
    {
      id: crypto.randomUUID(),
      school: "",
      degree: "",
      startDate: "",
      endDate: "",
    },
  ]);

  return (
    <div className="app-main">
      <div className="inputs">
        <GeneralInfo
          generalInfo={generalInfo}
          setGeneralInfo={setGeneralInfo}
        />
        <EducationSection
          educationList={educationList}
          setEducationList={setEducationList}
        />
      </div>
      <div className="preview">
        <Preview generalInfo={generalInfo} educationList={educationList} />
      </div>
    </div>
  );
}

export default App;
