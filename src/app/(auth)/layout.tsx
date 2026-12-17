import React from "react";
import Navbar from "@/components/Navbar/Navbar";
import styles from "../main.module.css";

export default function AuthLayout({ children }: { children: React.ReactNode }){
  return (
    <>
      <Navbar />
      <main className={styles.main}>{children}</main>
    </>
  );
}
