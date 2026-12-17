import 'server-only'
import {db} from "@/lib/db";

type NewPostInput = {
    name: string
    description: string
    topicId: number
    authorId: number
}

export async function newPost({name, description, topicId, authorId}: NewPostInput) {
    const post = await db.orm.public.Post.create({name, description, authorId})
    await db.orm.public.PostToTopic.create({A: post.id, B: topicId})
    return post
}

export const getPosts = async () => db.orm.public.Post.all()

