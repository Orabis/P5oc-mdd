import BackLink from "@/components/BackLink/BackLink";

export default async function Post({ params }: { params: Promise<{ slug: string }> }){
    const { slug } = await params
    return (
        <>
            <BackLink href="/posts" />
            <p>Article {slug}</p>
        </>
    );
};
