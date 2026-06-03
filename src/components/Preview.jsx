import styles from "../styles/Preview.module.css";

export default function Preview({ generalInfo, educationList }) {
  return (
    <div className={styles.preview}>
      <h1>
        {generalInfo.name} {generalInfo.surname}
      </h1>
      {generalInfo.name && <hr />}
      <p>
        {generalInfo.email && "📧"} {generalInfo.email}
      </p>
      <p>
        {generalInfo.tel && "📞"} {generalInfo.tel}
      </p>
      <h2>{generalInfo.about && "About me"}</h2>
      <p>{generalInfo.about}</p>

      {educationList.map((education) => (
        <div key={education.id}>
          <h2>{education.school}</h2>
          <h2>{education.degree}</h2>
          {education.startDate && (
            <p>
              {education.startDate} to {education.endDate}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
