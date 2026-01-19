import Image from "next/image";
import styles from "./page.module.scss";
import { GET } from './(utils)/route.js';
import flatCss from "../app/(utils)/flatCss";
const css = (items: string): string => flatCss(styles, items)
//    <a
//             className={styles.primary}
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//         >
//             <Image
//                 className={styles.logo}
//                 src="/vercel.svg"
//                 alt="Vercel logomark"
//                 width={20}
//                 height={20}
//             />
// Deploy now
//         </a>
const ret = await GET();
console.log(ret);
export default async function Home() {
    return (
        <div className={css(`home`)}> 
            <div>
                <div>{JSON.stringify(ret)}</div>
                <div></div>
            </div>
        </div>
    );
}
