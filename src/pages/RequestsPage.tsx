import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Plus, ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react';
import { useRequests } from '../contexts/RequestsContext';
import type { RequestStatus, RequestPriority } from '../features/requests/types';

export const RequestsPage: React.FC = () => {
  const { requests, isLoading } = useRequests();
  const navigate = useNavigate();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<RequestStatus | 'All'>('All');
  const [priorityFilter, setPriorityFilter] = useState<RequestPriority | 'All'>('All');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Filter, Search, and Sort Logic
  const filteredAndSortedRequests = useMemo(() => {
    let result = requests;

    // Search
    if (searchTerm) {
      result = result.filter(req => 
        req.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        req.requesterName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter
    if (statusFilter !== 'All') {
      result = result.filter(req => req.status === statusFilter);
    }
    if (priorityFilter !== 'All') {
      result = result.filter(req => req.priority === priorityFilter);
    }

    // Sort
    result = [...result].sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [requests, searchTerm, statusFilter, priorityFilter, sortOrder]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredAndSortedRequests.length / itemsPerPage);
  const paginatedRequests = filteredAndSortedRequests.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, priorityFilter]);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Service Requests</h1>
        <Link to="/requests/new" className="btn" style={{ textDecoration: 'none' }}>
          <Plus size={18} />
          New Request
        </Link>
      </div>

      <div className="card search-bar-container">
        <div className="search-input-wrapper" style={{ display: 'flex', alignItems: 'center', background: '#f9fafb', padding: '0.5rem 1rem', borderRadius: '9999px', border: '1px solid #94a3b8', width: '100%', height: '42px' }}>
          <Search size={18} color="var(--text-secondary)" style={{ marginRight: '0.5rem', flexShrink: 0 }} />
          <input 
            type="text" 
            placeholder="Search by title or requester..." 
            style={{ border: 'none', background: 'transparent', width: '100%', outline: 'none', fontSize: '0.875rem', padding: 0, height: '100%' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filters-wrapper" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', width: '100%' }}>
          <select 
            className="btn btn-outline filter-select" 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value as any)}
            style={{ appearance: 'none', paddingRight: '2rem', flex: '1 1 auto', height: '42px' }}
          >
            <option value="All">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>
          
          <select 
            className="btn btn-outline filter-select" 
            value={priorityFilter} 
            onChange={(e) => setPriorityFilter(e.target.value as any)}
            style={{ appearance: 'none', paddingRight: '2rem', flex: '1 1 auto', height: '42px' }}
          >
            <option value="All">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>

          <button 
            className="btn btn-outline"
            onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
            title="Sort by Date"
            style={{ flex: '1 1 auto', height: '42px', justifyContent: 'center' }}
          >
            <ArrowUpDown size={18} />
            {sortOrder === 'desc' ? 'Newest' : 'Oldest'}
          </button>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Requester</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                    Loading requests...
                  </td>
                </tr>
              ) : paginatedRequests.length > 0 ? (
                paginatedRequests.map(req => (
                  <tr key={req.id} onClick={() => navigate(`/requests/${req.id}`)} style={{ cursor: 'pointer' }}>
                    <td>
                      <span className="id-link">{req.id}</span>
                    </td>
                    <td style={{ fontWeight: 500 }}>{req.title}</td>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span>{req.requesterName}</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{req.requesterEmail}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`badge status-${req.status.toLowerCase().replace(' ', '-')}`}>
                        {req.status}
                      </span>
                    </td>
                    <td>
                      <span className={`badge priority-${req.priority.toLowerCase()}`}>
                        {req.priority}
                      </span>
                    </td>
                    <td style={{ color: 'var(--text-secondary)' }}>
                      {new Date(req.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                    No requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Controls */}
        {!isLoading && totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem', borderTop: '1px solid var(--border-color)', backgroundColor: '#f9fafb' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredAndSortedRequests.length)} of {filteredAndSortedRequests.length}
            </span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                className="btn btn-outline" 
                style={{ padding: '0.5rem' }} 
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              >
                <ChevronLeft size={18} />
              </button>
              <button 
                className="btn btn-outline" 
                style={{ padding: '0.5rem' }} 
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
