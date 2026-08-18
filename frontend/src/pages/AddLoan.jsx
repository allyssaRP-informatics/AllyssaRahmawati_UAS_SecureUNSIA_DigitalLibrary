import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function AddLoan() {
    const navigate = useNavigate();

    const [books, setBooks] = useState([]);
    const [members, setMembers] = useState([]);

    const [book, setBook] = useState('');
    const [member, setMember] = useState('');
    const [dueDate, setDueDate] = useState('');

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [booksResponse, membersResponse] = await Promise.all([
                    api.get('/books'),
                    api.get('/members')
                ]);

                setBooks(booksResponse.data);
                setMembers(membersResponse.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    'Gagal mengambil data buku dan anggota'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setError('');

        try {
            await api.post('/loans', {
                book,
                member,
                dueDate
            });

            alert('Peminjaman berhasil dicatat');

            navigate('/loans');
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Gagal mencatat peminjaman'
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p>Loading data...</p>;
    }

    return (
        <div>
            <h1>Tambah Peminjaman</h1>

            {error && (
                <p style={{ color: 'red' }}>
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Buku</label>
                    <br />

                    <select
                        value={book}
                        onChange={(e) =>
                            setBook(e.target.value)
                        }
                        required
                    >
                        <option value="">
                            -- Pilih Buku --
                        </option>

                        {books.map((item) => (
                            <option
                                key={item._id}
                                value={item._id}
                            >
                                {item.title} - {item.author}
                            </option>
                        ))}
                    </select>
                </div>

                <br />

                <div>
                    <label>Anggota</label>
                    <br />

                    <select
                        value={member}
                        onChange={(e) =>
                            setMember(e.target.value)
                        }
                        required
                    >
                        <option value="">
                            -- Pilih Anggota --
                        </option>

                        {members.map((item) => (
                            <option
                                key={item._id}
                                value={item._id}
                            >
                                {item.name} - {item.email}
                            </option>
                        ))}
                    </select>
                </div>

                <br />

                <div>
                    <label>Tanggal Jatuh Tempo</label>
                    <br />

                    <input
                        type="date"
                        value={dueDate}
                        onChange={(e) =>
                            setDueDate(e.target.value)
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
                        : 'Simpan Peminjaman'}
                </button>

                {' '}

                <button
                    type="button"
                    onClick={() => navigate('/loans')}
                >
                    Batal
                </button>

            </form>
        </div>
    );
}

export default AddLoan;