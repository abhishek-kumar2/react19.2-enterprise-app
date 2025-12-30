import { Card, Typography } from 'antd';

const { Title } = Typography;

export default function DashboardPage() {
  return (
    <Card>
      <Title level={2}>Dashboard</Title>
      <p>Welcome to the enterprise dashboard.</p>
    </Card>
  );
}
