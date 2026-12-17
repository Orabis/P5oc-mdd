'use server'

import {SignupFormSchema, AuthFormState, SignInFormSchema} from '@/features/auth/definitions'
import {z} from "zod";
import { db } from "@/lib/db"
import bcrypt from 'bcrypt';
import {createSession, deleteSession} from "@/features/auth/session";
import {redirect} from "next/navigation";
import { or } from "@prisma/orm-postgres/orm-client";

export async function signup(_state: AuthFormState, formData: FormData) {
    const validatedFields = SignupFormSchema.safeParse({
        username: formData.get('username'),
        email: formData.get('email'),
        password: formData.get('password'),
    })
    if (!validatedFields.success) {
        return {
            errors: z.flattenError(validatedFields.error).fieldErrors
        }
    }
    const { username, email, password } = validatedFields.data

    const existingUser = await db.orm.public.User.where((u) =>
        or(
            u.email.eq(email),
            u.username.eq(username)
        )
    ).first()
    if (existingUser) {
        return {
            message: "Email or username already taken"
        }
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await db.orm.public.User.create({
        username: username,
        email: email,
        password: hashedPassword,
    })
    if (!user) {
        return {
            message: "An error occurred",
        }
    }
    await createSession(user.id)
    redirect('/')

}
export async function login(_state: AuthFormState, formData: FormData) {
    const validatedFields = SignInFormSchema.safeParse({
        identifier: formData.get('identifier'),
        password: formData.get('password'),
    })
    if (!validatedFields.success) {
        return {
            errors: z.flattenError(validatedFields.error).fieldErrors
        }
    }
    const { identifier, password } = validatedFields.data

    const user =  await db.orm.public.User.where((u) =>
        or(
            u.username.eq(identifier),
            u.email.eq(identifier)
        )
    ).first()
    if (!user || (!await bcrypt.compare(password, user.password))) {
        return {
            message: "Wrong login or incorrect password"
        }
    }
    await createSession(user.id)
    redirect("/")

}

export async function logout(){
    await deleteSession()
    redirect('/auth')
}
