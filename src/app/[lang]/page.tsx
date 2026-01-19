export default async function Landing ({ params } : { params: Promise<{lang: string}>}) {
    const language = (await params).lang;
    return (
        <div>{`the language is in ${language}`}</div>
    );
}