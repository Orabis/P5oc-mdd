'use client'

import { signup } from '@/actions/auth'
import {useActionState} from "react";

export default function Register() {
    const [state, action, pending] = useActionState(sign, undefined)
    return (
        <>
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
        </>
    )
}