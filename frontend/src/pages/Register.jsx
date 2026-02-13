import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        passwordConfirm: '',
        firstName: '',
        lastName: '',
        role: 'Operator' // Default role
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.passwordConfirm) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        try {
            // Transform data to match backend expectation
            const payload = {
                email: formData.email,
                password: formData.password,
                password_confirm: formData.passwordConfirm,
                first_name: formData.firstName,
                last_name: formData.lastName,
                role: formData.role
            };

            await register(payload);
            navigate('/profile'); // Redirect after successful registration
        } catch (err) {
            console.error('Registration error:', err);
            if (err.response && err.response.data) {
                // Check if it's a simple error message
                if (err.response.data.error) {
                    setError(err.response.data.error);
                }
                // Check if it's a DRF validation error object (field: [errors])
                else if (typeof err.response.data === 'object') {
                    const errorMessages = Object.entries(err.response.data)
                        .map(([field, messages]) => {
                            const message = Array.isArray(messages) ? messages[0] : messages;
                            // Format field name (e.g., password_confirm -> Password confirm)
                            const fieldName = field.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
                            return `${fieldName}: ${message}`;
                        })
                        .join('\n');
                    setError(errorMessages || 'Failed to register. Please check your inputs.');
                } else {
                    setError('Failed to register. Please check your inputs.');
                }
            } else {
                setError('Network error or server is unreachable. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="px-8 py-6 mt-4 text-left bg-white shadow-lg rounded-lg w-full max-w-lg">
                <h3 className="text-2xl font-bold text-center text-primary mb-4">Create an Account</h3>
                {error && <div className="text-red-500 text-sm mb-4">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="mt-4">
                            <label className="block text-gray-700 font-semibold" htmlFor="firstName">First Name</label>
                            <input
                                type="text"
                                name="firstName"
                                placeholder="First Name"
                                className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
                                value={formData.firstName}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mt-4">
                            <label className="block text-gray-700 font-semibold" htmlFor="lastName">Last Name</label>
                            <input
                                type="text"
                                name="lastName"
                                placeholder="Last Name"
                                className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
                                value={formData.lastName}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>
                    <div className="mt-4">
                        <label className="block text-gray-700 font-semibold" htmlFor="email">Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mt-4">
                        <label className="block text-gray-700 font-semibold" htmlFor="role">Role</label>
                        <select
                            name="role"
                            className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
                            value={formData.role}
                            onChange={handleChange}
                            required
                        >
                            <option value="Operator">Operator</option>
                            <option value="Analyst">Analyst</option>
                            <option value="Admin">Admin</option>
                        </select>
                    </div>
                    <div className="mt-4">
                        <label className="block text-gray-700 font-semibold" htmlFor="password">Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mt-4">
                        <label className="block text-gray-700 font-semibold" htmlFor="passwordConfirm">Confirm Password</label>
                        <input
                            type="password"
                            name="passwordConfirm"
                            placeholder="Confirm Password"
                            className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
                            value={formData.passwordConfirm}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="flex items-baseline justify-between mt-6">
                        <button
                            className={`px-6 py-2 mt-4 text-white bg-blue-600 rounded-lg hover:bg-blue-900 w-full ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? 'Creating Account...' : 'Register'}
                        </button>
                    </div>
                    <div className="mt-6 text-center text-sm text-gray-600">
                        Already have an account?
                        <Link to="/login" className="font-medium text-blue-600 hover:underline"> Login</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
