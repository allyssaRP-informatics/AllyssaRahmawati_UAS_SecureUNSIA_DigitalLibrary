import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';

function Loans() {
    const [loans, setLoans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const fetchLoans = async () => {
        try {
            const response = await api.get('/loans');

            setLoans(response.data);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Gagal mengambil data peminjaman'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLoans();
    }, []);

    const handleReturn = async (id) => {
        const confirmReturn = window.confirm(
            'Apakah buku ini sudah dikembalikan?'
        );

        if (!confirmReturn) {
            return;
        }

        try {
            await api.put(`/loans/${id}/return`);

            alert('Buku berhasil dikembalikan');

            fetchLoans();
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Gagal mengembalikan buku'
            );
        }
    };

    if (loading) {
        return <p>Loading data peminjaman...</p>;
    }

    return (
        <div>
            <Navbar />

            <h1>Data Peminjaman</h1>

            {error && (
                <p style={{ color: 'red' }}>
                    {error}
                </p>
            )}

            <button
                onClick={() => navigate('/loans/add')}
            >
                + Tambah Peminjaman
            </button>

            <br />
            <br />

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Buku</th>
                        <th>Anggota</th>
                        <th>Tanggal Pinjam</th>
                        <th>Jatuh Tempo</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {loans.map((loan) => (
                        <tr key={loan._id}>
                            <td>
                                {loan.book?.title ||
                                    'Buku tidak ditemukan'}
                            </td>

                            <td>
                                {loan.member?.name ||
                                    'Anggota tidak ditemukan'}
                            </td>

                            <td>
                                {new Date(
                                    loan.loanDate
                                ).toLocaleDateString('id-ID')}
                            </td>

                            <td>
                                {new Date(
                                    loan.dueDate
                                ).toLocaleDateString('id-ID')}
                            </td>

                            <td>
                                {loan.status}
                            </td>

                            <td>
                                {loan.status === 'borrowed' ? (
                                    <button
                                        onClick={() =>
                                            handleReturn(
                                                loan._id
                                            )
                                        }
                                    >
                                        Return
                                    </button>
                                ) : (
                                    <span>
                                        Sudah Dikembalikan
                                    </span>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Loans;