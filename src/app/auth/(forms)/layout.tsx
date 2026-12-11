import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import styles from "./layout.module.css";
import Navbar from "@/components/NavBar/Navbar";

export default function AuthFormsLayout({ children }: { children: React.ReactNode }){
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <Link href="/auth" aria-label="Retour">
          <ArrowLeft />
        </Link>
        {children}
      </main>
    </>
  );
}
