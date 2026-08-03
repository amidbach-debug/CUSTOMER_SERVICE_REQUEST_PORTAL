import type { ServiceRequest } from '../features/requests/types';

export const mockRequests: ServiceRequest[] = [
  {
    id: 'REQ-1001',
    title: 'Cannot access production database',
    description: 'Getting a timeout error when trying to connect to the read-replica DB.',
    requesterName: 'Alice Johnson',
    requesterEmail: 'alice@example.com',
    status: 'In Progress',
    priority: 'High',
    createdAt: '2023-10-25T10:00:00Z',
    updatedAt: '2023-10-25T11:30:00Z',
  },
  {
    id: 'REQ-1002',
    title: 'Need a new laptop charger',
    description: 'My current USB-C charger is fraying at the cable.',
    requesterName: 'Bob Smith',
    requesterEmail: 'bob@example.com',
    status: 'Open',
    priority: 'Low',
    createdAt: '2023-10-26T09:15:00Z',
    updatedAt: '2023-10-26T09:15:00Z',
  },
  {
    id: 'REQ-1003',
    title: 'Application crashing on startup',
    description: 'The mobile app crashes immediately after the splash screen on iOS 17.',
    requesterName: 'Charlie Davis',
    requesterEmail: 'charlie@example.com',
    status: 'Open',
    priority: 'Critical',
    createdAt: '2023-10-27T14:20:00Z',
    updatedAt: '2023-10-27T14:25:00Z',
  },
  {
    id: 'REQ-1004',
    title: 'Update onboarding documentation',
    description: 'The current wiki page for new hires is outdated.',
    requesterName: 'Diana Prince',
    requesterEmail: 'diana@example.com',
    status: 'Resolved',
    priority: 'Medium',
    createdAt: '2023-10-20T08:00:00Z',
    updatedAt: '2023-10-22T09:00:00Z',
  }
];
