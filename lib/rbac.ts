export type AdminRoleName = 'SUPER_ADMIN' | 'COORDINATOR' | 'DOCTOR'

export type PermissionCode =
  | 'dashboard.view'
  | 'enquiries.read_all'
  | 'enquiries.read_assigned'
  | 'enquiries.update_status'
  | 'enquiries.assign'
  | 'enquiries.schedule_consultation'
  | 'enquiries.close'
  | 'enquiries.delete'
  | 'confidential.read'
  | 'confidential.manage'
  | 'followups.read'
  | 'followups.manage'
  | 'notes.internal'
  | 'notes.clinical'
  | 'users.manage'
  | 'roles.manage'
  | 'email.configure'
  | 'audit.read'

export const ROLE_DEFINITIONS: Record<
  AdminRoleName,
  {
    label: string
    description: string
    permissions: PermissionCode[]
  }
> = {
  SUPER_ADMIN: {
    label: 'Super Admin',
    description:
      'Full access to clinic CRM, staff accounts, roles & permissions, notification settings, retention controls, and audit logs.',
    permissions: [
      'dashboard.view',
      'enquiries.read_all',
      'enquiries.read_assigned',
      'enquiries.update_status',
      'enquiries.assign',
      'enquiries.schedule_consultation',
      'enquiries.close',
      'enquiries.delete',
      'confidential.read',
      'confidential.manage',
      'followups.read',
      'followups.manage',
      'notes.internal',
      'notes.clinical',
      'users.manage',
      'roles.manage',
      'email.configure',
      'audit.read',
    ],
  },
  COORDINATOR: {
    label: 'Administrator / Clinic Coordinator',
    description:
      'Manages incoming consultation requests, confidential triage, coordinator notes, assignments, follow-ups, and verified scheduling.',
    permissions: [
      'dashboard.view',
      'enquiries.read_all',
      'enquiries.read_assigned',
      'enquiries.update_status',
      'enquiries.assign',
      'enquiries.schedule_consultation',
      'enquiries.close',
      'confidential.read',
      'confidential.manage',
      'followups.read',
      'followups.manage',
      'notes.internal',
    ],
  },
  DOCTOR: {
    label: 'Doctor',
    description:
      'Reviews assigned consultation requests and confidential clinical queries, records clinical notes, and updates consultation statuses.',
    permissions: [
      'dashboard.view',
      'enquiries.read_assigned',
      'enquiries.update_status',
      'enquiries.schedule_consultation',
      'confidential.read',
      'followups.read',
      'followups.manage',
      'notes.internal',
      'notes.clinical',
    ],
  },
}

export const PERMISSION_CATALOG: {
  code: PermissionCode
  label: string
  category: string
  description: string
}[] = [
  { code: 'dashboard.view', label: 'View Dashboard', category: 'Dashboard', description: 'Access live dashboard metrics and overview' },
  { code: 'enquiries.read_all', label: 'View All Enquiries', category: 'Enquiries', description: 'View unassigned and cross-staff enquiries' },
  { code: 'enquiries.read_assigned', label: 'View Assigned Enquiries', category: 'Enquiries', description: 'View enquiries explicitly assigned to the staff member' },
  { code: 'enquiries.update_status', label: 'Update Enquiry Status', category: 'Enquiries', description: 'Transition consultation lifecycle statuses' },
  { code: 'enquiries.assign', label: 'Assign Coordinators & Doctors', category: 'Enquiries', description: 'Assign enquiries to authorized staff members' },
  { code: 'enquiries.schedule_consultation', label: 'Manage Consultations', category: 'Consultations', description: 'Propose, verify, or update consultation bookings' },
  { code: 'enquiries.close', label: 'Close Enquiries', category: 'Enquiries', description: 'Close resolved or archived patient requests' },
  { code: 'enquiries.delete', label: 'Delete / Purge Enquiries', category: 'Privacy & Retention', description: 'Execute PDPL erasure or soft/hard retention purges' },
  { code: 'confidential.read', label: 'View Confidential Messages', category: 'Confidential Queries', description: 'Read full message content of authorized confidential queries' },
  { code: 'confidential.manage', label: 'Manage Confidential Queries', category: 'Confidential Queries', description: 'Mark read/unread, assign, and manage confidential queries' },
  { code: 'followups.read', label: 'View Follow-ups', category: 'Follow-ups', description: 'Inspect upcoming and overdue patient follow-ups' },
  { code: 'followups.manage', label: 'Record & Schedule Follow-ups', category: 'Follow-ups', description: 'Log contact attempts and reschedule follow-ups' },
  { code: 'notes.internal', label: 'Add Internal Coordinator Notes', category: 'Notes', description: 'Record coordination and administrative notes' },
  { code: 'notes.clinical', label: 'Add Clinical Review Notes', category: 'Notes', description: 'Record clinical surgeon triage notes' },
  { code: 'users.manage', label: 'Manage Staff Accounts', category: 'Administration', description: 'Create, activate/deactivate, and reset staff users' },
  { code: 'roles.manage', label: 'View Roles & Permissions', category: 'Administration', description: 'Inspect and administer RBAC permission mappings' },
  { code: 'email.configure', label: 'View Email Delivery & Settings', category: 'Administration', description: 'Inspect email provider configuration and retry failed deliveries' },
  { code: 'audit.read', label: 'View Security Audit Logs', category: 'Administration', description: 'Inspect security and enquiry audit trail entries' },
]

export function hasPermission(role: string | undefined | null, permission: PermissionCode): boolean {
  if (!role) return false
  const def = ROLE_DEFINITIONS[role as AdminRoleName]
  if (!def) return false
  return def.permissions.includes(permission)
}

export function normalizeRole(role: string | undefined | null): AdminRoleName | null {
  if (role === 'SUPER_ADMIN' || role === 'COORDINATOR' || role === 'DOCTOR') {
    return role
  }
  return null
}
