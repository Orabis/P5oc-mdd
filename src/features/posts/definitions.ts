import {z} from "zod";

export const CreatePostFormSchema = z.object({
    name: z
        .string()
        .min(4, {error: 'Name must be at least 4 characters long.' })
        .max(25, {error: 'Name must be lower than 25 characters long.' }),
    description: z
        .string()
        .min(1, { error: 'Description must be at least 1 characters long.' }),
    topicId: z
        .coerce.number().int()
})

export type PostFormState =
    | {
    errors?: {
        name?: string[]
        description?: string[]
        topicId?: string[]
    }
    message?: string
} | undefined

