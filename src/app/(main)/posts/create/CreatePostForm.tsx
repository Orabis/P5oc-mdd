'use client'

import {useActionState} from "react";
import {createPost} from "@/features/posts/actions";
import type { getTopics } from "@/features/topics/data";

type Props = {
    topics: Awaited<ReturnType<typeof getTopics>>
}

export default function CreatePostForm({ topics }: Props) {
    const [state, action, pending] = useActionState(createPost, undefined)
    return (
            <form action={action}>
                <select name="topic" id="topic" required>
                    <option value="">--Choisir un thème--</option>
                    {topics.map((topic) => (
                        <option key={topic.id} value={topic.id}>{topic.label}</option>
                    ))}
                </select>
                <input type="text" name="name" id="name" placeholder="Titre de l'article" required />
                <textarea name="description" id="description" placeholder="Contenu de l'article" required></textarea>
                <button type="submit" disabled={pending}>Créer</button>
            </form>
    );
};
