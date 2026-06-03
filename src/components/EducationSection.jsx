import Education from "./Education";

export default function EducationSection({ educationList, setEducationList }) {
  function handleClick() {
    setEducationList([
      ...educationList,
      {
        id: crypto.randomUUID(),
        school: "",
        degree: "",
        startDate: "",
        endDate: "",
      },
    ]);
  }
  return (
    <>
      {educationList.map((education) => (
        <Education
          key={education.id}
          education={education}
          educationList={educationList}
          setEducationList={setEducationList}
        />
      ))}
      <button type="button" onClick={handleClick}>Add Education</button>
    </>
  );
}
