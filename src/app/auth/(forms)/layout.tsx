import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import styles from "./layout.module.css";

import logo from "../../../../public/logo.png";

export default function AuthFormsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header className={styles.header}>
        <Image src={logo} loading="eager" width={80} alt="MDD" />
      </header>
      <main className={styles.main}>
        <Link href="/auth" aria-label="Retour">
          <ArrowLeft />
        </Link>
        {children}
      </main>
    </>
  );
}
