import { useState } from 'react';
import { Team } from '../App';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { MembersTab } from './MembersTab';
import { TasksTab } from './TasksTab';
import { OverviewTab } from './OverviewTab';

interface TeamDetailsDialogProps {
  team: Team;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdateTeam: (team: Team) => void;
}

export function TeamDetailsDialog({ team, open, onOpenChange, onUpdateTeam }: TeamDetailsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{team.name}</DialogTitle>
          <DialogDescription>Mentor: {team.mentor}</DialogDescription>
        </DialogHeader>
        
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="members">Members</TabsTrigger>
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview">
            <OverviewTab team={team} />
          </TabsContent>
          
          <TabsContent value="members">
            <MembersTab team={team} onUpdateTeam={onUpdateTeam} />
          </TabsContent>
          
          <TabsContent value="tasks">
            <TasksTab team={team} onUpdateTeam={onUpdateTeam} />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
