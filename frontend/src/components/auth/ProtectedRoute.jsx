
import api from '@/lib/api/apiClient';
import useAuthStore from '@/lib/store/authStore';
import { useQuery } from '@tanstack/react-query';
import { Loader } from 'lucide-react';
import { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router';

const ProtectedRoute = ({ children }) => {

    const { user, setAuth, clearAuth, token } = useAuthStore();

    const location = useLocation();

    const { data, error, isLoading, isError, isSuccess } = useQuery({
        queryKey: ['currentUser'],
        queryFn: async () => {
            const response = await api.get('/auth/me');

            return response.data;
        },
       
        retry: 1
    });

    useEffect(() => {
        if (isError) {
            clearAuth();
        }
    }, [isError, clearAuth]);

    useEffect(() => {
        if (isSuccess && data) {
            setAuth(data, token);
        }
    }, [isSuccess, data, setAuth, token]);

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (isLoading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader className="animate-spin" />
            </div>
        );
    }

    if (isError) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // Check both Zustand user and API data
    if (!user && !data) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
};

export default ProtectedRoute;
