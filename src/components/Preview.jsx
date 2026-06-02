import styles from "../styles/Preview.module.css";

export default function Preview({ generalInfo }) {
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
    </div>
  );
}
