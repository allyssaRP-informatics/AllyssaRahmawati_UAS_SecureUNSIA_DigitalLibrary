import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';

function EditBook() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [genre, setGenre] = useState('');

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchBook = async () => {
            try {
                const response = await api.get('/books');

                const book = response.data.find(
                    (item) => item._id === id
                );

                if (!book) {
                    setError('Buku tidak ditemukan');
                    return;
                }

                setTitle(book.title);
                setAuthor(book.author);
                setGenre(book.genre);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    'Gagal mengambil data buku'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchBook();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setError('');

        try {
            await api.put(`/books/${id}`, {
                title,
                author,
                genre
            });

            alert('Data buku berhasil diperbarui');

            navigate('/books');
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Gagal memperbarui data buku'
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p>Loading data buku...</p>;
    }

    if (error && !title) {
        return (
            <p style={{ color: 'red' }}>
                {error}
            </p>
        );
    }

    return (
        <div>
            <Navbar/>
            <h1>Edit Buku</h1>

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
                    disabled={saving}
                >
                    {saving
                        ? 'Menyimpan...'
                        : 'Simpan Perubahan'}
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

export default EditBook;