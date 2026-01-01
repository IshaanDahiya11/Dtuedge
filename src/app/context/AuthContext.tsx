import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  enrolledCourses: string[];
  courseProgress: { [courseId: string]: number };
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => void;
  logout: () => void;
  enrollInCourse: (courseId: string) => void;
  updateProgress: (courseId: string, progress: number) => void;
  isEnrolled: (courseId: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string) => {
    // Mock login - in real app, this would validate credentials
    const mockUser: User = {
      id: '1',
      name: 'Rahul Sharma',
      email: email,
      enrolledCourses: ['1', '2', '3'],
      courseProgress: {
        '1': 65,
        '2': 30,
        '3': 80,
      },
    };
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  const enrollInCourse = (courseId: string) => {
    if (!user) return;
    
    if (!user.enrolledCourses.includes(courseId)) {
      setUser({
        ...user,
        enrolledCourses: [...user.enrolledCourses, courseId],
        courseProgress: {
          ...user.courseProgress,
          [courseId]: 0,
        },
      });
    }
  };

  const updateProgress = (courseId: string, progress: number) => {
    if (!user) return;

    setUser({
      ...user,
      courseProgress: {
        ...user.courseProgress,
        [courseId]: progress,
      },
    });
  };

  const isEnrolled = (courseId: string) => {
    return user?.enrolledCourses.includes(courseId) || false;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        enrollInCourse,
        updateProgress,
        isEnrolled,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
