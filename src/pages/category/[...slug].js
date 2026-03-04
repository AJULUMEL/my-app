import { useRouter } from "next/router";

const CategoryPage = () => {
    const router = useRouter();
    const { slug } = router.query;

    return (
        <div>
            <h1>Category Page</h1>
            <h2>Parameter URL:</h2>
            {slug ? (
                <ul>
                    {slug.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            ) : (
                <p>Tidak ada parameter</p>
            )}
            <h3>Seluruh Query:</h3>
            <pre>{JSON.stringify(router.query, null, 2)}</pre>
        </div>
    );
};

export default CategoryPage;
