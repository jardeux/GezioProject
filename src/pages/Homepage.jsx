import { Link, useNavigate } from "react-router-dom";
import styles from "./Homepage.module.css";
import AppNav from "../components/PageNav";
import Button from "../components/Button";
import { useFakeAuth } from "../contexts/useFakeAuthContext";

export default function Homepage() {
  const { isAuthenticated } = useFakeAuth();
  const navigate = useNavigate();
  function handleClick() {
    if (isAuthenticated) {
      navigate("/app");
    } else {
      navigate("/login");
    }
  }
  return (
    <main className={styles.homepage}>
      <AppNav />
      <section>
        <h1>
          Dünyayı geziyorsun.
          <br />
          Gezio maceralarını kaydeder.
        </h1>
        <h2>
          Aklına gelen her şehre attığın adımları takip eden bir dünya haritası.
          Harika deneyimlerini asla unutma ve gezilerini arkadaşlarına göster.
        </h2>
        <Button onClick={handleClick} type="primary">
          Hemen Gör
        </Button>
      </section>
    </main>
  );
}
