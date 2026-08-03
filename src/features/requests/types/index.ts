export type RequestStatus = 'Open' | 'In Progress' | 'Resolved' | 'Closed';
export type RequestPriority = 'Low' | 'Medium' | 'High' | 'Critical';

export interface ServiceRequest {
  id: string;
  title: string;
  description: string;
  requesterName: string;
  requesterEmail: string;
  status: RequestStatus;
  priority: RequestPriority;
  createdAt: string;
  updatedAt: string;
}
