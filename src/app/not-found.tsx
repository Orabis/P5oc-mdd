import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound(){
  return (
    <main className={styles.page}>
      <span>404</span>
      <h1>Page introuvable</h1>
      <p>La page que vous recherchez n&apos;existe pas ou a été déplacée.</p>
      <Link href="/">Retour à l&apos;accueil</Link>
    </main>
  );
};
