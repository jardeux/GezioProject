import styles from "./Product.module.css";
import AppNav from "../components/PageNav";

export default function Product() {
  return (
    <main className={styles.product}>
      <AppNav />

      <section>
        <img
          src="img-1.jpg"
          alt="person with dog overlooking mountain with sunset"
        />
        <div>
          <h2>Gezio Hakkında.</h2>
          <p>
            Gezio, seyahatlerinizi kaydetmenize ve paylaşmanıza olanak tanır.
            Dünyayı keşfederken adımlarınızı takip edin ve anılarınızı
            ölümsüzleştirin.
          </p>
          <p>
            Gezio, kullanıcı dostu arayüzü ile seyahatlerinizi kolayca
            planlamanıza yardımcı olur. İster bir hafta sonu kaçamağı, ister
            uzun bir dünya turu olsun, Gezio ile her adımınızı kaydedin.
          </p>
        </div>
      </section>
    </main>
  );
}
