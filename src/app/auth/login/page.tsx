'use client'

import {login} from '@/actions/auth'
import {useActionState} from "react";

export default function Login() {
    const [state, action, pending] = useActionState(login, undefined)
    return (
        <>
            <form action={ action }>
                <label htmlFor="identifier">identifier</label>
                <input type="text" id="identifier" name="identifier" placeholder="identifier" />
                {state?.errors?.identifier && <p>{state.errors.identifier}</p>}
                <label htmlFor="password">password</label>
                <input id="password" type="password" name="password" placeholder="password" />
                {state?.errors?.password && <p>{state.errors.password}</p>}
                <button type="submit" disabled={pending}>Sign Up</button>
            </form>
        </>
    )
}