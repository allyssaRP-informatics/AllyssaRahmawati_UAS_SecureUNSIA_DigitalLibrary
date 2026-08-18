import { useNavigate } from 'react-router-dom';

function NotFound() {
    const navigate = useNavigate();

    return (
        <div style={{ textAlign: 'center', marginTop: '100px' }}>
            <h1>404</h1>

            <h2>Halaman Tidak Ditemukan</h2>

            <p>
                Maaf, halaman yang kamu cari tidak tersedia.
            </p>

            <button
                onClick={() => navigate('/dashboard')}
            >
                Kembali ke Dashboard
            </button>
        </div>
    );
}

export default NotFound;