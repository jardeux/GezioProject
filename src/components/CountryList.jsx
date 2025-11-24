import CountryItem from "./CountryItem";
import styles from "./CountryList.module.css";
import Spinner from "./Spinner";
import Message from "./Message";
import { useCities, CitiesProvider } from "../contexts/CitiesContext";
function CountryList() {
  const { cities, loading } = useCities();
  if (loading) return <Spinner />;
  if (cities.length === 0)
    return (
      <Message message="Ülke bulunamadı haritadan tıklayıp ekleyebilirsin." />
    );
  const countries = cities.reduce((arr, city) => {
    if (!arr.map((el) => el.country).includes(city.country))
      return [...arr, { country: city.country, emoji: city.emoji }];
    else return arr;
  }, []); // ← burada boş dizi başlangıç değeri
  return (
    <ul className={styles.countryList}>
      {countries.map((country) => (
        <CountryItem key={country.id} country={country} />
      ))}
    </ul>
  );
}

export default CountryList;
