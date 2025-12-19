import { University, Subscription, RolePermission } from './types';

export const UNIVERSITIES: University[] = [
  { id: '1', code: 'UNI-001', name: 'University of Tokyo', contactPerson: 'Aisha Bello', email: 'admin@tin.edu.ng', phone: '2348012345678', status: 'Certified' },
  { id: '2', code: 'UNI-002', name: 'University of Toronto', contactPerson: 'Micheal Ali', email: 'admin@tin.edu.ng', phone: '2348012345678', status: 'Not Certified' },
  { id: '3', code: 'UNI-003', name: 'University of Lagos', contactPerson: 'Frank Levi', email: 'grace@gyu.edu.ng', phone: '2348012345678', status: 'Certified' },
  { id: '4', code: 'UNI-004', name: 'University of Cambridge', contactPerson: 'Freda Mark', email: 'htyyy@tn.edu.ng', phone: '2348012345678', status: 'Not Certified' },
  { id: '5', code: 'UNI-005', name: 'University of Oxford', contactPerson: 'Noal Grace', email: 'noes@edu.ng', phone: '2348012345678', status: 'Certified' },
  { id: '6', code: 'UNI-006', name: 'Stanford University', contactPerson: 'Shavel Pie', email: 'shavel@tin.edu.ng', phone: '2348012345678', status: 'Certified' },
  { id: '7', code: 'UNI-007', name: 'Harvard University', contactPerson: 'Levi Loe', email: 'leviloe@edu.ng', phone: '2348012345678', status: 'Not Certified' },
  { id: '8', code: 'UNI-008', name: 'University of Melbourne', contactPerson: 'Shalon Jay', email: 'jaysha@tin.edu.ng', phone: '2348012345678', status: 'Certified' },
  { id: '9', code: 'UNI-009', name: 'University of Ibadan', contactPerson: 'Freda Lonard', email: 'fredalo@.edu.ng', phone: '2348012345678', status: 'Not Certified' },
  { id: '10', code: 'UNI-010', name: 'Babcock university', contactPerson: 'Frank Harod', email: 'shavel@tin.edu.ng', phone: '2348012345678', status: 'Certified' },
  { id: '11', code: 'UNI-011', name: 'Convenant University', contactPerson: 'Gracia Hope', email: 'hope@tin.edu.ng', phone: '2348012345678', status: 'Certified' },
  { id: '12', code: 'UNI-012', name: 'University of Manchester', contactPerson: 'Lous Saint', email: 'saint@yin.edu.ng', phone: '2348012345678', status: 'Certified' },
];

export const SUBSCRIPTIONS: Subscription[] = [
  { id: '1', universityName: 'University of Lagos', planPrice: 99.1, status: 'Inactive', dueDate: 'Not valid' },
  { id: '2', universityName: 'University of Tokyo', planPrice: 200, status: 'Ending Soon', dueDate: '21 May 2025', daysRemaining: 2 },
  { id: '3', universityName: 'University of Cambridge', planPrice: 190, status: 'Active', dueDate: '1 June 2025', daysRemaining: 22 },
  { id: '4', universityName: 'University of Ibadan', planPrice: 500, status: 'Active', dueDate: '8 June 2025', daysRemaining: 9 },
  { id: '5', universityName: 'University of Canada', planPrice: 230, status: 'Active', dueDate: '23 June 2025', daysRemaining: 2 },
  { id: '6', universityName: 'University of Nigeria', planPrice: 79, status: 'Active', dueDate: '21 Aug 2025', daysRemaining: 4 },
];

export const REVENUE_DATA = [
  { year: '2024', revenue: 50 },
  { year: '2025', revenue: 25 },
  { year: '2026', revenue: 75 },
  { year: '2027', revenue: 90 },
  { year: '2028', revenue: 30 },
  { year: '2029', revenue: 70 },
];

export const ROLES: RolePermission[] = [
  { id: '1', roleName: 'HOD', description: 'Head of Department - Full department access', canEdit: true, canView: true, canDelete: false, active: true },
  { id: '2', roleName: 'Course Advisor', description: 'Advises students on course selection', canEdit: false, canView: true, canDelete: false, active: true },
  { id: '3', roleName: 'Dean', description: 'Faculty head - Overview access', canEdit: true, canView: true, canDelete: true, active: true },
  { id: '4', roleName: 'Class Rep', description: 'Student representative for a class level', canEdit: false, canView: true, canDelete: false, active: false },
];
