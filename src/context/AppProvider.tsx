'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { SessionProvider } from 'next-auth/react';
import { Toaster } from 'react-hot-toast';
import { FamilyMember } from '@/types';

interface AppContextType {
  selectedMember: FamilyMember | null;
  setSelectedMember: (member: FamilyMember | null) => void;
  familyMembers: FamilyMember[];
  setFamilyMembers: (members: FamilyMember[]) => void;
  refreshData: () => void;
  refreshKey: number;
}

const AppContext = createContext<AppContextType>({
  selectedMember: null,
  setSelectedMember: () => {},
  familyMembers: [],
  setFamilyMembers: () => {},
  refreshData: () => {},
  refreshKey: 0,
});

export const useApp = () => useContext(AppContext);

export default function AppProvider({ children }: { children: React.ReactNode }) {
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  const refreshData = useCallback(() => {
    setRefreshKey((prev) => prev + 1);
  }, []);

  return (
    <SessionProvider>
      <AppContext.Provider
        value={{
          selectedMember,
          setSelectedMember,
          familyMembers,
          setFamilyMembers,
          refreshData,
          refreshKey,
        }}
      >
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#fff',
              color: '#333',
              borderRadius: '16px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
              padding: '16px',
              fontSize: '14px',
            },
            success: {
              iconTheme: { primary: '#10b981', secondary: '#fff' },
            },
            error: {
              iconTheme: { primary: '#ef4444', secondary: '#fff' },
            },
          }}
        />
      </AppContext.Provider>
    </SessionProvider>
  );
}