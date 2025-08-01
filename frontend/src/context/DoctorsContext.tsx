// import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
// import { Doctor } from '../types/Doctor'
// import doctorsData from '../data/doctors.json'

// type DoctorsContextType = {
//   doctors: Doctor[]
// }

// const DoctorsContext = createContext<DoctorsContextType>({ doctors: [] })

// export const useDoctors = () => useContext(DoctorsContext)

// export const DoctorsProvider = ({ children }: { children: ReactNode }) => {
//   const [doctors, setDoctors] = useState<Doctor[]>([])

//   useEffect(() => {
//     setDoctors(doctorsData as Doctor[])
//   }, [])

//   return (
//     <DoctorsContext.Provider value={{ doctors }}>
//       {children}
//     </DoctorsContext.Provider>
//   )
// }
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useMemo,
} from 'react';
import { Doctor } from '../types/Doctor';
import doctorsData from '../data/doctors.json';

type DoctorsContextType = {
  doctors: Doctor[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filteredDoctors: Doctor[];
};

const DoctorsContext = createContext<DoctorsContextType>({
  doctors: [],
  searchQuery: '',
  setSearchQuery: () => {},
  filteredDoctors: [],
});

export const useDoctors = () => useContext(DoctorsContext);

export const DoctorsProvider = ({ children }: { children: ReactNode }) => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    setDoctors(doctorsData as Doctor[]);
  }, []);

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doc) => {
      const lower = searchQuery.toLowerCase();
      return (
        doc.name.toLowerCase().includes(lower) ||
        doc.specialization.toLowerCase().includes(lower)
      );
    });
  }, [doctors, searchQuery]);

  return (
    <DoctorsContext.Provider
      value={{
        doctors,
        searchQuery,
        setSearchQuery,
        filteredDoctors,
      }}
    >
      {children}
    </DoctorsContext.Provider>
  );
};
