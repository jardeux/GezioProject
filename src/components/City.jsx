import styles from "./City.module.css";
import { useParams } from "react-router-dom";
import { useCities } from "../contexts/CitiesContext";
import { useEffect } from "react";
import Spinner from "./Spinner";
import BackButton from "./BackButton";
const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  }).format(new Date(date));

function City() {
  const { id, lat, lng } = useParams();
  const { currentCity, GetCity, loading } = useCities();

  useEffect(
    function () {
      GetCity(id);
    },
    [id]
  );

  // TEMP DATA

  if (loading) return <Spinner />;
  if (!currentCity) return <div>Şehir bulunamadı</div>;
  const { cityName, emoji, date, notes } = currentCity;

  return (
    <div className={styles.city}>
      <div className={styles.row}>
        <h6>Şehir adı</h6>
        <h3>
          <span>{emoji}</span> {cityName}
        </h3>
      </div>

      <div className={styles.row}>
        <h6>Sen {cityName} şehrine gittin</h6>
        <p>{formatDate(date || null)}</p>
      </div>

      {notes && (
        <div className={styles.row}>
          <h6>Notların</h6>
          <p>{notes}</p>
        </div>
      )}

      <div className={styles.row}>
        <h6>Daha fazla bilgi edin</h6>
        <a
          href={`https://en.wikipedia.org/wiki/${cityName}`}
          target="_blank"
          rel="noreferrer"
        >
          {cityName} şehrini Wikipedia'da incele &rarr;
        </a>
      </div>

      <div>
        <BackButton />
      </div>
    </div>
  );
}

export default City;
