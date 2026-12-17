import BackLink from "@/components/BackLink/BackLink";
import styles from "./page.module.css"
import { getTopics } from "@/features/topics/data";
import CreatePostForm from "./CreatePostForm";


export default async function CreateArticle (){
    const topics = await getTopics();
    return (
        <div className={styles.articles}>
            <BackLink href="/posts" />
            <div>
            <h1>Créer un article</h1>
            <CreatePostForm topics={topics} />
            </div>
        </div>
    );
};
