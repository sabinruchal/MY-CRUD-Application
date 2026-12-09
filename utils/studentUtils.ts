
import type { Student } from "@/types/student";

export function getStudentStats(students: Student[]) {
  const totalStudents = students.length;

  const totalCourses = new Set(
    students.map((student) => student.course)
  ).size;

  const averageAge =
    students.length > 0
      ? Math.round(
          students.reduce((total, student) => total + student.age, 0) /
            students.length
        )
      : 0;

  return {
    totalStudents,
    totalCourses,
    averageAge,
  };
}

export function searchStudents(
  students: Student[],
  searchText: string
) {
  const search = searchText.toLowerCase();

  return students.filter(
    (student) =>
      student.name.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search) ||
      student.course.toLowerCase().includes(search)
  );
}
