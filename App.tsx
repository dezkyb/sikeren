import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { LecturerCard } from './components/LecturerCard';
import { TaskModal } from './components/LecturerModal';
import { ChatModal } from './components/ChatModal';
import { WelcomeModal } from './components/WelcomeModal';
import { AddLecturerModal } from './components/AddCourseModal';
import { LecturerCoursesModal } from './components/LecturerCoursesModal';
import { ConfirmationModal } from './components/ConfirmationModal';
import { LECTURERS_DATA, WEEKLY_SCHEDULE, DAYS, ASSIGNMENTS_DATA } from './constants';
// FIX: Import ScheduleEntry to be used for typing the schedule state.
import { Lecturer, LecturerStatus, User, Assignment, UserRole, ScheduledLecturer, ScheduleEntry } from './types';


// --- Main App Component ---
const MOTIVATIONAL_QUOTES = [
    "Pendidikan adalah senjata paling ampuh yang bisa kamu gunakan untuk mengubah dunia. - Nelson Mandela",
    "Masa depan adalah milik mereka yang menyiapkan hari ini. - Malcolm X",
    "Satu-satunya batasan untuk meraih mimpi kita adalah keragu-raguan kita akan hari ini. - Franklin D. Roosevelt",
    "Teruslah belajar, karena hidup tak pernah berhenti mengajarkan.",
    "Jangan takut berjalan lambat, takutlah jika hanya berdiri diam."
];

// FIX: Define the missing AppProps interface
interface AppProps {
  onLogout: () => void;
  user: User;
}

const App: React.FC<AppProps> = ({ onLogout, user }) => {
  const [lecturers, setLecturers] = useState<Lecturer[]>(() => {
    try {
      const saved = localStorage.getItem('sikerendata_lecturers');
      // FIX: Add type assertion to ensure the value from localStorage is correctly typed.
      return saved ? JSON.parse(saved) as Lecturer[] : LECTURERS_DATA;
    } catch { return LECTURERS_DATA; }
  });

  // FIX: Explicitly type the schedule state to prevent 'unknown' type errors.
  const [schedule, setSchedule] = useState<{ [key: string]: ScheduleEntry[] }>(() => {
    try {
        const saved = localStorage.getItem('sikerendata_schedule');
        // FIX for lines 151 and 172: Add type assertion to ensure the value from localStorage is correctly typed.
        // This prevents TypeScript from inferring the state as 'unknown' when using Object.entries.
        return saved ? JSON.parse(saved) as { [key: string]: ScheduleEntry[] } : WEEKLY_SCHEDULE;
    } catch { return WEEKLY_SCHEDULE; }
  });
  
  const [assignments, setAssignments] = useState<{ [key: number]: Assignment[] }>(() => {
    try {
        const saved = localStorage.getItem('sikerendata_assignments');
        // FIX: Add explicit type and assertion to ensure the value from localStorage is correctly typed for better type safety.
        return saved ? JSON.parse(saved) as { [key: number]: Assignment[] } : ASSIGNMENTS_DATA;
    } catch { return ASSIGNMENTS_DATA; }
  });

  const [taskLecturer, setTaskLecturer] = useState<Lecturer | null>(null);
  const [chattingWith, setChattingWith] = useState<Lecturer | null>(null);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [isAddLecturerModalOpen, setIsAddLecturerModalOpen] = useState(false);
  const [selectedLecturerName, setSelectedLecturerName] = useState<string | null>(null);
  
  const [showWelcome, setShowWelcome] = useState(true);
  const [quote, setQuote] = useState('');
  const [isDeleteMode, setIsDeleteMode] = useState(false);
  const [lecturerToDelete, setLecturerToDelete] = useState<string | null>(null);

  useEffect(() => {
    setQuote(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
    const timer = setTimeout(() => setShowWelcome(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => { localStorage.setItem('sikerendata_lecturers', JSON.stringify(lecturers)); }, [lecturers]);
  useEffect(() => { localStorage.setItem('sikerendata_schedule', JSON.stringify(schedule)); }, [schedule]);
  useEffect(() => { localStorage.setItem('sikerendata_assignments', JSON.stringify(assignments)); }, [assignments]);

  const handleViewTasks = (lecturer: Lecturer) => setTaskLecturer(lecturer);
  const handleCloseTaskModal = () => setTaskLecturer(null);
  const handleOpenChat = (lecturer: Lecturer) => setChattingWith(lecturer);
  const handleCloseChat = () => setChattingWith(null);
  const handleOpenLecturerModal = (name: string) => setSelectedLecturerName(name);
  const handleCloseLecturerModal = () => setSelectedLecturerName(null);

  const handleStatusChange = (lecturerId: number, newStatus: LecturerStatus) => {
    setLecturers(current => current.map(l => l.id === lecturerId ? { ...l, status: newStatus } : l));
  };
  
  const handleContactInfoChange = (lecturerId: number, newEmail: string, newPhone: string) => {
    const lecturerToUpdate = lecturers.find(l => l.id === lecturerId);
    if (!lecturerToUpdate) return;
    
    // Update contact info for all entries of the same lecturer
    setLecturers(current => current.map(l =>
        l.name === lecturerToUpdate.name ? { ...l, email: newEmail, phone: newPhone } : l
    ));
  };

  const handlePhotoChange = (lecturerName: string, newPhotoUrl: string) => {
    setLecturers(current =>
        current.map(l =>
            l.name === lecturerName ? { ...l, photoUrl: newPhotoUrl } : l
        )
    );
  };

  const handleAssignmentsUpdate = (lecturerId: number, newAssignments: Assignment[]) => {
    setAssignments(current => ({
      ...current,
      [lecturerId]: newAssignments
    }));
  };

  const handleAddLecturer = (courseData: { name: string; title: string; day: string; time: string; room: string }) => {
    // Check if we are un-archiving a lecturer by re-adding them
    const existingArchivedLecturer = lecturers.find(l => l.name === courseData.name && l.isArchived);
    if(existingArchivedLecturer) {
       // Un-archive all entries for this lecturer
       setLecturers(current => current.map(l => l.name === courseData.name ? {...l, isArchived: false} : l));
    }


    const newLecturerId = Math.max(...lecturers.map(l => l.id), 0) + 1;
    const existingLecturer = lecturers.find(l => l.name === courseData.name);

    const newLecturer: Lecturer = {
        id: newLecturerId,
        name: courseData.name,
        title: courseData.title,
        photoUrl: existingLecturer?.photoUrl || `https://picsum.photos/seed/${newLecturerId}/200/200`,
        status: LecturerStatus.Available,
        email: existingLecturer?.email || `${courseData.name.toLowerCase().split(' ').join('.')}@unsri.ac.id`,
        phone: existingLecturer?.phone || 'N/A',
        isArchived: false,
    };

    const newScheduleEntry = {
        lecturerId: newLecturerId,
        time: courseData.time,
        room: courseData.room,
    };

    setLecturers(current => [...current, newLecturer]);
    setSchedule(current => {
        const daySchedule = current[courseData.day] || [];
        return {
            ...current,
            [courseData.day]: [...daySchedule, newScheduleEntry]
        };
    });
};

  const handleCourseUpdate = (updatedLecturer: Lecturer, newDay: string, newTime: string, newRoom: string) => {
    // Update lecturer info (like title, status)
    setLecturers(current => current.map(l => l.id === updatedLecturer.id ? updatedLecturer : l));

    // Update schedule info using a fully immutable approach
    setSchedule(current => {
      // First, create a schedule with the old entry removed everywhere.
      const scheduleWithoutOldEntry = Object.fromEntries(
          Object.entries(current).map(([day, entries]) => [
              day,
              // FIX: Cast `entries` to `ScheduleEntry[]` because TypeScript infers it as `unknown`.
              (entries as ScheduleEntry[]).filter(entry => entry.lecturerId !== updatedLecturer.id)
          ])
      );
      
      // Now, add the new/updated entry to the correct day.
      const updatedDaySchedule = scheduleWithoutOldEntry[newDay] || [];
      return {
          ...scheduleWithoutOldEntry,
          [newDay]: [...updatedDaySchedule, { lecturerId: updatedLecturer.id, time: newTime, room: newRoom }]
      };
    });
  };

  const handleCourseDelete = (lecturerIdToDelete: number) => {
    setLecturers(current => current.filter(l => l.id !== lecturerIdToDelete));
    
    // Update schedule using a fully immutable approach to ensure re-render
    setSchedule(current => {
        const newSchedule = Object.fromEntries(
            Object.entries(current).map(([day, entries]) => [
                day,
                // FIX: Cast `entries` to `ScheduleEntry[]` because TypeScript infers it as `unknown`.
                (entries as ScheduleEntry[]).filter(entry => entry.lecturerId !== lecturerIdToDelete)
            ])
        );
        return newSchedule;
    });
  };
  
  const handleDeleteLecturerClick = (lecturerName: string) => {
    setLecturerToDelete(lecturerName);
  };

  const confirmDeleteLecturer = () => {
    if (!lecturerToDelete) return;

    // This is a non-destructive "soft delete" or "archive".
    // It marks the lecturer so they don't appear in the "add" list,
    // but all their historical data remains for viewing.
    setLecturers(current =>
        current.map(l =>
            l.name === lecturerToDelete ? { ...l, isArchived: true } : l
        )
    );
    setLecturerToDelete(null); // Close modal
  };


  const getScheduledLecturers = (): ScheduledLecturer[] => {
    if (!selectedDay) return [];
    const scheduleForDay = schedule[selectedDay] || [];
    return scheduleForDay.map(scheduleEntry => {
        const lecturer = lecturers.find(l => l.id === scheduleEntry.lecturerId);
        if (!lecturer || lecturer.isArchived) return null;
        return { ...lecturer, time: scheduleEntry.time, room: scheduleEntry.room };
    }).filter((l): l is ScheduledLecturer => l !== null);
  };
  
  const scheduledLecturers = getScheduledLecturers();
  const uniqueLecturerNames = [...new Set(lecturers.filter(l => !l.isArchived).map(l => l.name))].sort();


  return (
    <>
      <WelcomeModal isVisible={showWelcome} fullName={user.fullName} quote={quote} />
      <div 
        className={`min-h-screen bg-gray-100 flex flex-col transition-filter duration-500`}
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d1d5db' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          backgroundRepeat: 'repeat',
        }}
      >
        <Header onLogout={onLogout} />
        <main className="container mx-auto p-4 md:p-8 flex-grow">
          
          <div className="mb-6 flex flex-wrap justify-center gap-2">
            {DAYS.map(day => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-300 ${
                  selectedDay === day 
                  ? 'bg-unsri-dark-blue text-white shadow-lg' 
                  : 'bg-white text-unsri-dark-blue hover:bg-unsri-yellow/50'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-6 border-b-4 border-unsri-yellow pb-3">
                <h2 className="text-2xl md:text-3xl font-bold text-unsri-dark-blue">
                  Jadwal {selectedDay ? `Hari ${selectedDay}`: 'Dosen'}
                </h2>
                {user.role === UserRole.Admin && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsAddLecturerModalOpen(true)}
                      disabled={isDeleteMode}
                      className="bg-unsri-dark-blue text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 transition-colors text-sm disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      + Tambah Dosen
                    </button>
                    <button
                      onClick={() => setIsDeleteMode(prev => !prev)}
                      className={`font-bold py-2 px-4 rounded-lg transition-colors text-sm ${
                          isDeleteMode 
                          ? 'bg-red-600 text-white hover:bg-red-700' 
                          : 'bg-red-100 text-red-700 hover:bg-red-200'
                      }`}
                    >
                      {isDeleteMode ? 'Batal Hapus' : 'Hapus Dosen'}
                    </button>
                  </div>
                )}
              </div>
              
              {!selectedDay ? (
                <div className="text-center py-10">
                  <p className="text-gray-500">Pilih hari untuk melihat jadwal.</p>
                </div>
              ) : scheduledLecturers.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                  {scheduledLecturers.map((scheduledLecturer) => (
                    <LecturerCard
                      key={`${scheduledLecturer.id}-${selectedDay}`}
                      lecturer={scheduledLecturer}
                      isDeleteMode={isDeleteMode}
                      onClick={() => {
                          if (isDeleteMode) {
                              handleDeleteLecturerClick(scheduledLecturer.name);
                          } else {
                              handleOpenLecturerModal(scheduledLecturer.name);
                          }
                      }}
                    />
                  ))}
                </div>
              ) : (
                 <div className="text-center py-10">
                  <p className="text-gray-500">Tidak ada jadwal untuk hari {selectedDay}.</p>
                </div>
              )}
          </div>
        </main>

        <LecturerCoursesModal
          lecturerName={selectedLecturerName}
          allLecturers={lecturers}
          allSchedule={schedule}
          userRole={user.role}
          onClose={handleCloseLecturerModal}
          onViewTasks={handleViewTasks}
          onOpenChat={handleOpenChat}
          onStatusChange={handleStatusChange}
          onContactInfoChange={handleContactInfoChange}
          onPhotoChange={handlePhotoChange}
          onCourseAdd={handleAddLecturer}
          onCourseUpdate={handleCourseUpdate}
          onCourseDelete={handleCourseDelete}
        />

        <TaskModal 
          lecturer={taskLecturer} 
          assignments={taskLecturer ? assignments[taskLecturer.id] || [] : []}
          onClose={handleCloseTaskModal} 
          onAssignmentsUpdate={handleAssignmentsUpdate}
          userRole={user.role}
        />
        <ChatModal 
          lecturer={chattingWith} 
          onClose={handleCloseChat} 
          userRole={user.role}
          onContactInfoChange={handleContactInfoChange}
        />
        <AddLecturerModal 
          isOpen={isAddLecturerModalOpen} 
          onClose={() => setIsAddLecturerModalOpen(false)} 
          onAddLecturer={handleAddLecturer} 
          selectedDay={selectedDay}
          lecturerNames={uniqueLecturerNames}
        />
        <ConfirmationModal
            isOpen={!!lecturerToDelete}
            onClose={() => setLecturerToDelete(null)}
            onConfirm={confirmDeleteLecturer}
            title="Konfirmasi Hapus Dosen"
            message={`Anda yakin ingin menghapus ${lecturerToDelete}? Dosen ini akan dihapus dari daftar pilihan, namun jadwal dan tugas yang sudah ada tidak akan terpengaruh.`}
            confirmText="Ya, Hapus"
        />
         <footer className="text-center py-4">
          <p className="text-gray-500 text-sm">&copy; {new Date().getFullYear()} Fakultas Ilmu Komputer - Universitas Sriwijaya. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
};

export default App;
