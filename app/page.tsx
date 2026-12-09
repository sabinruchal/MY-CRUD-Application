
"use client";

import { useState } from "react";
import { Button, Card, Typography, message } from "antd";
import { PlusOutlined, TeamOutlined } from "@ant-design/icons";

import StudentTable from "@/components/StudentTable";
import StudentFormModel from "@/components/StudentFormModel";
import DashboardCards from "@/components/DashboardCards";
import SearchBar from "@/components/SearchBar";

import type { Student } from "@/types/student";
import { getStudentStats, searchStudents } from "@/utils/studentUtils";
import { useStudents } from "@/hooks/useStudents";

export default function Home() {
  const {
    students,
    addStudent,
    updateStudent,
    deleteStudent,
  } = useStudents();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const [messageApi, contextHolder] = message.useMessage();

  // Dashboard statistics
  const { totalStudents, totalCourses, averageAge } =
    getStudentStats(students);

  // Filter students
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchText.toLowerCase()) ||
    student.email.toLowerCase().includes(searchText.toLowerCase()) ||
    student.course.toLowerCase().includes(searchText.toLowerCase())
  );

  // CREATE and UPDATE
  const handleSave = (student: Student) => {
    if (selectedStudent) {
      updateStudent(student);
      messageApi.success("Student updated successfully!");
    } else {
      addStudent(student);
      messageApi.success("Student added successfully!");
    }

    setIsModalOpen(false);
    setSelectedStudent(null);
  };

  // EDIT
  const handleEdit = (student: Student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  // DELETE
  const handleDelete = (id: number) => {
    deleteStudent(id);
    messageApi.success("Student deleted successfully!");
  };

  // OPEN CREATE MODAL
  const handleAdd = () => {
    setSelectedStudent(null);
    setIsModalOpen(true);
  };

  // CLOSE MODAL
  const handleCancel = () => {
    setIsModalOpen(false);
    setSelectedStudent(null);
  };

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 md:px-10 md:py-12">
      {contextHolder}

      <Card className="mx-auto max-w-6xl rounded-xl shadow-sm">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Typography.Title level={2}>
              <TeamOutlined /> Student Management
            </Typography.Title>

            <Typography.Text type="secondary">
              Manage your student records easily.
            </Typography.Text>
          </div>

          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAdd}
            size="large"
          >
            Add Student
          </Button>
        </div>

        {/* Dashboard */}
        <DashboardCards
          totalStudents={totalStudents}
          totalCourses={totalCourses}
          averageAge={averageAge}
        />

        {/* Search */}
        <SearchBar
          searchText={searchText}
          onSearchChange={setSearchText}
        />

        {/* Student Table */}
        <StudentTable
          students={filteredStudents}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {/* Student Form */}
        <StudentFormModel
          open={isModalOpen}
          student={selectedStudent}
          onCancel={handleCancel}
          onSave={handleSave}
        />
      </Card>
    </main>
  );
}
