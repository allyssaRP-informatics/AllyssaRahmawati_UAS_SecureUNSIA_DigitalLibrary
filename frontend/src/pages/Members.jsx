import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';

function Members() {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const fetchMembers = async () => {
        try {
            const response = await api.get('/members');

            setMembers(response.data);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Gagal mengambil data anggota'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMembers();
    }, []);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Apakah kamu yakin ingin menghapus anggota ini?'
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await api.delete(`/members/${id}`);

            alert('Anggota berhasil dihapus');

            fetchMembers();
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Gagal menghapus anggota'
            );
        }
    };

    if (loading) {
        return <p>Loading data anggota...</p>;
    }

    return (
        <div>
            <Navbar />

            <h1>Data Anggota</h1>

            {error && (
                <p style={{ color: 'red' }}>
                    {error}
                </p>
            )}

            <button
                onClick={() => navigate('/members/add')}
            >
                + Tambah Anggota
            </button>

            <br />
            <br />

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Nama</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Address</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {members.map((member) => (
                        <tr key={member._id}>
                            <td>{member.name}</td>
                            <td>{member.email}</td>
                            <td>{member.phone}</td>
                            <td>{member.address}</td>

                            <td>
                                <button
                                    onClick={() =>
                                        navigate(
                                            `/members/edit/${member._id}`
                                        )
                                    }
                                >
                                    Edit
                                </button>

                                {' '}

                                <button
                                    onClick={() =>
                                        handleDelete(member._id)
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

export default Members;