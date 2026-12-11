'use client'

import { signup } from '@/actions/auth'
import {useActionState} from "react";

export default function Login() {
    const [state, action, pending] = useActionState(signup, undefined)
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-background">
        <div className="text-center space-y-8">
            <div className="flex justify-center">
                <div className="bg-primary text-primary-foreground text-4xl font-bold px-8 py-4 rounded-2xl">
                    MDD
                </div>
            </div>

            <h1 className="text-3xl font-bold text-foreground">
                Monde de Dév
            </h1>

            <form action={ action }>
                <label htmlFor="name">username</label>
                <input type="text" id="username" name="username" placeholder="username" />
                {state?.errors?.username && <p>{state.errors.username}</p>}
                <label htmlFor="email">email</label>
                <input type="text" id="email" name="email" placeholder="email" />
                {state?.errors?.email && <p>{state.errors.email}</p>}
                <label htmlFor="password">password</label>
                <input id="password" type="password" name="password" placeholder="password" />
                {state?.errors?.password && <p>{state.errors.password}</p>}
                <button type="submit" disabled={pending}>Sign Up</button>
            </form>
        </div>
    </div>)
}