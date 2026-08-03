import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { useRequests } from '../contexts/RequestsContext';

export const CreateRequestPage: React.FC = () => {
  const navigate = useNavigate();
  const { addRequest, isLoading } = useRequests();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Low',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addRequest({
      title: formData.title,
      description: formData.description,
      priority: formData.priority as any,
      requesterName: 'Current User', // Mocked user data
      requesterEmail: 'user@example.com'
    });
    navigate('/requests');
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <Link to="/requests" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500 }}>
          <ArrowLeft size={18} />
          Back to list
        </Link>
      </div>

      <div className="page-header">
        <h1 className="page-title">Create New Request</h1>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="title" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Title</label>
            <input 
              id="title"
              type="text" 
              required
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              placeholder="Brief summary of the issue"
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', fontSize: '1rem', outline: 'none' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="description" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Description</label>
            <textarea 
              id="description"
              required
              rows={6}
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              placeholder="Provide detailed information about your request..."
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', fontSize: '1rem', outline: 'none', resize: 'vertical' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="priority" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Priority</label>
            <select 
              id="priority"
              value={formData.priority}
              onChange={e => setFormData({ ...formData, priority: e.target.value })}
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', fontSize: '1rem', outline: 'none', backgroundColor: 'var(--surface-color)' }}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
            <button type="button" className="btn btn-outline" onClick={() => navigate('/requests')} disabled={isLoading}>
              Cancel
            </button>
            <button type="submit" className="btn" disabled={isLoading}>
              <Save size={18} />
              {isLoading ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
