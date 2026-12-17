'use client'

import { login } from '@/features/auth/actions'
import { useActionState } from "react";
import styles from "../form.module.css";
import BackLink from "@/components/BackLink/BackLink";

export default function Login() {
    const [state, action, pending] = useActionState(login, undefined)
    return (
        <>
            <BackLink href="/auth" />
            <form action={action} className={styles.form}>
                <h1>Se connecter</h1>
                <div>
                    <label htmlFor="identifier">E-mail ou nom d&#39;utilisateur</label>
                    <input type="text" id="identifier" name="identifier" />
                    {state?.errors?.identifier && <p>{state.errors.identifier}</p>}
                </div>
                <div>
                    <label htmlFor="password">Mot de passe</label>
                    <input type="password" id="password" name="password" />
                    {state?.errors?.password && <p>{state.errors.password}</p>}
                </div>
                {state?.message && <p>{state.message}</p>}
                <button type="submit" disabled={pending}>Se connecter</button>
            </form>
        </>
    )
}
