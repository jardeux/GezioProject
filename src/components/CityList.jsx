import CityItem from "./CityItem";
import styles from "./CityList.module.css";
import Spinner from "./Spinner";
import Message from "./Message";
import { useCities, CitiesProvider } from "../contexts/CitiesContext";
function CityList() {
  const { cities, loading } = useCities();
  if (loading) return <Spinner />;
  if (cities.length === 0)
    return (
      <Message message="Şehir bulunamadı haritadan tıklayıp ekleyebilirsin." />
    );
  return (
    <ul className={styles.cityList}>
      {cities.map((city) => (
        <CityItem key={city.id} city={city} />
      ))}
    </ul>
  );
}

export default CityList;
