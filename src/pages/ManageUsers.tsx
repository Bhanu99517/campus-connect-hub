import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Plus, 
  Trash2, 
  Edit, 
  Search,
  UserPlus,
  Shield,
  GraduationCap,
  Briefcase,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  department?: string;
  status: 'active' | 'inactive';
  avatar?: string;
}

// Mock data
const mockFaculty: User[] = [
  { id: 'fac-001', name: 'Dr. Rajesh Kumar', email: 'rajesh@college.edu', role: 'Principal', status: 'active' },
  { id: 'fac-002', name: 'Prof. Lakshmi Devi', email: 'lakshmi@college.edu', role: 'HOD', department: 'Computer Science', status: 'active' },
  { id: 'fac-003', name: 'Mr. Venkat Rao', email: 'venkat@college.edu', role: 'Faculty', department: 'Computer Science', status: 'active' },
];

const mockStaff: User[] = [
  { id: 'stf-001', name: 'Mrs. Padma', email: 'padma@college.edu', role: 'Admin Staff', status: 'active' },
  { id: 'stf-002', name: 'Mr. Suresh', email: 'suresh@college.edu', role: 'Lab Assistant', status: 'active' },
];

const mockStudents: User[] = Array.from({ length: 20 }, (_, i) => ({
  id: `stu-${String(i + 1).padStart(3, '0')}`,
  name: `Student ${i + 1}`,
  email: `student${i + 1}@student.edu`,
  role: 'Student',
  department: i % 2 === 0 ? 'Computer Science' : 'Electronics',
  status: 'active' as const,
}));

export const ManageUsers: React.FC = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState('');

  const isSuperAdmin = user?.role === 'super_admin';
  const isPrincipal = user?.role === 'principal';

  const handleAddUser = () => {
    if (!newUserName || !newUserEmail || !newUserRole) {
      toast({
        title: "Missing Information",
        description: "Please fill all fields.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "User Added",
      description: `${newUserName} has been added as ${newUserRole}.`,
    });
    
    setNewUserName('');
    setNewUserEmail('');
    setNewUserRole('');
    setIsAddDialogOpen(false);
  };

  const handleDeleteUser = (userName: string) => {
    toast({
      title: "User Removed",
      description: `${userName} has been removed from the system.`,
    });
  };

  const getRandomColor = () => {
    const colors = [
      'bg-rose-500', 'bg-amber-500', 'bg-emerald-500', 'bg-blue-500', 
      'bg-purple-500', 'bg-pink-500', 'bg-cyan-500', 'bg-orange-500'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const UserCard: React.FC<{ userData: User }> = ({ userData }) => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between p-3 bg-slate-800/30 rounded-xl hover:bg-slate-800/50 transition-colors"
    >
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full ${getRandomColor()} flex items-center justify-center text-white font-bold`}>
          {userData.name.charAt(0)}
        </div>
        <div>
          <p className="text-white font-medium">{userData.name}</p>
          <p className="text-sm text-slate-400">{userData.email}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs px-2 py-1 rounded-full bg-slate-700 text-slate-300">
          {userData.role}
        </span>
        <button 
          onClick={() => handleDeleteUser(userData.name)}
          className="p-2 hover:bg-rose-500/20 rounded-lg text-rose-400 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-6 h-6 text-primary" />
            <h1 className="text-2xl font-bold text-white">Manage Users</h1>
          </div>
          <p className="text-slate-400">Add, edit, or remove system users.</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-white gap-2">
              <Plus className="w-4 h-4" />
              Add User
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-800 border-slate-700">
            <DialogHeader>
              <DialogTitle className="text-white">Add New User</DialogTitle>
              <DialogDescription className="text-slate-400">
                Add a new user to the system.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <Input
                placeholder="Full Name"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                className="bg-slate-700/50 border-slate-600 text-white"
              />
              <Input
                placeholder="Email Address"
                type="email"
                value={newUserEmail}
                onChange={(e) => setNewUserEmail(e.target.value)}
                className="bg-slate-700/50 border-slate-600 text-white"
              />
              <Input
                placeholder="Role (e.g., Faculty, Student)"
                value={newUserRole}
                onChange={(e) => setNewUserRole(e.target.value)}
                className="bg-slate-700/50 border-slate-600 text-white"
              />
              <Button onClick={handleAddUser} className="w-full bg-primary hover:bg-primary/90">
                Add User
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <Input
          type="text"
          placeholder="Search users..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-slate-800/50 border-slate-700/50 text-white placeholder:text-slate-500"
        />
      </div>

      {/* Faculty & HODs */}
      {(isSuperAdmin || isPrincipal) && (
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold text-white">Faculty & HODs</h2>
            </div>
            <Button variant="ghost" size="sm" className="text-primary gap-1">
              <UserPlus className="w-4 h-4" />
              Add Faculty
            </Button>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-2"
          >
            {mockFaculty.map((faculty) => (
              <UserCard key={faculty.id} userData={faculty} />
            ))}
          </motion.div>
        </div>
      )}

      {/* Administrative Staff */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-semibold text-white">Administrative Staff</h2>
          </div>
          <Button variant="ghost" size="sm" className="text-primary gap-1">
            <UserPlus className="w-4 h-4" />
            Add Staff
          </Button>
        </div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-2"
        >
          {mockStaff.map((staff) => (
            <UserCard key={staff.id} userData={staff} />
          ))}
        </motion.div>
      </div>

      {/* Students */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-emerald-500" />
            <h2 className="text-lg font-semibold text-white">Students</h2>
          </div>
          <Button variant="ghost" size="sm" className="text-primary gap-1">
            <UserPlus className="w-4 h-4" />
            Add Student
          </Button>
        </div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-2 max-h-96 overflow-y-auto"
        >
          {mockStudents
            .filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()))
            .map((student) => (
              <UserCard key={student.id} userData={student} />
            ))}
        </motion.div>
      </div>
    </div>
  );
};

export default ManageUsers;
