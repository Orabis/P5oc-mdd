import {z} from "zod";

export const SignupFormSchema = z.object({
    username: z
        .string()
        .min(2, { error: 'Name must be at least 2 characters long.' })
        .trim(),
    email: z.email({ error: 'Please enter a valid email.' }).trim(),
    password: z
        .string()
        .min(8, { error: 'Be at least 8 characters long' })
        .regex(/[a-zA-Z]/, { error: 'Contain at least one letter.' })
        .regex(/[0-9]/, { error: 'Contain at least one number.' })
        .regex(/[^a-zA-Z0-9]/, {
            error: 'Contain at least one special character.',
        })
        .trim(),
})

export const SignInFormSchema = z.object({
    identifier: z.string().trim().min(1, { error: 'Email or username required' }),
    password: z.string().trim().min(1, { error: 'Password required' }),
})

export type AuthFormState =
    | {
    errors?: {
        username?: string[]
        email?: string[]
        identifier?: string[]
        password?: string[]
    }
    message?: string
} | undefined
