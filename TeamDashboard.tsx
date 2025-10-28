import { Team } from '../App';
import { TeamCard } from './TeamCard';

interface TeamDashboardProps {
  teams: Team[];
  onUpdateTeam: (team: Team) => void;
  onDeleteTeam: (teamId: string) => void;
}

export function TeamDashboard({ teams, onUpdateTeam, onDeleteTeam }: TeamDashboardProps) {
  if (teams.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No teams yet. Create your first team to get started!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {teams.map(team => (
        <TeamCard 
          key={team.id} 
          team={team} 
          onUpdateTeam={onUpdateTeam}
          onDeleteTeam={onDeleteTeam}
        />
      ))}
    </div>
  );
}
