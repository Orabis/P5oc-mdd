'use server'

import {CreatePostFormSchema, PostFormState} from "@/features/posts/definitions";
import {z} from "zod";
import {newPost} from "@/features/posts/data";
import {redirect} from "next/navigation";
import {getSession} from "@/features/auth/session";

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
    const session = await getSession();

    if (!session) {
        return {
            message: "Session not found",
        }
    }

    await newPost({name, description, topicId, authorId: session.userId})
    redirect("/")

}
