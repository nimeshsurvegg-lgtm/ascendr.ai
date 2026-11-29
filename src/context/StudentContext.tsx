import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { StudentProfile } from '../../server/types';
import { api } from '../services/api';

interface StudentContextType {
  student: StudentProfile | null;
  loading: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOnboarded: boolean;
  refreshStudent: () => Promise<void>;
  updateProfile: (updates: Partial<StudentProfile>) => Promise<void>;
  switchPersona: (personaId: string) => Promise<void>;
  celebrate: (message?: string) => void;
  toastMessage: string | null;
  startOnboardingJourney: () => void;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export const StudentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [student, setStudent] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTabState] = useState<string>(() => {
    const onboarded = localStorage.getItem('ascendr_onboarded') === 'true';
    if (!onboarded) return 'landing';
    return localStorage.getItem('ascendr_active_tab') || 'landing';
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const setActiveTab = (tab: string) => {
    setActiveTabState(tab);
    localStorage.setItem('ascendr_active_tab', tab);
  };

  const isOnboarded = Boolean(student?.isOnboarded || localStorage.getItem('ascendr_onboarded') === 'true');

  const startOnboardingJourney = () => {
    setActiveTab('onboarding');
  };

  const fetchStudent = async () => {
    try {
      setLoading(true);
      const data = await api.getStudent();
      setStudent(data);
    } catch (err) {
      console.error('Failed to load student profile:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudent();
  }, []);

  const updateProfile = async (updates: Partial<StudentProfile>) => {
    try {
      const updated = await api.updateStudent(updates);
      setStudent(updated);
      celebrate('Profile updated successfully!');
    } catch (err) {
      console.error('Failed to update profile:', err);
    }
  };

  const switchPersona = async (personaId: string) => {
    try {
      setLoading(true);
      const res = await api.switchPersona(personaId);
      if (res.student) {
        setStudent(res.student);
        celebrate(`Active Persona: ${res.student.name} (${res.student.branch})`);
      }
    } catch (err) {
      console.error('Failed to switch persona:', err);
    } finally {
      setLoading(false);
    }
  };

  const celebrate = (message?: string) => {
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#10b981', '#8b5cf6', '#f59e0b', '#06b6d4']
      });
    } catch (e) {
      // safe fallback
    }

    if (message) {
      setToastMessage(message);
      setTimeout(() => setToastMessage(null), 3500);
    }
  };

  return (
    <StudentContext.Provider
      value={{
        student,
        loading,
        activeTab,
        setActiveTab,
        isOnboarded,
        refreshStudent: fetchStudent,
        updateProfile,
        switchPersona,
        celebrate,
        toastMessage,
        startOnboardingJourney
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};

export const useStudent = () => {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudent must be used within a StudentProvider');
  }
  return context;
};
