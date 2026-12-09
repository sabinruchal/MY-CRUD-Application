
import { useState, useEffect } from "react";
import type { Student } from "@/types/student";

const initialStudents: Student[] = [
  {
    id: 1,
    name: "Sabin Ruchal",
    email: "sabin@gmail.com",
    course: "Computer Science",
    age: 22,
  },
  {
    id: 2,
    name: "Anita Thapa",
    email: "anita@gmail.com",
    course: "Information Technology",
    age: 21,
  },
  {
    id: 3,
    name: "Suman Karki",
    email: "suman@gmail.com",
    course: "Software Engineering",
    age: 23,
  },
];

export function useStudents() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load students from Local Storage
  useEffect(() => {
    try {
      const savedStudents = localStorage.getItem("students");

      if (savedStudents) {
        setStudents(JSON.parse(savedStudents));
      }
    } catch (error) {
      console.error("Unable to load students:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save students to Local Storage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("students", JSON.stringify(students));
    }
  }, [students, isLoaded]);

  // Add student
  const addStudent = (student: Student) => {
    setStudents((prev) => {
      const newId =
        prev.length > 0
          ? Math.max(...prev.map((s) => s.id)) + 1
          : 1;

      return [...prev, { ...student, id: newId }];
    });
  };

  // Update student
  const updateStudent = (student: Student) => {
    setStudents((prev) =>
      prev.map((item) =>
        item.id === student.id ? student : item
      )
    );
  };

  // Delete student
  const deleteStudent = (id: number) => {
    setStudents((prev) =>
      prev.filter((student) => student.id !== id)
    );
  };

  return {
    students,
    addStudent,
    updateStudent,
    deleteStudent,
  };
}
