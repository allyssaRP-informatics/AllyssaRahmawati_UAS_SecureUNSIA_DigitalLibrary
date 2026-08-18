import { useEffect, useState } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';

function Books() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchBooks = async () => {
        try {
            const response = await api.get('/books');

            setBooks(response.data);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Gagal mengambil data buku'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Apakah kamu yakin ingin menghapus buku ini?'
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await api.delete(`/books/${id}`);

            fetchBooks();
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Gagal menghapus buku'
            );
        }
    };

    if (loading) {
        return <p>Loading data buku...</p>;
    }

    return (
        
        <div>
            <Navbar/>
            <h1>Data Buku</h1>

            <button
    onClick={() => {
        window.location.href = '/books/add';
    }}
>
    + Tambah Buku
</button>

            {error && (
                <p style={{ color: 'red' }}>
                    {error}
                </p>
            )}

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Genre</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {books.map((book) => (
                        <tr key={book._id}>
                            <td>{book.title}</td>
                            <td>{book.author}</td>
                            <td>{book.genre}</td>

                            <td>
                                <button
                                    onClick={() =>
                                        window.location.href = `/books/edit/${book._id}`
                                    }
                                >
                                    Edit
                                </button>

                                {' '}

                                <button
                                    onClick={() =>
                                        handleDelete(book._id)
                                    }
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Books;