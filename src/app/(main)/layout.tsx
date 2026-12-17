import React from "react";
import NavbarLink from "@/components/NavbarLink/NavbarLink";
import Navbar from "@/components/Navbar/Navbar";
import styles from "../main.module.css";

export default function MainLayout({ children }: { children: React.ReactNode }){
  return (
    <>
      <Navbar>
        <NavbarLink />
      </Navbar>
      <main className={styles.main}>{children}</main>
    </>
  );
}
