import { Team } from '../App';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Users, CheckCircle2, Clock, Circle, Target } from 'lucide-react';

interface OverviewTabProps {
  team: Team;
}

export function OverviewTab({ team }: OverviewTabProps) {
  const completedTasks = team.tasks.filter(task => task.status === 'done').length;
  const inProgressTasks = team.tasks.filter(task => task.status === 'in-progress').length;
  const todoTasks = team.tasks.filter(task => task.status === 'todo').length;
  const totalTasks = team.tasks.length;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="space-y-6 pt-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Progress Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span>Overall Completion</span>
                <span className="text-2xl">{completionPercentage}%</span>
              </div>
              <Progress value={completionPercentage} className="h-3" />
            </div>
            
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                </div>
                <div className="text-2xl">{completedTasks}</div>
                <div className="text-sm text-gray-600">Completed</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Clock className="h-5 w-5 text-blue-600" />
                </div>
                <div className="text-2xl">{inProgressTasks}</div>
                <div className="text-sm text-gray-600">In Progress</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Circle className="h-5 w-5 text-gray-400" />
                </div>
                <div className="text-2xl">{todoTasks}</div>
                <div className="text-sm text-gray-600">To Do</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Team Members
          </CardTitle>
        </CardHeader>
        <CardContent>
          {team.members.length === 0 ? (
            <p className="text-gray-500">No team members yet</p>
          ) : (
            <div className="space-y-3">
              {team.members.map(member => (
                <div key={member.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div>{member.name}</div>
                    <div className="text-sm text-gray-600">{member.role}</div>
                  </div>
                  <div className="text-sm text-gray-600">
                    {team.tasks.filter(task => task.assignedTo === member.name).length} tasks
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
