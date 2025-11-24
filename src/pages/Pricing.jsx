// Uses the same styles as Product
import styles from "./Product.module.css";
import AppNav from "../components/PageNav";

export default function Product() {
  return (
    <main className={styles.product}>
      <AppNav />

      <section>
        <div>
          <h2>
            Basit fiyatlandırma.
            <br />
            Sadece aylık 9$.
          </h2>
          <p>
            Basit ve şeffaf bir plan. Gereksiz karmaşa yok; güvenilir hizmet ve
            hızlı destekle ihtiyaç duyduğunuz her şey dahil.
          </p>
        </div>
        <img src="img-2.jpg" alt="gökdelenlerle büyük bir şehrin genel görünümü" />
      </section>
    </main>
  );
}
