import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Approvals() {
    const [approvals, setApprovals] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchApprovals = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/approvals', {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                });
                setApprovals(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchApprovals();
    }, []);

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Approval Workflow</h1>
            
            <div className="grid gap-6">
                {loading ? (
                    <div className="text-center py-10 text-gray-500">Loading approvals...</div>
                ) : approvals.length === 0 ? (
                    <div className="bg-white p-8 text-center rounded-xl shadow-sm border border-gray-100">
                        <p className="text-gray-500">You have no pending approvals.</p>
                    </div>
                ) : approvals.map(approval => (
                    <div key={approval.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-medium text-gray-900">Ticket: {approval.ticket_title}</h3>
                            <p className="text-sm text-gray-500 mt-1">Status: <span className="font-semibold">{approval.status}</span></p>
                        </div>
                        {approval.status === 'Pending' && (
                            <div className="flex gap-3">
                                <button className="px-4 py-2 bg-green-50 text-green-700 hover:bg-green-100 font-medium rounded-lg transition-colors">Approve</button>
                                <button className="px-4 py-2 bg-red-50 text-red-700 hover:bg-red-100 font-medium rounded-lg transition-colors">Reject</button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
