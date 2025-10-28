import { useState } from 'react';
import { Team, Task } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent } from './ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Plus, Trash2, CheckCircle2, Clock, Circle } from 'lucide-react';
import { Badge } from './ui/badge';
import { toast } from 'sonner@2.0.3';

interface TasksTabProps {
  team: Team;
  onUpdateTeam: (team: Team) => void;
}

export function TasksTab({ team, onUpdateTeam }: TasksTabProps) {
  const [taskTitle, setTaskTitle] = useState('');
  const [assignedTo, setAssignedTo] = useState('');

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!taskTitle.trim() || !assignedTo) {
      toast.error('Please fill in all fields');
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      title: taskTitle,
      assignedTo: assignedTo,
      status: 'todo'
    };

    onUpdateTeam({
      ...team,
      tasks: [...team.tasks, newTask]
    });

    setTaskTitle('');
    setAssignedTo('');
    toast.success('Task added successfully');
  };

  const handleRemoveTask = (taskId: string) => {
    onUpdateTeam({
      ...team,
      tasks: team.tasks.filter(t => t.id !== taskId)
    });
    toast.success('Task removed successfully');
  };

  const handleStatusChange = (taskId: string, newStatus: Task['status']) => {
    onUpdateTeam({
      ...team,
      tasks: team.tasks.map(t => 
        t.id === taskId ? { ...t, status: newStatus } : t
      )
    });
    toast.success('Task status updated');
  };

  const getStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'done':
        return <CheckCircle2 className="h-4 w-4 text-green-600" />;
      case 'in-progress':
        return <Clock className="h-4 w-4 text-blue-600" />;
      case 'todo':
        return <Circle className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusLabel = (status: Task['status']) => {
    switch (status) {
      case 'done':
        return 'Done';
      case 'in-progress':
        return 'In Progress';
      case 'todo':
        return 'To Do';
    }
  };

  const getStatusVariant = (status: Task['status']): "default" | "secondary" | "outline" => {
    switch (status) {
      case 'done':
        return 'default';
      case 'in-progress':
        return 'secondary';
      case 'todo':
        return 'outline';
    }
  };

  return (
    <div className="space-y-6 pt-4">
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleAddTask} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="task-title">Task Title</Label>
              <Input
                id="task-title"
                placeholder="e.g., Implement login feature"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="assigned-to">Assign To</Label>
              <Select value={assignedTo} onValueChange={setAssignedTo}>
                <SelectTrigger id="assigned-to">
                  <SelectValue placeholder="Select team member" />
                </SelectTrigger>
                <SelectContent>
                  {team.members.map(member => (
                    <SelectItem key={member.id} value={member.name}>
                      {member.name} - {member.role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full" disabled={team.members.length === 0}>
              <Plus className="mr-2 h-4 w-4" />
              Add Task
            </Button>
            {team.members.length === 0 && (
              <p className="text-sm text-gray-600 text-center">Add team members first to create tasks</p>
            )}
          </form>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {team.tasks.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No tasks yet. Add your first task above!</p>
        ) : (
          team.tasks.map(task => (
            <Card key={task.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {getStatusIcon(task.status)}
                      <span>{task.title}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span>Assigned to: {task.assignedTo}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Select 
                      value={task.status} 
                      onValueChange={(value) => handleStatusChange(task.id, value as Task['status'])}
                    >
                      <SelectTrigger className="w-[140px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="todo">To Do</SelectItem>
                        <SelectItem value="in-progress">In Progress</SelectItem>
                        <SelectItem value="done">Done</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveTask(task.id)}
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
