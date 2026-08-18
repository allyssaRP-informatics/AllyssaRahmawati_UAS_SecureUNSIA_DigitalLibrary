import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';

function AddBook() {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [genre, setGenre] = useState('');

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setLoading(true);

        try {
            await api.post('/books', {
                title,
                author,
                genre
            });

            alert('Buku berhasil ditambahkan');

            navigate('/books');
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Gagal menambahkan buku'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Navbar/>
            <h1>Tambah Buku</h1>

            {error && (
                <p style={{ color: 'red' }}>
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Title</label>
                    <br />

                    <input
                        type="text"
                        value={title}
                        onChange={(e) =>
                            setTitle(e.target.value)
                        }
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Author</label>
                    <br />

                    <input
                        type="text"
                        value={author}
                        onChange={(e) =>
                            setAuthor(e.target.value)
                        }
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Genre</label>
                    <br />

                    <input
                        type="text"
                        value={genre}
                        onChange={(e) =>
                            setGenre(e.target.value)
                        }
                        required
                    />
                </div>

                <br />

                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading
                        ? 'Menyimpan...'
                        : 'Tambah Buku'}
                </button>

                {' '}

                <button
                    type="button"
                    onClick={() => navigate('/books')}
                >
                    Batal
                </button>

            </form>
        </div>
    );
}

export default AddBook;