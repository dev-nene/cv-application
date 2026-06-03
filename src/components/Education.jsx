import styles from "../styles/Education.module.css";
export default function Education({
  education,
  educationList,
  setEducationList,
}) {
  function handleChange(e) {
    const { name, value } = e.target;

    setEducationList(
      educationList.map((item) =>
        item.id === education.id ? { ...item, [name]: value } : { ...item },
      ),
    );
  }

  function handleDelete() {
    setEducationList(educationList.filter((item) => item.id !== education.id));
  }

  return (
    <form className={styles.form}>
      <h1>Education</h1>
      <div>
        <label htmlFor="school">School:</label>
        <input
          value={education.school}
          type="text"
          name="school"
          id="school"
          onChange={handleChange}
          maxLength={20}
        />
      </div>

      <div>
        <label htmlFor="degree">Degree:</label>
        <input
          value={education.degree}
          type="text"
          name="degree"
          id="degree"
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="startDate">Start Date:</label>
        <input
          value={education.startDate}
          type="date"
          name="startDate"
          id="startDate"
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="endDate">End Date:</label>
        <input
          value={education.endDate}
          type="date"
          name="endDate"
          id="endDate"
          onChange={handleChange}
        />
      </div>
      <button type="button" onClick={handleDelete}>
        Delete
      </button>
    </form>
  );
}
