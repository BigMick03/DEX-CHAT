'use client';
import { useState, useEffect } from 'react';

export default function AdminAuditPage() {
  const [logs, setLogs] = useState([]);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    fetch('/api/admin-audit').then(res => res.json()).then(setLogs);
  }, []);

  const filteredLogs = logs.filter(log => 
    log.action.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Admin Audit Trail</h1>
      <input 
        className="border p-2 mb-4 w-full text-black"
        placeholder="Filter by action (e.g. 'Safety Pause')..."
        onChange={(e) => setFilter(e.target.value)}
      />
      <table className="min-w-full bg-white border">
        <thead>
          <tr className="bg-gray-100 text-black">
            <th className="p-2 border">Timestamp</th>
            <th className="p-2 border">Action</th>
            <th className="p-2 border">Admin</th>
            <th className="p-2 border">Tx Hash</th>
          </tr>
        </thead>
        <tbody className="text-black">
          {filteredLogs.map(log => (
            <tr key={log.id}>
              <td className="p-2 border">{new Date(log.timestamp).toLocaleString()}</td>
              <td className="p-2 border font-mono">{log.action}</td>
              <td className="p-2 border">{log.adminAddress.slice(0,6)}...</td>
              <td className="p-2 border text-blue-600 cursor-pointer">
                {log.txHash.slice(0,8)}...
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}