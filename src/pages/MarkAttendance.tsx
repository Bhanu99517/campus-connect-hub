import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Camera, User, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';

export const MarkAttendance: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'student' | 'self'>('student');
  const [prefix, setPrefix] = useState('23210');
  const [branch, setBranch] = useState('EC');
  const [rollNo, setRollNo] = useState('');
  const [studentName, setStudentName] = useState('');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Mock student lookup
  const lookupStudent = (roll: string) => {
    if (roll === '001') return 'JOHN DOE';
    if (roll === '038') return 'G.BHANU PRAKASH';
    if (roll === '010') return 'RAVI KUMAR';
    return '';
  };

  useEffect(() => {
    if (rollNo.length === 3) {
      const name = lookupStudent(rollNo);
      setStudentName(name);
      if (name) {
        startCamera();
      }
    } else {
      setStudentName('');
      stopCamera();
    }
  }, [rollNo]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsCameraActive(true);
      }
    } catch (error) {
      console.error('Camera access denied:', error);
      toast({
        title: "Camera Access Required",
        description: "Please allow camera access to mark attendance.",
        variant: "destructive",
      });
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
      setIsCameraActive(false);
    }
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const handleMarkAttendance = () => {
    if (!studentName) {
      toast({
        title: "Student Not Found",
        description: "Please enter a valid roll number.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Attendance Marked",
      description: `Successfully marked attendance for ${studentName}.`,
    });
    
    setRollNo('');
    setStudentName('');
    stopCamera();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Tabs */}
      <div className="flex bg-slate-800/50 rounded-xl p-1 border border-slate-700/50">
        <button
          onClick={() => setActiveTab('student')}
          className={`flex-1 py-3 px-4 rounded-lg font-medium text-sm transition-all ${
            activeTab === 'student'
              ? 'bg-primary text-white'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Mark for Student
        </button>
        <button
          onClick={() => setActiveTab('self')}
          className={`flex-1 py-3 px-4 rounded-lg font-medium text-sm transition-all ${
            activeTab === 'self'
              ? 'bg-primary text-white'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Mark My Attendance
        </button>
      </div>

      {/* Student Identification */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">Student Identification</h2>
        
        <div className="bg-slate-700/50 rounded-xl p-4 mb-4">
          <div className="flex items-center gap-2 text-white font-mono text-lg">
            <Select value={prefix} onValueChange={setPrefix}>
              <SelectTrigger className="w-24 bg-transparent border-none text-white text-lg p-0 h-auto">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="23210">23210</SelectItem>
                <SelectItem value="23211">23211</SelectItem>
                <SelectItem value="22210">22210</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-slate-500">/</span>
            <Select value={branch} onValueChange={setBranch}>
              <SelectTrigger className="w-16 bg-transparent border-none text-white text-lg p-0 h-auto">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="EC">EC</SelectItem>
                <SelectItem value="CS">CS</SelectItem>
                <SelectItem value="ME">ME</SelectItem>
                <SelectItem value="EE">EE</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-slate-500">/</span>
            <Input
              type="text"
              placeholder="001"
              value={rollNo}
              onChange={(e) => setRollNo(e.target.value.replace(/\D/g, '').slice(0, 3))}
              className="w-16 bg-transparent border-none text-white text-lg p-0 h-auto placeholder:text-slate-500"
            />
          </div>
        </div>

        <p className="text-sm text-slate-400 mb-6">
          Select Prefix & Branch, then type Roll No. The student's name will appear below.
        </p>

        {studentName && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl mb-4"
          >
            <User className="w-5 h-5 text-emerald-400" />
            <span className="text-emerald-400 font-semibold">{studentName}</span>
          </motion.div>
        )}

        <Button
          onClick={handleMarkAttendance}
          disabled={!studentName}
          className="w-full h-12 bg-transparent border border-slate-600 text-slate-400 hover:bg-slate-700/50 disabled:opacity-50"
        >
          Mark Attendance
        </Button>
      </div>

      {/* Camera Section */}
      <div className="flex flex-col items-center">
        <div className="relative w-64 h-64 rounded-full bg-gradient-to-b from-slate-700/50 to-slate-800/50 overflow-hidden flex items-center justify-center">
          {isCameraActive ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover scale-x-[-1]"
            />
          ) : (
            <div className="flex flex-col items-center justify-center">
              <div className="w-20 h-20 rounded-xl bg-slate-700 border border-slate-600 flex items-center justify-center mb-2">
                <GraduationCap className="w-10 h-10 text-primary" />
              </div>
              <span className="text-primary font-semibold">Mira</span>
              <span className="text-xs text-slate-500">ATTENDANCE</span>
            </div>
          )}
          
          {/* Camera frame overlay */}
          <div className="absolute inset-0 border-4 border-primary/30 rounded-full pointer-events-none" />
        </div>
        
        <p className="text-slate-500 text-sm mt-4">
          {isCameraActive ? 'Look at the camera and blink to verify' : 'Camera will activate after user selection.'}
        </p>
      </div>
    </div>
  );
};

export default MarkAttendance;
