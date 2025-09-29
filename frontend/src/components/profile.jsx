import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/authContext.jsx"; // Path sudharyo
import Navbar from '../components/navbar.jsx'; // Path sudharyo
import { useNavigate } from 'react-router-dom';

// --- API Service Layer (No Change) ---
const api = {
    getUserProfile: (userId, token) => {
        return axios.get(`http://localhost:5000/profile/${userId}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
    },
    updateUserProfile: (userId, data, token) => {
        const dataToUpdate = { ...data };
        if (!dataToUpdate.password || dataToUpdate.password === "") {
            delete dataToUpdate.password;
        }
        return axios.put(`http://localhost:5000/profile/${userId}`, dataToUpdate, {
            headers: { Authorization: `Bearer ${token}` }
        });
    }
};


// --- Child Components (No Change) ---
const ProfileView = ({ profile, onEditClick, onOrdersClick }) => (
    <div>
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-3 border-b">
                <span className="text-gray-500 w-24">Name</span>
                <span className="text-gray-800 font-semibold text-left sm:text-right">{profile.name}</span>
            </div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-3 border-b">
                <span className="text-gray-500 w-24">Email</span>
                <span className="text-gray-800 font-semibold text-left sm:text-right">{profile.email}</span>
            </div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-3 border-b">
                <span className="text-gray-500 w-24">Phone</span>
                <span className="text-gray-800 font-semibold text-left sm:text-right">{profile.phone || "N/A"}</span>
            </div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-3">
                <span className="text-gray-500 w-24">Role</span>
                <span className="text-gray-800 font-semibold capitalize text-left sm:text-right">{profile.role || "User"}</span>
            </div>
        </div>
        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
            {profile.role === 'BUYER' && (
                <button
                    onClick={onOrdersClick}
                    className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition duration-300 shadow-md w-full sm:w-auto"
                >
                    My Orders
                </button>
            )}
            <button
                onClick={onEditClick}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300 shadow-md w-full sm:w-auto"
            >
                Edit Profile
            </button>
        </div>
    </div>
);


// --- ProfileEditForm and PageContent (No Changes) ---
const ProfileEditForm = ({ initialData, onSave, onCancel, isSaving }) => {
    const [form, setForm] = useState({
        name: initialData.name || "",
        email: initialData.email || "",
        phone: initialData.phone || "",
        password: ""
    });

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(form);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input id="name" type="text" name="name" value={form.name} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input id="email" type="email" name="email" value={form.email} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input id="phone" type="text" name="phone" value={form.phone} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                <input id="password" type="password" name="password" value={form.password} onChange={handleChange} placeholder="Leave blank to keep current password" className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="flex items-center justify-end gap-x-4 pt-4">
                <button type="button" onClick={onCancel} className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition duration-300" disabled={isSaving}>
                    Cancel
                </button>
                <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition duration-300 shadow-md" disabled={isSaving}>
                    {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
            </div>
        </form>
    );
};
const PageContent = ({ children, title }) => ( <div className="max-w-2xl mx-auto mt-10 p-6 sm:p-8 bg-white rounded-xl shadow-lg"><h2 className="text-3xl font-bold text-gray-800 text-center mb-8">{title}</h2>{children}</div>);


// --- Main ProfilePage Component ---
export default function ProfilePage() {
    const { user: authUser, token, loading: isAuthLoading, setAuthUser } = useAuth();
    const navigate = useNavigate();

    const [profile, setProfile] = useState(null);
    const [editMode, setEditMode] = useState(false);
    const [profileLoading, setProfileLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (isAuthLoading) return;
        if (!authUser?.id || !token) {
            setError("Please login to view your profile.");
            setProfileLoading(false);
            return;
        }
        setProfileLoading(true);
        api.getUserProfile(authUser.id, token)
            .then(res => setProfile(res.data))
            .catch(err => {
                console.error("Error fetching profile:", err);
                setError("Failed to load profile.");
            })
            .finally(() => setProfileLoading(false));
    }, [authUser?.id, token, isAuthLoading]);

    const handleSave = (formData) => {
        if (!authUser?.id || !token) {
            setError("Authentication error. Please log in again.");
            return;
        }
        setSaving(true);
        setError(null);
        api.updateUserProfile(authUser.id, formData, token)
            .then(res => {
                const updatedUser = res.data.user;
                if (updatedUser) {
                    setProfile(updatedUser);
                    setAuthUser(prev => ({...prev, ...updatedUser}));
                    setEditMode(false);
                    alert('Profile updated successfully!');
                } else {
                    throw new Error("Invalid response structure from server.");
                }
            })
            .catch(err => {
                console.error("Failed to update profile:", err);
                const errorMessage = err.response?.data?.message || err.message || "An error occurred while saving.";
                setError(errorMessage);
                alert(`Error: ${errorMessage}`);
            })
            .finally(() => {
                setSaving(false);
            });
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <Navbar />
            <PageContent title="My Profile">
                {isAuthLoading || profileLoading ? (
                    <p className="text-center text-gray-500">Loading...</p>
                ) : error ? (
                    <p className="text-center text-red-500">{error}</p>
                ) : profile ? (
                    editMode ? (
                        <ProfileEditForm 
                            initialData={profile}
                            onSave={handleSave}
                            onCancel={() => setEditMode(false)}
                            isSaving={saving}
                        />
                    ) : (
                        <ProfileView
                            profile={profile}
                            onEditClick={() => setEditMode(true)}
                            onOrdersClick={() => navigate('/my-orders')}
                        />
                    )
                ) : (
                    <p className="text-center text-gray-500">Could not load profile data.</p>
                )}
            </PageContent>
        </div>
    );
}

