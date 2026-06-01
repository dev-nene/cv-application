import styles from "../styles/GeneralInfo.module.css";

export default function GeneralInfo({ generalInfo, setGeneralInfo }) {
  function handleChange(e) {
    const { name, value } = e.target;
    setGeneralInfo({
      ...generalInfo,
      [name]: value,
    });
  }
  return (
    <form className={styles.form}>
      <h1>General Info</h1>
      <div>
        <label htmlFor="name">Name:</label>
        <input
          value={generalInfo.name}
          type="text"
          name="name"
          id="name"
          onChange={handleChange}
          maxLength={20}
        />
      </div>

      <div>
        <label htmlFor="surname">Surname:</label>
        <input
          value={generalInfo.surname}
          type="text"
          name="surname"
          id="surname"
          onChange={handleChange}
          maxLength={20}
        />
      </div>

      <div>
        <label htmlFor="email">Email:</label>
        <input
          value={generalInfo.email}
          type="email"
          name="email"
          id="email"
          onChange={handleChange}
          maxLength={20}
        />
      </div>

      <div>
        <label htmlFor="tel">Telephone:</label>
        <input
          value={generalInfo.tel}
          type="tel"
          name="tel"
          id="tel"
          onChange={handleChange}
          maxLength={12}
        />
      </div>

      <div>
        <label htmlFor="about">About:</label>
        <textarea
          value={generalInfo.about}
          name="about"
          id="about"
          onChange={handleChange}
          maxLength={300}
        />
      </div>
    </form>
  );
}
