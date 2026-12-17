'use client'

import {logout} from "@/features/auth/actions";
import Link from "next/link";
import React from "react";
import {usePathname} from "next/navigation";
import styles from "./navbarlink.module.css";
import {CircleUserRound} from "lucide-react";

export default function NavbarLink() {
    const pathname = usePathname();

    return (
        <div className={styles.div}>
            <button type="button" onClick={logout}>Se déconnecter</button>
            <Link href="/posts" className={pathname == "/posts" ? styles.selected : ""}>Articles</Link>
            <Link href="/topics" className={pathname == "/topics" ? styles.selected : ""}>Thèmes</Link>
            <Link href="/profile"><CircleUserRound className={pathname == "/profile" ? styles.selected : ""}/></Link>
        </div>
    )
}