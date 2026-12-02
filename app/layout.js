
import './globals.css';
import Link from 'next/link';

export const metadata = {
    title: 'CSCI 331 NextJS Homework',
    description: 'React and NextJS Homework Assignment',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <nav>
                    <Link href="/">Home</Link>
                    <Link href="/counter">Counter</Link>
                    <Link href="/githublink">GitHub</Link>
                    <Link href="/store">Store</Link>
                </nav>

                {children}
            </body>
        </html>
    );
}
