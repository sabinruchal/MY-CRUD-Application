
import { Card, Typography } from "antd";

type DashboardCardsProps = {
  totalStudents: number;
  totalCourses: number;
  averageAge: number;
};

export default function DashboardCards({
  totalStudents,
  totalCourses,
  averageAge,
}: DashboardCardsProps) {
  return (
    <div className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
      <Card>
        <Typography.Text type="secondary">
          Total Students
        </Typography.Text>
        <Typography.Title level={2}>
          {totalStudents}
        </Typography.Title>
      </Card>

      <Card>
        <Typography.Text type="secondary">
          Total Courses
        </Typography.Text>
        <Typography.Title level={2}>
          {totalCourses}
        </Typography.Title>
      </Card>

      <Card>
        <Typography.Text type="secondary">
          Average Age
        </Typography.Text>
        <Typography.Title level={2}>
          {averageAge}
        </Typography.Title>
      </Card>
    </div>
  );
}
