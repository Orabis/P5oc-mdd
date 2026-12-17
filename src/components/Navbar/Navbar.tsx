'use client'

import React from "react";
import styles from "./navbar.module.css";
import Image from "next/image";
import logo from "../../../public/logo.png";

export default function Navbar({ children } : { children?: React.ReactNode }) {
    return (
        <header className={styles.header}>
            <Image src={logo} loading="eager" width={120} alt="MDD" />
            {children}
        </header>
    )
}