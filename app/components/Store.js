'use client';

import { useState, useEffect } from 'react';

export default function Store() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Unable to load products');
                }
                return response.json();
            })
            .then(data => setProducts(data))
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={event => setSearch(event.target.value)}
            />

            {loading && <p>Loading products...</p>}
            {error && <p>{error}</p>}

            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Image</th>
                        <th>Price</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredProducts.map(product => (
                        <tr key={product.id}>
                            <td>{product.title}</td>
                            <td>
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    width="100"
                                />
                            </td>
                            <td>${product.price.toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

