import styles from "./Login.module.css";
import { useEffect, useState } from "react";
import AppNav from "../components/PageNav";
import { useFakeAuth } from "../contexts/useFakeAuthContext";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function Login() {
  // PRE-FILL FOR DEV PURPOSES
  const [email, setEmail] = useState("umut@example.com");
  const [password, setPassword] = useState("qwerty");
  const { login } = useFakeAuth();

  function handleSubmit(e) {
    e.preventDefault();
    if (email && password) {
      login(email, password);
    } else {
      alert("Lütfen email ve şifre giriniz.");
    }
  }

  return (
    <main className={styles.login}>
      <AppNav />
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.row}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
        </div>

        <div className={styles.row}>
          <label htmlFor="password">Şifre</label>
          <input
            type="password"
            id="password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
        </div>

        <div>
          <Button type="primary">Giriş Yap</Button>
        </div>
      </form>
    </main>
  );
}
