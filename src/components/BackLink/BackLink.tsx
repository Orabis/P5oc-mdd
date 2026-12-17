import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import styles from "./backlink.module.css";

export default function BackLink({ href }: { href: string }) {
    return (
        <Link href={href} aria-label="Retour" className={styles.link}>
            <ArrowLeft />
        </Link>
    )
}
