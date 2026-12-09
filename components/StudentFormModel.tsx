
"use client";

import { useEffect } from "react";
import { Modal, Form, Input, InputNumber, message } from "antd";
import type { Student } from "@/types/student";

interface Props {
  open: boolean;
  student: Student | null;
  onCancel: () => void;
  onSave: (student: Student) => void;
}

export default function StudentFormModel({
  open,
  student,
  onCancel,
  onSave,
}: Props) {
  const [form] = Form.useForm();

  useEffect(() => {
    if (open) {
      if (student) {
        form.setFieldsValue(student);
      } else {
        form.resetFields();
      }
    }
  }, [open, student, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      onSave({
        ...values,
        id: student ? student.id : Date.now(),
      });

      form.resetFields();
    } catch (error) {
      if (error instanceof Error) {
        message.error("Something went wrong. Please try again.");
      }
      // Validation errors are displayed by the form.
    }
  };

  return (
    <Modal
      title={student ? "Edit Student" : "Add Student"}
      open={open}
      onCancel={onCancel}
      onOk={handleSubmit}
      okText={student ? "Update" : "Create"}
      destroyOnHidden
    >
      <Form form={form} layout="vertical">
        <Form.Item
          label="Student Name"
          name="name"
          rules={[
            { required: true, message: "Please enter student name" },
            { min: 3, message: "Name must have at least 3 characters" },
          ]}
        >
          <Input placeholder="Enter student name" />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: "Please enter email" },
            { type: "email", message: "Enter a valid email" },
          ]}
        >
          <Input placeholder="Enter email address" />
        </Form.Item>

        <Form.Item
          label="Course"
          name="course"
          rules={[
            { required: true, message: "Please enter course" },
          ]}
        >
          <Input placeholder="Enter course" />
        </Form.Item>

        <Form.Item
          label="Age"
          name="age"
          rules={[
            { required: true, message: "Please enter age" },
            { type: "number", min: 16, max: 100, message: "Age must be between 16 and 100" },
          ]}
        >
          <InputNumber
            placeholder="Enter age"
            style={{ width: "100%" }}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}
