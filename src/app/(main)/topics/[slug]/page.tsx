import BackLink from "@/components/BackLink/BackLink";

export default async function Topic({ params }: { params: Promise<{ slug: string }> }){
    const { slug } = await params
    return (
        <>
            <BackLink href="/topics" />
            <p>Thème {slug}</p>
        </>
    );
};
