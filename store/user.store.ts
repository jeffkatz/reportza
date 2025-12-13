import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserState {
    hasCompletedOnboarding: boolean;
    completeOnboarding: () => void;
    // Add more user fields as needed
}

export const useUserStore = create<UserState>()(
    persist(
        (set) => ({
            hasCompletedOnboarding: false,
            completeOnboarding: () => set({ hasCompletedOnboarding: true }),
        }),
        {
            name: 'user-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
