import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/api';

const Profile = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const data = await authService.getProfile();
                setProfile(data);
            } catch (error) {
                console.error('Failed to fetch profile', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    if (loading) {
        return <div className="flex justify-center items-center h-screen">Loading...</div>;
    }

    if (!user) {
        return <div className="text-center mt-10">Please log in to view this page.</div>;
    }

    return (
        <div className="container mx-auto mt-10 p-6 bg-white rounded-lg shadow-md max-w-2xl">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">User Profile</h1>
                <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
                >
                    Logout
                </button>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-gray-500 text-sm font-bold mb-2">Full Name</label>
                        <p className="text-lg text-gray-900">{profile?.full_name || user.full_name}</p>
                    </div>
                    <div>
                        <label className="block text-gray-500 text-sm font-bold mb-2">Email</label>
                        <p className="text-lg text-gray-900">{profile?.email || user.email}</p>
                    </div>
                    <div>
                        <label className="block text-gray-500 text-sm font-bold mb-2">Role</label>
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold 
                            ${user.role === 'Admin' ? 'bg-purple-100 text-purple-800' :
                                user.role === 'Analyst' ? 'bg-blue-100 text-blue-800' :
                                    'bg-green-100 text-green-800'}`}>
                            {user.role}
                        </span>
                    </div>
                    <div>
                        <label className="block text-gray-500 text-sm font-bold mb-2">Account Status</label>
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold 
                            ${user.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {user.is_active ? 'Active' : 'Inactive'}
                        </span>
                    </div>
                    <div>
                        <label className="block text-gray-500 text-sm font-bold mb-2">Joined</label>
                        <p className="text-lg text-gray-900">{new Date(user.created_at).toLocaleDateString()}</p>
                    </div>
                </div>
            </div>

            <div className="mt-8">
                <h2 className="text-xl font-bold mb-4">Dashboard Access</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-blue-50 p-4 rounded border border-blue-100 text-center">
                        <h3 className="font-bold text-blue-800">Vessels</h3>
                        <p className="text-sm text-blue-600 mt-1">Manage fleet</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded border border-green-100 text-center">
                        <h3 className="font-bold text-green-800">Ports</h3>
                        <p className="text-sm text-green-600 mt-1">View locations</p>
                    </div>
                    {user.role === 'Admin' && (
                        <div className="bg-purple-50 p-4 rounded border border-purple-100 text-center">
                            <h3 className="font-bold text-purple-800">Users</h3>
                            <p className="text-sm text-purple-600 mt-1">Manage access</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
