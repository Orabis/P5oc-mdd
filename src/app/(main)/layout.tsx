import React from "react";
import Image from "next/image";
import styles from "./layout.module.css";

import logo from "../../../public/logo.png"

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header className={styles.header}>
        <Image src={ logo } loading="eager" width={ 80 } alt="" />
      </header>
      {children}
    </>
  );
}
