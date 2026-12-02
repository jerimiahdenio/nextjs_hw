import Counter from '../components/Counter';

export default function CounterPage() {
    return (
        <main>
            <h1>Counter App</h1>

            <Counter increment={1} color="lightblue" />

            <Counter increment={2} color="lightgreen" />
        </main>
    );
}
