'use client'

import Image from "next/image";
import logo from "../../../../public/logo.png"
import Link from "next/link";
import styles from "./page.module.css"
export default function Login() {
    return (
        <div className={styles.authentication}>
            <hgroup>
                <h1><Image src={ logo } loading="eager" width={240} alt="" /></h1>
                <p>Monde des devs</p>
            </hgroup>
            <div>
                <Link href="/auth/register">S&#39;inscrire</Link>
                <Link href="/auth/login">Se connecter</Link>
            </div>
        </div>

    )
}