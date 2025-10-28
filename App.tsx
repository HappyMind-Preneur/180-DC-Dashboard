import { useState } from 'react';
import { TeamDashboard } from './components/TeamDashboard';
import { AddTeamDialog } from './components/AddTeamDialog';
import { Button } from './components/ui/button';
import { Plus } from 'lucide-react';
import { Toaster } from './components/ui/sonner';

export interface Task {
  id: string;
  title: string;
  assignedTo: string;
  status: 'todo' | 'in-progress' | 'done';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
}

export interface Team {
  id: string;
  name: string;
  mentor: string;
  members: TeamMember[];
  tasks: Task[];
}

function App() {
  const [teams, setTeams] = useState<Team[]>([
    {
      id: '1',
      name: 'Frontend Development',
      mentor: 'Sarah Johnson',
      members: [
        { id: '1', name: 'Alex Chen', role: 'Developer' },
        { id: '2', name: 'Maria Garcia', role: 'Developer' },
        { id: '3', name: 'John Smith', role: 'Designer' }
      ],
      tasks: [
        { id: '1', title: 'Implement dashboard UI', assignedTo: 'Alex Chen', status: 'done' },
        { id: '2', title: 'Create responsive layout', assignedTo: 'Maria Garcia', status: 'in-progress' },
        { id: '3', title: 'Design system setup', assignedTo: 'John Smith', status: 'done' },
        { id: '4', title: 'Component library', assignedTo: 'Alex Chen', status: 'todo' }
      ]
    },
    {
      id: '2',
      name: 'Backend Development',
      mentor: 'Michael Brown',
      members: [
        { id: '4', name: 'Emma Wilson', role: 'Developer' },
        { id: '5', name: 'David Lee', role: 'Developer' }
      ],
      tasks: [
        { id: '5', title: 'API development', assignedTo: 'Emma Wilson', status: 'in-progress' },
        { id: '6', title: 'Database schema', assignedTo: 'David Lee', status: 'done' },
        { id: '7', title: 'Authentication system', assignedTo: 'Emma Wilson', status: 'todo' }
      ]
    }
  ]);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const handleAddTeam = (team: Omit<Team, 'id'>) => {
    const newTeam: Team = {
      ...team,
      id: Date.now().toString()
    };
    setTeams([...teams, newTeam]);
  };

  const handleUpdateTeam = (updatedTeam: Team) => {
    setTeams(teams.map(team => team.id === updatedTeam.id ? updatedTeam : team));
  };

  const handleDeleteTeam = (teamId: string) => {
    setTeams(teams.filter(team => team.id !== teamId));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-gray-900">Team Coordination Dashboard</h1>
              <p className="text-gray-600 mt-1">Manage teams, assignments, and track progress</p>
            </div>
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Team
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <TeamDashboard 
          teams={teams} 
          onUpdateTeam={handleUpdateTeam}
          onDeleteTeam={handleDeleteTeam}
        />
      </main>

      <AddTeamDialog 
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAddTeam={handleAddTeam}
      />

      <Toaster />
    </div>
  );
}

export default App;
