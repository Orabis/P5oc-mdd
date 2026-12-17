/**
 * Remplit la base avec des données de test.
 *
 *   pnpm db:seed    → remplit une base vide (refuse si elle contient déjà des utilisateurs)
 *   pnpm db:reset   → VIDE toutes les tables puis remplit
 *
 * Tous les comptes ont le mot de passe PASSWORD ci-dessous.
 */
import bcrypt from "bcrypt";
import { db } from "../src/lib/db";

const PASSWORD = "azerty1234!";

const USERS = [
    { username: "alice", email: "alice@mdd.test" },
    { username: "bob", email: "bob@mdd.test" },
    { username: "charlie", email: "charlie@mdd.test" },
];

const TOPICS = ["JavaScript", "TypeScript", "React", "Next.js", "PostgreSQL", "DevOps"];

// [titre, description, index de l'auteur dans USERS, thèmes]
const POSTS: [string, string, number, string[]][] = [
    ["Les closures expliquées simplement", "Une closure, c'est une fonction qui se souvient de son scope de création…", 0, ["JavaScript"]],
    ["Pourquoi j'ai arrêté any", "Retour d'expérience sur le mode strict de TypeScript dans un projet existant.", 1, ["TypeScript"]],
    ["Server Actions vs API Routes", "Quand utiliser l'un ou l'autre dans Next.js ?", 2, ["Next.js", "React"]],
    ["useEffect n'est pas un lifecycle", "Arrêtez de penser en componentDidMount.", 0, ["React"]],
    ["Indexer correctement ses tables", "Un index B-tree ne sert à rien si votre requête fait un LIKE '%…'.", 1, ["PostgreSQL"]],
    ["Docker Compose pour le dev local", "Une base Postgres en une commande, et rien à installer.", 2, ["DevOps", "PostgreSQL"]],
    ["Les génériques TypeScript sans douleur", "De <T> à des types conditionnels, pas à pas.", 0, ["TypeScript"]],
    ["Le routing par dossiers de Next.js", "Route groups, layouts imbriqués et segments dynamiques.", 1, ["Next.js"]],
    ["Async/await : les pièges", "Promise.all, boucles for…of et gestion d'erreurs.", 2, ["JavaScript", "TypeScript"]],
    ["CI GitHub Actions pour un projet Next", "Lint, typecheck et build à chaque push.", 0, ["DevOps", "Next.js"]],
];

// Chaque utilisateur s'abonne à quelques thèmes
const SUBSCRIPTIONS: Record<string, string[]> = {
    alice: ["JavaScript", "React", "Next.js"],
    bob: ["TypeScript", "PostgreSQL"],
    charlie: ["DevOps", "Next.js", "React", "TypeScript"],
};

async function main() {
    if (process.env.NODE_ENV === "production") {
        throw new Error("Refus de lancer le seed avec NODE_ENV=production.");
    }
    const reset = process.argv.includes("--reset");

    if (reset) {
        await db.execute(
            db.raw.sql`TRUNCATE "_PostToTopic", "_TopicToUser", "Post", "Topic", "User" RESTART IDENTITY CASCADE`
                .affectedCount()
                .build(),
        );
        console.log("Tables vidées.");
    } else if (await db.orm.public.User.first()) {
        console.error("La base contient déjà des utilisateurs. Lance `pnpm db:reset` pour tout vider et re-remplir.");
        process.exitCode = 1;
        return;
    }

    const topicIds = new Map<string, number>();
    for (const label of TOPICS) {
        const topic = await db.orm.public.Topic.create({ label });
        topicIds.set(label, topic.id);
    }
    const idsOf = (labels: string[]) => labels.map((label) => ({ id: topicIds.get(label)! }));

    const hashedPassword = await bcrypt.hash(PASSWORD, 10);
    const userIds: number[] = [];
    for (const { username, email } of USERS) {
        const user = await db.orm.public.User.create({
            username,
            email,
            password: hashedPassword,
            subscribedTopics: (topics) => topics.connect(idsOf(SUBSCRIPTIONS[username] ?? [])),
        });
        userIds.push(user.id);
    }

    for (const [name, description, authorIndex, topics] of POSTS) {
        await db.orm.public.Post.create({
            name,
            description,
            author: (author) => author.connect({ id: userIds[authorIndex] }),
            topics: (t) => t.connect(idsOf(topics)),
        });
    }

    console.log(`✓ ${TOPICS.length} thèmes, ${USERS.length} utilisateurs, ${POSTS.length} articles.`);
    console.log(`  Comptes : ${USERS.map((u) => u.username).join(", ")} — mot de passe : ${PASSWORD}`);
}

main()
    .catch((error) => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(() => db.close());
