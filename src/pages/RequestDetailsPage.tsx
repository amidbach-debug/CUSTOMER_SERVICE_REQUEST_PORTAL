import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, User, AlertCircle } from 'lucide-react';
import { useRequests } from '../contexts/RequestsContext';
import type { RequestStatus } from '../features/requests/types';

export const RequestDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { requests, updateRequestStatus, isLoading } = useRequests();
  
  const request = requests.find(r => r.id === id);

  if (!request) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Request Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>The request you are looking for does not exist or you don't have access to it.</p>
        <Link to="/requests" className="btn">Back to Requests</Link>
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <Link to="/requests" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500 }}>
          <ArrowLeft size={18} />
          Back to list
        </Link>
      </div>

      <div className="page-header" style={{ marginBottom: '1rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <h1 className="page-title">{request.title}</h1>
          <span className={`badge status-${request.status.toLowerCase().replace(' ', '-')}`}>{request.status}</span>
        </div>
        
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <select 
            className="btn" 
            value="" 
            onChange={async (e) => {
              const selectedStatus = e.target.value as RequestStatus;
              if (!selectedStatus) return;
              if (window.confirm(`Are you sure you want to change the status to "${selectedStatus}"?`)) {
                await updateRequestStatus(request.id, selectedStatus);
              }
            }}
            style={{ appearance: 'none', paddingRight: '2rem', cursor: 'pointer' }}
            disabled={isLoading}
          >
            <option value="" disabled hidden>{isLoading ? 'Saving...' : 'Update Status'}</option>
            {request.status !== 'Open' && <option value="Open">Open</option>}
            {request.status !== 'In Progress' && <option value="In Progress">In Progress</option>}
            {request.status !== 'Resolved' && <option value="Resolved">Resolved</option>}
            {request.status !== 'Closed' && <option value="Closed">Closed</option>}
          </select>
        </div>
      </div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.125rem' }}>{request.id}</p>

      <div className="details-grid">
        <div className="card">
          <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>Description</h3>
          <p style={{ lineHeight: 1.6 }}>{request.description}</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card">
            <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>Details</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', display: 'block', marginBottom: '0.25rem' }}>Requester</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <User size={16} color="var(--text-secondary)" />
                  <span style={{ fontWeight: 500 }}>{request.requesterName}</span>
                </div>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginLeft: '1.5rem' }}>{request.requesterEmail}</span>
              </div>

              <div>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', display: 'block', marginBottom: '0.25rem' }}>Priority</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <AlertCircle size={16} className={`text-priority-${request.priority.toLowerCase()}`} />
                  <span style={{ fontWeight: 500 }}>{request.priority}</span>
                </div>
              </div>

              <div>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', display: 'block', marginBottom: '0.25rem' }}>Created At</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Clock size={16} color="var(--text-secondary)" />
                  <span>{new Date(request.createdAt).toLocaleString()}</span>
                </div>
              </div>
              
              <div>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', display: 'block', marginBottom: '0.25rem' }}>Last Updated</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Clock size={16} color="var(--text-secondary)" />
                  <span>{new Date(request.updatedAt).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
