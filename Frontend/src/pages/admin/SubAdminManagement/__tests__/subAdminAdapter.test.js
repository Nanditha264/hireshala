import { describe, it, expect } from 'vitest';
import {
  apiPermissionsToUi,
  uiPermissionsToApi,
  adaptSubAdminFromApi,
  adaptSubAdminToApi,
  adaptStatsFromApi,
  adaptRolesFromApi,
} from '../subAdminAdapter';
import { createEmptyPermissions } from '../subAdminModules';

describe('adaptSubAdminFromApi', () => {
  it('maps an active sub-admin with future expiryDate and preserves rawPermissions', () => {
    const apiItem = {
      id: 'sub-1',
      fullName: 'Rohan Sharma',
      email: 'rohan@example.com',
      role: { id: 'role-1', name: 'Manager' },
      isActive: true,
      expiryDate: '2099-12-31T00:00:00.000Z',
      createdAt: '2026-01-15T10:30:00.000Z',
      lastLogin: '2026-11-01T08:00:00.000Z',
      permissions: [
        { module: 'dashboard', actions: ['view', 'create', 'edit', 'delete'] },
        { module: 'industry-partners', actions: ['view', 'create'] },
      ],
    };

    const result = adaptSubAdminFromApi(apiItem);

    expect(result.id).toBe('sub-1');
    expect(result.name).toBe('Rohan Sharma');
    expect(result.email).toBe('rohan@example.com');
    expect(result.mobile).toBe('');
    expect(result.role).toBe('Manager');
    expect(result.roleId).toBe('role-1');
    expect(result.createdAt).toBe('2026-01-15');
    expect(result.date).toBe('2099-12-31');
    expect(result.isActive).toBe(true);
    expect(result.status).toBe('Active');
    expect(result.lastLogin).toBe('2026-11-01T08:00:00.000Z');
    expect(result.createdBy).toBeNull();
    expect(result.rawPermissions).toEqual([
      { module: 'dashboard', actions: ['view', 'create', 'edit', 'delete'] },
      { module: 'industry-partners', actions: ['view', 'create'] },
    ]);
    expect(result.permissions.dashboard).toEqual({
      page: true,
      view: true,
      edit: true,
    });
    expect(result.permissions.company_list).toEqual({
      page: false,
      view: false,
      edit: false,
    });
  });

  it('maps an inactive sub-admin with future expiryDate', () => {
    const result = adaptSubAdminFromApi({
      _id: 'sub-2',
      fullName: 'Anita Verma',
      email: 'anita@example.com',
      role: { _id: 'role-2', name: 'Viewer' },
      isActive: false,
      expiryDate: '2099-06-01',
      createdAt: 'Dec 15, 2026 UTC',
      permissions: [],
    });

    expect(result.id).toBe('sub-2');
    expect(result.roleId).toBe('role-2');
    expect(result.createdAt).toBe('2026-12-15');
    expect(result.date).toBe('2099-06-01');
    expect(result.isActive).toBe(false);
    expect(result.status).toBe('Inactive');
  });

  it('marks an account with a past expiryDate as Expired even when isActive is true', () => {
    const pastIsoResult = adaptSubAdminFromApi({
      id: 'sub-3',
      isActive: true,
      expiryDate: '2020-01-01T00:00:00.000Z',
    });
    const pastDateOnlyResult = adaptSubAdminFromApi({
      id: 'sub-4',
      isActive: false,
      expiryDate: '2020-05-10',
    });

    expect(pastIsoResult.isActive).toBe(true);
    expect(pastIsoResult.status).toBe('Expired');
    expect(pastIsoResult.date).toBe('2020-01-01');

    expect(pastDateOnlyResult.isActive).toBe(false);
    expect(pastDateOnlyResult.status).toBe('Expired');
    expect(pastDateOnlyResult.date).toBe('2020-05-10');
  });

  it('handles null and invalid expiryDate values', () => {
    const nullExpiry = adaptSubAdminFromApi({
      id: 'sub-5',
      isActive: true,
      expiryDate: null,
      permissions: null,
    });
    const invalidExpiry = adaptSubAdminFromApi({
      id: 'sub-6',
      isActive: true,
      expiryDate: 'not-a-date',
    });

    expect(nullExpiry.date).toBe('');
    expect(nullExpiry.status).toBe('Active');
    expect(nullExpiry.rawPermissions).toEqual([]);
    expect(nullExpiry.permissions).toEqual(createEmptyPermissions());

    expect(invalidExpiry.date).toBe('');
    expect(invalidExpiry.status).toBe('Active');
  });
});

describe('apiPermissionsToUi and uiPermissionsToApi', () => {
  it('marks page true when only non-UI actions like create exist', () => {
    const ui = apiPermissionsToUi([
      { module: 'settings', actions: ['create'] },
      { module: 'unknown-module', actions: ['view'] },
    ]);

    expect(ui.settings).toEqual({ page: true, view: false, edit: false });
    expect(apiPermissionsToUi(null)).toEqual(createEmptyPermissions());
  });

  it('omits unmapped frontend modules in create mode', () => {
    const ui = createEmptyPermissions();
    ui.dashboard = { page: true, view: true, edit: false };
    ui.company_list = { page: true, view: true, edit: true };

    expect(uiPermissionsToApi(ui)).toEqual([
      { module: 'dashboard', actions: ['view'] },
    ]);
  });
});

describe('adaptSubAdminToApi', () => {
  it('builds a create payload with password, trimmed strings, ISO expiryDate, and mapped permissions', () => {
    const permissions = createEmptyPermissions();
    permissions.dashboard = { page: true, view: true, edit: true };
    permissions.settings = { page: true, view: false, edit: false };
    permissions.company_list = { page: true, view: true, edit: true };

    const payload = adaptSubAdminToApi(
      {
        fullName: '  Priya Nair  ',
        email: '  priya@example.com  ',
        roleId: 'role-1',
        expiryDate: '2030-05-20',
        accountStatus: 'Active',
        password: 'Password@123',
        confirmPassword: 'Password@123',
        permissions,
        rawPermissions: [
          { module: 'content-management', actions: ['view', 'delete'] },
        ],
      },
      'create'
    );

    expect(payload).toEqual({
      fullName: 'Priya Nair',
      email: 'priya@example.com',
      roleId: 'role-1',
      expiryDate: '2030-05-20T00:00:00.000Z',
      isActive: true,
      password: 'Password@123',
      confirmPassword: 'Password@123',
      permissions: [
        { module: 'dashboard', actions: ['view', 'edit'] },
        { module: 'settings', actions: ['view'] },
      ],
    });
    expect(payload.rawPermissions).toBeUndefined();
  });

  it('in edit mode preserves create/delete and unmapped modules, removes unticked mapped module, and adds newly ticked module with view', () => {
    const permissions = createEmptyPermissions();
    // dashboard had ['view', 'create', 'edit', 'delete']; user keeps view, unticks edit
    permissions.dashboard = { page: true, view: true, edit: false };
    // user_management had ['view']; user unticks it completely -> should be removed
    permissions.user_management = { page: false, view: false, edit: false };
    // settings was not in rawPermissions; user ticks page only -> gets ['view']
    permissions.settings = { page: true, view: false, edit: false };

    const rawPermissions = [
      { module: 'dashboard', actions: ['view', 'create', 'edit', 'delete'] },
      { module: 'student-account-status', actions: ['view'] },
      { module: 'industry-partners', actions: ['view', 'create', 'delete'] },
    ];

    const payload = adaptSubAdminToApi(
      {
        fullName: 'Priya Nair',
        email: 'priya@example.com',
        roleId: 'role-2',
        expiryDate: '',
        accountStatus: 'Inactive',
        password: '',
        confirmPassword: '',
        permissions,
        rawPermissions,
      },
      'edit'
    );

    expect(payload).toEqual({
      fullName: 'Priya Nair',
      email: 'priya@example.com',
      roleId: 'role-2',
      expiryDate: null,
      isActive: false,
      permissions: [
        { module: 'dashboard', actions: ['view', 'create', 'delete'] },
        { module: 'industry-partners', actions: ['view', 'create', 'delete'] },
        { module: 'settings', actions: ['view'] },
      ],
    });
    expect('password' in payload).toBe(false);
    expect('confirmPassword' in payload).toBe(false);
  });

  it('includes password fields on edit only when a new password is provided', () => {
    const payload = adaptSubAdminToApi(
      {
        fullName: 'Priya Nair',
        email: 'priya@example.com',
        roleId: 'role-2',
        expiryDate: '2030-01-01',
        accountStatus: 'Active',
        password: 'NewPassword@123',
        confirmPassword: 'NewPassword@123',
        permissions: createEmptyPermissions(),
        rawPermissions: [],
      },
      'edit'
    );

    expect(payload.password).toBe('NewPassword@123');
    expect(payload.confirmPassword).toBe('NewPassword@123');
  });

  it('throws RangeError on invalid expiryDate in current implementation', () => {
    expect(() =>
      adaptSubAdminToApi(
        {
          fullName: 'Test User',
          email: 'test@example.com',
          roleId: 'role-1',
          expiryDate: 'not-a-date',
          accountStatus: 'Active',
          permissions: createEmptyPermissions(),
        },
        'create'
      )
    ).toThrow(RangeError);
  });
});

describe('adaptStatsFromApi', () => {
  it('computes total from activeSubAdmins + inactiveSubAdmins and maps numeric fields', () => {
    expect(
      adaptStatsFromApi({
        activeSubAdmins: 7,
        inactiveSubAdmins: 3,
        totalRoles: 4,
        totalPermissionAssignments: 28,
      })
    ).toEqual({
      total: 10,
      active: 7,
      inactive: 3,
      totalRoles: 4,
      totalPermissionAssignments: 28,
    });
  });

  it('defaults missing or non-numeric stats to 0', () => {
    expect(adaptStatsFromApi({})).toEqual({
      total: 0,
      active: 0,
      inactive: 0,
      totalRoles: 0,
      totalPermissionAssignments: 0,
    });
    expect(adaptStatsFromApi(null)).toEqual({
      total: 0,
      active: 0,
      inactive: 0,
      totalRoles: 0,
      totalPermissionAssignments: 0,
    });
  });
});

describe('adaptRolesFromApi', () => {
  it('normalizes array shape and filters incomplete role entries', () => {
    expect(
      adaptRolesFromApi([
        { id: 'r1', name: 'Admin' },
        { _id: 'r2', name: 'Support' },
        { id: 'r3', name: '' },
        { name: 'MissingId' },
      ])
    ).toEqual([
      { id: 'r1', name: 'Admin' },
      { id: 'r2', name: 'Support' },
    ]);
  });

  it('normalizes { roles } object shape and handles invalid payloads', () => {
    expect(
      adaptRolesFromApi({
        roles: [
          { id: 'r10', name: 'Operations' },
          { _id: 'r11', name: 'Finance' },
        ],
      })
    ).toEqual([
      { id: 'r10', name: 'Operations' },
      { id: 'r11', name: 'Finance' },
    ]);

    expect(adaptRolesFromApi(null)).toEqual([]);
    expect(adaptRolesFromApi({})).toEqual([]);
  });
});
