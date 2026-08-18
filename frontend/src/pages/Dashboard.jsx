import { useEffect, useState } from 'react';
import api from '../services/api';

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from 'chart.js';

import { Pie } from 'react-chartjs-2';
import Navbar from '../components/Navbar';

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

function Dashboard() {
    const [summary, setSummary] = useState({
        totalBooks: 0,
        totalMembers: 0,
        totalLoans: 0,
        availableBooks: 0,
        loanStatus: {
            borrowed: 0,
            returned: 0
        }
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchSummary = async () => {
            try {
                const response = await api.get('/dashboard/summary');

                setSummary(response.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    'Gagal mengambil data dashboard'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchSummary();
    }, []);

    if (loading) {
        return <p>Loading dashboard...</p>;
    }

    if (error) {
        return (
            <p style={{ color: 'red' }}>
                {error}
            </p>
        );
    }

    const chartData = {
        labels: [
            'Sedang Dipinjam',
            'Sudah Dikembalikan'
        ],
        datasets: [
            {
                label: 'Status Peminjaman',
                data: [
                    summary.loanStatus.borrowed,
                    summary.loanStatus.returned
                ]
            }
        ]
    };

    return (
        <div>
            <Navbar />

            <h1>UNSIA Digital Library</h1>

            <h2>Dashboard</h2>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '20px',
                    marginTop: '20px'
                }}
            >
                <div
                    style={{
                        border: '1px solid #ddd',
                        padding: '20px',
                        borderRadius: '10px'
                    }}
                >
                    <h3>Total Buku</h3>
                    <p>{summary.totalBooks}</p>
                </div>

                <div
                    style={{
                        border: '1px solid #ddd',
                        padding: '20px',
                        borderRadius: '10px'
                    }}
                >
                    <h3>Total Anggota</h3>
                    <p>{summary.totalMembers}</p>
                </div>

                <div
                    style={{
                        border: '1px solid #ddd',
                        padding: '20px',
                        borderRadius: '10px'
                    }}
                >
                    <h3>Total Peminjaman</h3>
                    <p>{summary.totalLoans}</p>
                </div>

                <div
                    style={{
                        border: '1px solid #ddd',
                        padding: '20px',
                        borderRadius: '10px'
                    }}
                >
                    <h3>Buku Tersedia</h3>
                    <p>{summary.availableBooks}</p>
                </div>
            </div>

            <hr />

            <div
                style={{
                    width: '400px',
                    marginTop: '30px'
                }}
            >
                <h3>Status Peminjaman</h3>

                <Pie data={chartData} />
            </div>
        </div>
    );
}

export default Dashboard;