import React, { useMemo, useState, useEffect } from "react";
import PageScaffold from "../ui/PageScaffold";
import SearchBar from "../ui/SearchBar";
import TableShell from "../ui/TableShell";
import Pill from "../ui/Pill";
import { Shield, UserCog, User, Edit2 } from "lucide-react";
import { db } from "../api/db";
import { ROLES } from "../auth/roles";
import { useAuth } from "../auth/AuthContext";

export default function Users() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    const allUsers = db.users.list();
    // Don't show password in the UI
    const usersWithoutPassword = allUsers.map(({ password, ...user }) => user);
    setUsers(usersWithoutPassword);
  };

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q)
    );
  }, [users, searchQuery]);

  const handleRoleChange = (userId, newRole) => {
    const updated = db.users.updateRole(userId, newRole);
    if (updated) {
      loadUsers();
      setEditingUser(null);
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case ROLES.ADMIN:
        return <Shield size={16} className="text-blue-600" />;
      case ROLES.AGENT:
        return <UserCog size={16} className="text-green-600" />;
      case ROLES.CUSTOMER:
        return <User size={16} className="text-gray-600" />;
      default:
        return <User size={16} />;
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case ROLES.ADMIN:
        return "blue";
      case ROLES.AGENT:
        return "green";
      case ROLES.CUSTOMER:
        return "gray";
      default:
        return "gray";
    }
  };

  // Only show this page to Admins
  if (currentUser?.role !== ROLES.ADMIN) {
    return (
      <div className="space-y-5">
        <div className="rounded-xl border bg-white p-8 text-center">
          <div className="text-lg font-semibold text-gray-900 mb-2">Access Denied</div>
          <div className="text-sm text-gray-600">
            Only administrators can access user management.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <PageScaffold
        title="User Management"
        subtitle="Manage user accounts and assign roles. Only administrators can access this page."
      />

      <div className="rounded-xl border bg-white p-4">
        <div className="grid gap-3 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search users by name, email, or role..."
            />
          </div>
          <div className="lg:col-span-6 flex items-center justify-end text-sm text-gray-600">
            Showing <span className="mx-1 font-semibold text-gray-900">{filtered.length}</span> users
          </div>
        </div>
      </div>

      <TableShell
        isEmpty={!filtered.length}
        empty="No users found."
        header={
          <>
            <div className="col-span-3">Name</div>
            <div className="col-span-4">Email</div>
            <div className="col-span-3">Role</div>
            <div className="col-span-2 text-right">Actions</div>
          </>
        }
      >
        {filtered.map((u) => (
          <div key={u.id} className="grid grid-cols-12 px-4 py-3 border-t text-sm items-center">
            <div className="col-span-3 font-medium text-gray-900">{u.name}</div>
            <div className="col-span-4 text-gray-700">{u.email}</div>
            <div className="col-span-3">
              {editingUser === u.id ? (
                <select
                  value={u.role}
                  onChange={(e) => handleRoleChange(u.id, e.target.value)}
                  onBlur={() => setEditingUser(null)}
                  autoFocus
                  className="rounded-lg border px-2 py-1 text-sm bg-white focus:ring-2 focus:ring-blue-100"
                >
                  <option value={ROLES.CUSTOMER}>Customer</option>
                  <option value={ROLES.AGENT}>Agent</option>
                  <option value={ROLES.ADMIN}>Admin</option>
                </select>
              ) : (
                <div className="flex items-center gap-2">
                  {getRoleIcon(u.role)}
                  <Pill tone={getRoleColor(u.role)}>{u.role}</Pill>
                </div>
              )}
            </div>
            <div className="col-span-2 flex justify-end gap-2">
              {u.id !== currentUser?.id && (
                <button
                  title="Edit Role"
                  onClick={() => setEditingUser(u.id)}
                  className="h-8 w-8 rounded-lg grid place-items-center hover:bg-gray-100 text-gray-600"
                >
                  <Edit2 size={16} />
                </button>
              )}
            </div>
          </div>
        ))}
      </TableShell>
    </div>
  );
}

