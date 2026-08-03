import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { ServiceRequest, RequestStatus } from '../features/requests/types';
import { mockRequests as initialMockData } from '../mocks/requests';

interface RequestsContextType {
  requests: ServiceRequest[];
  isLoading: boolean;
  error: string | null;
  fetchRequests: () => Promise<void>;
  addRequest: (request: Omit<ServiceRequest, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => Promise<void>;
  updateRequestStatus: (id: string, status: RequestStatus) => Promise<void>;
}

const RequestsContext = createContext<RequestsContextType | undefined>(undefined);

export const RequestsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [requests, setRequests] = useState<ServiceRequest[]>(initialMockData);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const fetchRequests = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await delay(600); // Simulate network
      setRequests([...requests]); 
    } catch (err) {
      setError('Failed to fetch requests');
    } finally {
      setIsLoading(false);
    }
  };

  const addRequest = async (requestData: Omit<ServiceRequest, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => {
    setIsLoading(true);
    await delay(600);
    const newReq: ServiceRequest = {
      ...requestData,
      id: `REQ-${Math.floor(Math.random() * 10000)}`,
      status: 'Open',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setRequests(prev => [newReq, ...prev]);
    setIsLoading(false);
  };

  const updateRequestStatus = async (id: string, status: RequestStatus) => {
    setIsLoading(true);
    await delay(600);
    setRequests(prev => prev.map(req => 
      req.id === id ? { ...req, status, updatedAt: new Date().toISOString() } : req
    ));
    setIsLoading(false);
  };

  return (
    <RequestsContext.Provider value={{ requests, isLoading, error, fetchRequests, addRequest, updateRequestStatus }}>
      {children}
    </RequestsContext.Provider>
  );
};

export const useRequests = () => {
  const context = useContext(RequestsContext);
  if (!context) throw new Error('useRequests must be used within RequestsProvider');
  return context;
};
