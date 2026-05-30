"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  Calendar, 
  MapPin, 
  Building2,
  X,
  CheckCircle2
} from 'lucide-react';
import { cn } from '@/utils/helpers';

type JobStatus = 'Saved' | 'Applied' | 'Interviewing' | 'Offer' | 'Rejected';

interface JobApplication {
  id: string;
  company: string;
  role: string;
  location: string;
  status: JobStatus;
  date: string;
}

const initialJobs: JobApplication[] = [
  { id: '1', company: 'Google', role: 'Senior Frontend Engineer', location: 'Mountain View, CA', status: 'Saved', date: '2024-05-20' },
  { id: '2', company: 'Stripe', role: 'Software Engineer', location: 'Remote', status: 'Applied', date: '2024-05-18' },
  { id: '3', company: 'Meta', role: 'Product Designer', location: 'Menlo Park, CA', status: 'Interviewing', date: '2024-05-15' },
  { id: '4', company: 'Airbnb', role: 'Frontend Lead', location: 'San Francisco, CA', status: 'Offer', date: '2024-05-10' },
  { id: '5', company: 'Netflix', role: 'Senior React Developer', location: 'Los Gatos, CA', status: 'Rejected', date: '2024-05-05' },
];

const statuses: JobStatus[] = ['Saved', 'Applied', 'Interviewing', 'Offer', 'Rejected'];

const JobTrackerPage = () => {
  const [jobs, setJobs] = useState<JobApplication[]>(initialJobs);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newJob, setNewJob] = useState({ company: '', role: '', location: '', status: 'Saved' as JobStatus });

  const addJob = () => {
    if (!newJob.company || !newJob.role) return;
    const job: JobApplication = {
      id: Math.random().toString(36).substr(2, 9),
      ...newJob,
      date: new Date().toISOString().split('T')[0],
    };
    setJobs([...jobs, job]);
    setIsModalOpen(false);
    setNewJob({ company: '', role: '', location: '', status: 'Saved' });
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Job Tracker</h1>
            <p className="text-muted mt-1">Manage and track all your job applications in one place.</p>
          </div>
          <Button onClick={() => setIsModalOpen(true)} className="gap-2">
            <Plus className="w-5 h-5" />
            Add Application
          </Button>
        </div>

        <div className="flex items-center gap-4 bg-card/50 p-2 rounded-2xl border border-border max-w-md">
          <Search className="w-5 h-5 text-muted ml-2" />
          <input 
            type="text" 
            placeholder="Search applications..." 
            className="bg-transparent border-none focus:ring-0 text-sm w-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 overflow-x-auto pb-4">
          {statuses.map((status) => (
            <div key={status} className="space-y-4 min-w-[280px]">
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-sm uppercase tracking-wider">{status}</h3>
                  <span className="bg-muted text-muted-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {jobs.filter(j => j.status === status).length}
                  </span>
                </div>
              </div>
              
              <div className="space-y-3">
                {jobs.filter(j => j.status === status).map((job) => (
                  <Card key={job.id} className="p-4 glass hover:border-primary/50 transition-colors cursor-pointer group">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                          <Building2 className="w-4 h-4" />
                        </div>
                        <p className="text-xs font-bold text-muted uppercase truncate max-w-[120px]">{job.company}</p>
                      </div>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                    <h4 className="font-bold text-sm mb-3">{job.role}</h4>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[10px] text-muted">
                        <MapPin className="w-3 h-3" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] text-muted">
                        <Calendar className="w-3 h-3" />
                        {job.date}
                      </div>
                    </div>
                  </Card>
                ))}
                
                {jobs.filter(j => j.status === status).length === 0 && (
                  <div className="border-2 border-dashed border-border rounded-2xl h-24 flex items-center justify-center text-muted text-xs">
                    No applications
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Job Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
          <Card className="max-w-md w-full glass p-8 space-y-6 relative animate-in fade-in zoom-in-95 duration-200">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-muted hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-2xl font-bold">Add Application</h2>
            <div className="space-y-4">
              <Input 
                label="Company" 
                placeholder="e.g. Google" 
                value={newJob.company}
                onChange={(e) => setNewJob({...newJob, company: e.target.value})}
              />
              <Input 
                label="Role" 
                placeholder="e.g. Senior Developer" 
                value={newJob.role}
                onChange={(e) => setNewJob({...newJob, role: e.target.value})}
              />
              <Input 
                label="Location" 
                placeholder="e.g. Remote" 
                value={newJob.location}
                onChange={(e) => setNewJob({...newJob, location: e.target.value})}
              />
              <div className="space-y-2">
                <label className="text-sm font-medium">Status</label>
                <select 
                  className="w-full bg-card border border-border rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  value={newJob.status}
                  onChange={(e) => setNewJob({...newJob, status: e.target.value as JobStatus})}
                >
                  {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-4 pt-4">
              <Button variant="ghost" fullWidth onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button fullWidth onClick={addJob}>Save Application</Button>
            </div>
          </Card>
        </div>
      )}
    </DashboardLayout>
  );
};

export default JobTrackerPage;
