'use client'

import { signup } from '@/features/auth/actions'
import { useActionState } from "react";
import styles from "../form.module.css";
import BackLink from "@/components/BackLink/BackLink";

export default function Register() {
    const [state, action, pending] = useActionState(signup, undefined)
    return (
        <>
            <BackLink href="/auth" />
            <form action={action} className={styles.form}>
                <h1>Inscription</h1>
                <div>
                    <label htmlFor="username">Nom d&#39;utilisateur</label>
                    <input type="text" id="username" name="username" />
                    {state?.errors?.username && <p>{state.errors.username}</p>}
                </div>
                <div>
                    <label htmlFor="email">Adresse e-mail</label>
                    <input type="email" id="email" name="email" />
                    {state?.errors?.email && <p>{state.errors.email}</p>}
                </div>
                <div>
                    <label htmlFor="password">Mot de passe</label>
                    <input type="password" id="password" name="password" />
                    {state?.errors?.password && <p>{state.errors.password}</p>}
                </div>
                {state?.message && <p>{state.message}</p>}
                <button type="submit" disabled={pending}>S&#39;inscrire</button>
            </form>
        </>
    )
}
