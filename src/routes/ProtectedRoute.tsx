import { useAuthStore } from '@/stores/AuthStore';
import React from 'react'
import { Navigate } from 'react-router-dom';

function ProtectedRoute({children}: {children: React.ReactNode}) {
    const { user } = useAuthStore();

    if(!user?.token) {
        return <Navigate to='/login' replace />
    }

    return (
        <>{children}</>
    )
}

export default ProtectedRoute;