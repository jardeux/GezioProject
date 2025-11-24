import { Link } from "react-router-dom";
import styles from "./CityItem.module.css";
import { useCities } from "../contexts/CitiesContext";
import BackButton from "./BackButton";

const formatDate = (dateStr) => {
  return new Intl.DateTimeFormat("tr", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateStr));
};

function CityItem({ city }) {
  const { currentCity, handleDelete } = useCities();
  return (
    <li>
      <Link
        to={`${city.id}?lat=${city.position.lat}&lng=${city.position.lng}`}
        className={`${styles.cityItem} ${
          city.id === currentCity?.id ? styles["cityItem--active"] : ""
        }`}
      >
        <span className={styles.emoji}>{city.emoji}</span>
        <h3 className={styles.name}>{city.cityName}</h3>
        <time className={styles.date}>{formatDate(city.date)}</time>
        <button
          className={styles.deleteBtn}
          onClick={(e) => {
    e.preventDefault(); // Link'e gitmeyi engeller
    e.stopPropagation(); // Event bubbling'i durdurur
    handleDelete(city.id);
  }}
        >
          &times;
        </button>
      </Link>
    </li>
  );
}

export default CityItem;
