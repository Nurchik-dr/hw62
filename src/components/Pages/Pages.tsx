import { useParams } from "react-router-dom";
import { db } from "../../Firebase/firebase";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";

const Page = () => {
    const { pageName } = useParams();
    const [data, setData] = useState<{ title: string; contend: string } | null>(null);

    useEffect(() => {
        async function fetchData() {
            const name = pageName || "home";
            const docRef = doc(db, "pages", name);
            const snap = await getDoc(docRef);


            if (snap.exists()) setData(snap.data() as any);
            else setData({ title: "404", contend: "нету информаци" });
        }
        fetchData();
    }, [pageName]);

    if (!data) return <p>Loading...</p>;

    return (
        <div>
            <h1>{data.title}</h1>
            <div dangerouslySetInnerHTML={{ __html: data.contend }} />
        </div>
    );
};

export default Page;
