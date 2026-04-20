import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { Folder, FileText, Lock } from 'lucide-react';

export default function Documents() {
    const { user } = useAuth();
    const [documents, setDocuments] = useState([]);
    
    useEffect(() => {
        const fetchDocs = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/documents', {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                });
                setDocuments(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchDocs();
    }, []);

    return (
        <div className="flex flex-col md:flex-row gap-8">
            <div className="w-full md:w-64 shrink-0">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-4 bg-gray-50 font-semibold text-gray-700 flex items-center gap-2 border-b">
                        <Folder size={18} /> Categories
                    </div>
                    <ul className="py-2">
                        <li className="px-4 py-2 hover:bg-brand-50 hover:text-brand cursor-pointer transition-colors">HR Policies</li>
                        <li className="px-4 py-2 hover:bg-brand-50 hover:text-brand cursor-pointer transition-colors">ISMS</li>
                        <li className="px-4 py-2 hover:bg-brand-50 hover:text-brand cursor-pointer transition-colors">POSH</li>
                    </ul>
                </div>

                {user?.role === 'Admin' && (
                    <div className="mt-6 bg-brand-light/10 border border-brand/20 rounded-xl p-4">
                        <div className="flex items-center gap-2 font-bold justify-center text-brand mb-2">
                            <Lock size={16} /> Admin Panel
                        </div>
                        <button className="w-full py-2 bg-brand text-white rounded-md hover:bg-brand-dark transition-colors text-sm">
                            Upload Document
                        </button>
                    </div>
                )}
            </div>

            <div className="flex-1">
                <h1 className="text-2xl font-bold text-gray-900 mb-6">Document Repository</h1>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Placeholder doc card */}
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all group cursor-pointer">
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <FileText size={24} />
                        </div>
                        <h3 className="font-semibold text-gray-900">Employee Handbook 2026</h3>
                        <p className="text-sm text-gray-500 mt-1">HR Policies</p>
                    </div>

                    {documents.map(doc => (
                        <div key={doc.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all group cursor-pointer">
                            <div className="w-12 h-12 bg-brand-50 text-brand rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <FileText size={24} />
                            </div>
                            <h3 className="font-semibold text-gray-900">{doc.title}</h3>
                            <p className="text-sm text-gray-500 mt-1">{doc.category}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
