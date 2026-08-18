import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';

function EditMember() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMember = async () => {
            try {
                const response = await api.get(`/members/${id}`);

                const member = response.data;

                setName(member.name);
                setEmail(member.email);
                setPhone(member.phone);
                setAddress(member.address);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    'Gagal mengambil data anggota'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchMember();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setError('');

        try {
            await api.put(`/members/${id}`, {
                name,
                email,
                phone,
                address
            });

            alert('Data anggota berhasil diperbarui');

            navigate('/members');
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Gagal memperbarui data anggota'
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p>Loading data anggota...</p>;
    }

    return (
        <div>
            <Navbar />

            <h1>Edit Anggota</h1>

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
                    disabled={saving}
                >
                    {saving
                        ? 'Menyimpan...'
                        : 'Simpan Perubahan'}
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

export default EditMember;