import { useState } from 'react';
import { Team } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { MoreVertical, Users, CheckCircle2, Clock, Circle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { TeamDetailsDialog } from './TeamDetailsDialog';
import { toast } from 'sonner@2.0.3';

interface TeamCardProps {
  team: Team;
  onUpdateTeam: (team: Team) => void;
  onDeleteTeam: (teamId: string) => void;
}

export function TeamCard({ team, onUpdateTeam, onDeleteTeam }: TeamCardProps) {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const completedTasks = team.tasks.filter(task => task.status === 'done').length;
  const totalTasks = team.tasks.length;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const inProgressTasks = team.tasks.filter(task => task.status === 'in-progress').length;
  const todoTasks = team.tasks.filter(task => task.status === 'todo').length;

  const handleDelete = () => {
    onDeleteTeam(team.id);
    toast.success('Team deleted successfully');
  };

  return (
    <>
      <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setIsDetailsOpen(true)}>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle>{team.name}</CardTitle>
              <CardDescription className="mt-1">
                Mentor: {team.mentor}
              </CardDescription>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={(e) => {
                  e.stopPropagation();
                  setIsDetailsOpen(true);
                }}>
                  View Details
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete();
                  }}
                  className="text-red-600"
                >
                  Delete Team
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-gray-600">
              <Users className="h-4 w-4" />
              <span>{team.members.length} {team.members.length === 1 ? 'Member' : 'Members'}</span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-700">Task Completion</span>
                <span className="text-gray-900">{completionPercentage}%</span>
              </div>
              <Progress value={completionPercentage} className="h-2" />
              <div className="flex items-center gap-4 mt-3 text-sm">
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <span>{completedTasks} Done</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4 text-blue-600" />
                  <span>{inProgressTasks} In Progress</span>
                </div>
                <div className="flex items-center gap-1">
                  <Circle className="h-4 w-4 text-gray-400" />
                  <span>{todoTasks} To Do</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-sm text-gray-600 mb-2">Team Members:</p>
              <div className="flex flex-wrap gap-2">
                {team.members.slice(0, 3).map(member => (
                  <Badge key={member.id} variant="secondary">
                    {member.name}
                  </Badge>
                ))}
                {team.members.length > 3 && (
                  <Badge variant="outline">+{team.members.length - 3} more</Badge>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <TeamDetailsDialog
        team={team}
        open={isDetailsOpen}
        onOpenChange={setIsDetailsOpen}
        onUpdateTeam={onUpdateTeam}
      />
    </>
  );
}
