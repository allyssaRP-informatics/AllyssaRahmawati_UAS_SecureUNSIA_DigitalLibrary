import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';

function AddMember() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setLoading(true);

        try {
            await api.post('/members', {
                name,
                email,
                phone,
                address
            });

            alert('Anggota berhasil ditambahkan');

            navigate('/members');
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Gagal menambahkan anggota'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Navbar />

            <h1>Tambah Anggota</h1>

            {error && (
                <p style={{ color: 'red' }}>
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Nama</label>
                    <br />

                    <input
                        type="text"
                        value={name}
                        onChange={(e) =>
                            setName(e.target.value)
                        }
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Email</label>
                    <br />

                    <input
                        type="email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Phone</label>
                    <br />

                    <input
                        type="text"
                        value={phone}
                        onChange={(e) =>
                            setPhone(e.target.value)
                        }
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Address</label>
                    <br />

                    <textarea
                        value={address}
                        onChange={(e) =>
                            setAddress(e.target.value)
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
                        : 'Tambah Anggota'}
                </button>

                {' '}

                <button
                    type="button"
                    onClick={() => navigate('/members')}
                >
                    Batal
                </button>

            </form>
        </div>
    );
}

export default AddMember;