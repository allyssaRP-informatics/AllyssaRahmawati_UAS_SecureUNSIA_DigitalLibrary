import { useNavigate } from 'react-router-dom';

function Navbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');

        navigate('/login');
    };

    return (
        <nav>
            <div>
                <strong>UNSIA Digital Library</strong>
            </div>

            <div>
                <button onClick={() => navigate('/dashboard')}>
                    Dashboard
                </button>

                {' '}

                <button onClick={() => navigate('/books')}>
                    Data Buku
                </button>

                {' '}

                <button onClick={() => navigate('/members')}>
                    Data Anggota
                </button>

                {' '}

                <button onClick={() => navigate('/loans')}>
                    Peminjaman
                </button>

                {' '}

                <button onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </nav>
    );
}

export default Navbar;