import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { User, Mail, Calendar, LogOut, Phone, Droplet, Edit2, Save, X } from 'lucide-react';

const Profile = () => {
    const [user, setUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        bloodGroup: '',
        emergencyContact: ''
    });
    const [isSaving, setIsSaving] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const userData = localStorage.getItem('medinsight_user');
        if (userData) {
            const parsed = JSON.parse(userData);
            setUser(parsed);
            setFormData({
                bloodGroup: parsed.bloodGroup || '',
                emergencyContact: parsed.emergencyContact || ''
            });
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('medinsight_token');
        localStorage.removeItem('medinsight_user');
        navigate('/login');
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const token = localStorage.getItem('medinsight_token');
            const { data } = await axios.put(
                "https://medinsight-tqg6.onrender.com/api/profile",
                {
                    bloodGroup: formData.bloodGroup,
                    emergencyContact: formData.emergencyContact
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            // Update local storage and state
            localStorage.setItem('medinsight_user', JSON.stringify(data));
            setUser(data);
            setIsEditing(false);
        } catch (error) {
            console.error('Error updating profile:', error);
            alert('Failed to update profile');
        } finally {
            setIsSaving(false);
        }
    };

    if (!user) return null;

    return (
        <div className="max-w-3xl mx-auto w-full px-4 py-12 flex-grow flex flex-col">
            <div className="mb-10 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">My Profile</h1>
                    <p className="text-slate-600">Manage your account settings and preferences.</p>
                </div>
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 border border-red-200 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors font-medium text-sm"
                >
                    <LogOut className="h-4 w-4" /> Sign Out
                </button>
            </div>

            <div className="card bg-white p-8">
                <div className="flex items-center justify-between mb-8 pb-8 border-b border-slate-100">
                    <div className="flex items-center gap-6">
                        <div className="h-20 w-20 bg-medical-blue text-white rounded-full flex items-center justify-center text-3xl font-bold uppercase shadow-md">
                            {user.name.charAt(0)}
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900">{user.name}</h2>
                            <p className="text-medical-blue font-medium mt-1">Patient Account</p>
                        </div>
                    </div>

                    {!isEditing ? (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-lg text-sm font-medium transition-colors"
                        >
                            <Edit2 className="h-4 w-4" /> Edit Details
                        </button>
                    ) : (
                        <div className="flex gap-2">
                            <button
                                onClick={() => setIsEditing(false)}
                                className="flex items-center gap-2 px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors"
                            >
                                <X className="h-4 w-4" /> Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={isSaving}
                                className="flex items-center gap-2 px-4 py-2 bg-medical-blue text-white hover:bg-medical-dark rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                            >
                                <Save className="h-4 w-4" /> {isSaving ? 'Saving...' : 'Save'}
                            </button>
                        </div>
                    )}
                </div>

                <div className="space-y-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-4">Account Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                            <div className="bg-white p-2 rounded-lg text-slate-400 shadow-sm border border-slate-100">
                                <Mail className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-500 mb-0.5">Email Address</p>
                                <p className="text-slate-900 font-medium">{user.email}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                            <div className="bg-white p-2 rounded-lg text-slate-400 shadow-sm border border-slate-100">
                                <Calendar className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-500 mb-0.5">Account ID</p>
                                <p className="text-slate-900 font-mono text-sm">{user._id}</p>
                            </div>
                        </div>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 mb-4 mt-8 bg-red-50 text-red-800 px-4 py-2 rounded-lg inline-block border border-red-100">LifeQR Emergency Information</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                            <div className="bg-red-50 p-2 rounded-lg text-red-500 border border-red-100">
                                <Droplet className="h-5 w-5" />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-medium text-slate-500 mb-1">Blood Group</p>
                                {isEditing ? (
                                    <select
                                        className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-medical-blue focus:border-medical-blue"
                                        value={formData.bloodGroup}
                                        onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                                    >
                                        <option value="">Select Blood Group</option>
                                        <option value="A+">A+</option>
                                        <option value="A-">A-</option>
                                        <option value="B+">B+</option>
                                        <option value="B-">B-</option>
                                        <option value="AB+">AB+</option>
                                        <option value="AB-">AB-</option>
                                        <option value="O+">O+</option>
                                        <option value="O-">O-</option>
                                    </select>
                                ) : (
                                    <p className="text-slate-900 font-bold text-lg">{user.bloodGroup || 'Not set'}</p>
                                )}
                            </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                            <div className="bg-green-50 p-2 rounded-lg text-green-500 border border-green-100">
                                <Phone className="h-5 w-5" />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-medium text-slate-500 mb-1">Emergency Contact</p>
                                {isEditing ? (
                                    <input
                                        type="tel"
                                        placeholder="e.g. +91 98765 43210"
                                        className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-medical-blue focus:border-medical-blue"
                                        value={formData.emergencyContact}
                                        onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                                    />
                                ) : (
                                    <p className="text-slate-900 font-bold text-lg">{user.emergencyContact || 'Not set'}</p>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Profile;
