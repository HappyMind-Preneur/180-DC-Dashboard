import { useState } from 'react';
import { Team, TeamMember } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent } from './ui/card';
import { Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface MembersTabProps {
  team: Team;
  onUpdateTeam: (team: Team) => void;
}

export function MembersTab({ team, onUpdateTeam }: MembersTabProps) {
  const [memberName, setMemberName] = useState('');
  const [memberRole, setMemberRole] = useState('');

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!memberName.trim() || !memberRole.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    const newMember: TeamMember = {
      id: Date.now().toString(),
      name: memberName,
      role: memberRole
    };

    onUpdateTeam({
      ...team,
      members: [...team.members, newMember]
    });

    setMemberName('');
    setMemberRole('');
    toast.success('Member added successfully');
  };

  const handleRemoveMember = (memberId: string) => {
    onUpdateTeam({
      ...team,
      members: team.members.filter(m => m.id !== memberId)
    });
    toast.success('Member removed successfully');
  };

  return (
    <div className="space-y-6 pt-4">
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleAddMember} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="member-name">Member Name</Label>
                <Input
                  id="member-name"
                  placeholder="e.g., Jane Smith"
                  value={memberName}
                  onChange={(e) => setMemberName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="member-role">Role</Label>
                <Input
                  id="member-role"
                  placeholder="e.g., Developer"
                  value={memberRole}
                  onChange={(e) => setMemberRole(e.target.value)}
                />
              </div>
            </div>
            <Button type="submit" className="w-full">
              <Plus className="mr-2 h-4 w-4" />
              Add Member
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {team.members.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No team members yet. Add your first member above!</p>
        ) : (
          team.members.map(member => (
            <Card key={member.id}>
              <CardContent className="flex items-center justify-between p-4">
                <div>
                  <div>{member.name}</div>
                  <div className="text-sm text-gray-600">{member.role}</div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleRemoveMember(member.id)}
                >
                  <Trash2 className="h-4 w-4 text-red-600" />
                </Button>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
