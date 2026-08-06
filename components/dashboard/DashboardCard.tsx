import { Card } from "../ui";

interface DashboardCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
}

export default function DashboardCard({
  title,
  value,
  subtitle,
}: DashboardCardProps) {
  return (
    <Card>
      <div className="space-y-2">

        <p className="text-sm text-gray-500">

          {title}

        </p>

        <h2 className="text-3xl font-bold">

          {value}

        </h2>

        {subtitle && (

          <p className="text-sm text-green-600">

            {subtitle}

          </p>

        )}

      </div>
    </Card>
  );
}