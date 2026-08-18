import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Books from './pages/Books';
import AddBook from './pages/AddBook';
import ProtectedRoute from './components/ProtectedRoute';
import EditBook from './pages/EditBook';
import Members from './pages/Members';
import AddMember from './pages/AddMember';
import EditMember from './pages/EditMember';
import Loans from './pages/Loans';
import AddLoan from './pages/AddLoan';
import NotFound from './pages/NotFound';

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route
                    path="/"
                    element={<Login />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/books"
                    element={
                        <ProtectedRoute>
                            <Books />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/books/add"
                    element={
                        <ProtectedRoute>
                            <AddBook />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/books/edit/:id"
                    element={
                        <ProtectedRoute>
                            <EditBook />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/members"
                    element={
                        <ProtectedRoute>
                            <Members />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/members/add"
                    element={
                        <ProtectedRoute>
                            <AddMember />
                        </ProtectedRoute>
                    }
                />  
                <Route
                    path="/members/edit/:id"
                    element={
                        <ProtectedRoute>
                            <EditMember />
                        </ProtectedRoute>
                    }
                />            
                <Route
                    path="/loans"
                    element={
                        <ProtectedRoute>
                            <Loans />
                        </ProtectedRoute>
                    }
                />        
                <Route
                    path="/loans/add"
                    element={
                        <ProtectedRoute>
                            <AddLoan />
                        </ProtectedRoute>
                    }
                />                  
                <Route
                    path="*"
                    element={<NotFound />}
                />                                        

            </Routes>
        </BrowserRouter>
    );
}

export default App;