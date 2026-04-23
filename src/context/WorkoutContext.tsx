import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  collection, 
  onSnapshot, 
  query, 
  orderBy, 
  where, 
  addDoc, 
  deleteDoc, 
  doc, 
  updateDoc 
} from 'firebase/firestore';
import { db } from '../services/firebaseConfig';
import { useAuth } from './AuthContext';

export interface Workout {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight: number;
  date: number; // timestamp
}

interface WorkoutContextType {
  workouts: Workout[];
  loading: boolean;
  addWorkout: (w: Omit<Workout, 'id' | 'date'>) => Promise<void>;
  deleteWorkout: (id: string) => Promise<void>;
}

const WorkoutContext = createContext<WorkoutContextType>({
  workouts: [],
  loading: true,
  addWorkout: async () => {},
  deleteWorkout: async () => {},
});

export const useWorkout = () => useContext(WorkoutContext);

export const WorkoutProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setWorkouts([]);
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, 'workouts'), 
      where('userId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Workout)).sort((a, b) => b.date - a.date); // Sort locally to avoid composite index requirement
      
      setWorkouts(data);
      setLoading(false);
    }, (error) => {
      console.error("Firestore Error Fetching Workouts:", error);
      setLoading(false);
    });

    return unsubscribe;
  }, [user]);

  const addWorkout = async (w: Omit<Workout, 'id' | 'date'>) => {
    if (!user) throw new Error("User not authenticated");
    try {
      await addDoc(collection(db, 'workouts'), {
        ...w,
        userId: user.uid,
        date: Date.now(),
      });
    } catch (e) {
      console.error("Error adding workout:", e);
      throw e;
    }
  };

  const deleteWorkout = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'workouts', id));
    } catch (e) {
      console.error("Error deleting workout:", e);
      throw e;
    }
  };

  return (
    <WorkoutContext.Provider value={{ workouts, loading, addWorkout, deleteWorkout }}>
      {children}
    </WorkoutContext.Provider>
  );
};
