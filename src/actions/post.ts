'use server'

import {CreatePostFormSchema, PostFormState} from "@/lib/definitions/auth";
import {z} from "zod";
import {cookies} from "next/headers";

export async function createPost(_state: PostFormState, formData: FormData) {
    const validatedFields = CreatePostFormSchema.safeParse({
        topicId: formData.get('topic'),
        name: formData.get("name"),
        description: formData.get("description")
    })
    if (!validatedFields.success) {
        return {
            errors: z.flattenError(validatedFields.error).fieldErrors
        }
    }
    const { name, description, topicId } = validatedFields.data;
    const cookieStore = await cookies()
    const session = cookieStore.get("session")
    console.log(name, description, topicId, session)
    return { name, description, topicId, session }
    // Todo Continuer le post
}

