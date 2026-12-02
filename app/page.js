import Link from 'next/link';

export default function Home() {
    return (
        <main>
            <h1>React with NextJS</h1>

            <p>CSCI 331 Homework Assignment</p>
            <p>Jerimiah Denio</p>

            <h2>Assignment Components</h2>

            <ul>
                <li>
                    <Link href="/counter">Counter App</Link>
                </li>
                <li>
                    <Link href="/githublink">GitHub Repository</Link>
                </li>
                <li>
                    <Link href="/store">Online Store</Link>
                </li>
            </ul>
        </main>
    );
}
