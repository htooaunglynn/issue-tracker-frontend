'use client';

import { useState } from 'react';
import { ProjectMember } from '@/types';
import { Button } from '@/components/ui/button';
import { useProjectMembers, useRemoveMember } from '../hooks';
import { AddMemberModal } from './AddMemberModal';

interface MembersTabProps {
  projectId: string;
}

const roleColors = {
  admin: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  manager: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  developer: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  reporter: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
};

export function MembersTab({ projectId }: MembersTabProps) {
  const [showAddMember, setShowAddMember] = useState(false);
  const { data: members = [], isLoading } = useProjectMembers(projectId);
  const removeMutation = useRemoveMember(projectId);

  const handleRemoveMember = (userId: string) => {
    if (confirm('Are you sure you want to remove this member?')) {
      removeMutation.mutate(userId);
    }
  };

  if (isLoading) {
    return <div className="text-center py-8 text-gray-500">Loading members...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setShowAddMember(true)}>Add Member</Button>
      </div>

      {members.length === 0 ? (
        <div className="text-center py-8 text-gray-500">No members yet</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-200 dark:border-gray-700">
              <tr className="text-left">
                <th className="py-3 px-4 font-semibold text-gray-900 dark:text-white">
                  User
                </th>
                <th className="py-3 px-4 font-semibold text-gray-900 dark:text-white">
                  Email
                </th>
                <th className="py-3 px-4 font-semibold text-gray-900 dark:text-white">
                  Role
                </th>
                <th className="py-3 px-4 font-semibold text-gray-900 dark:text-white text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {members.map((member: ProjectMember) => (
                <tr
                  key={member.id}
                  className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      {member.user.avatarUrl && (
                        <img
                          src={member.user.avatarUrl}
                          alt={member.user.name}
                          className="w-8 h-8 rounded-full"
                        />
                      )}
                      <span className="font-medium text-gray-900 dark:text-white">
                        {member.user.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                    {member.user.email}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-block px-2 py-1 rounded text-xs font-semibold capitalize ${
                        roleColors[member.role as keyof typeof roleColors]
                      }`}
                    >
                      {member.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleRemoveMember(member.userId)}
                      disabled={removeMutation.isPending}
                    >
                      Remove
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showAddMember && (
        <AddMemberModal projectId={projectId} onClose={() => setShowAddMember(false)} />
      )}
    </div>
  );
}
