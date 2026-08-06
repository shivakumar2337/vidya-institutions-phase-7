"use client";

import {
  DashboardCard,
  DashboardGrid,
} from "@/components/dashboard";

export default function DashboardPage() {
  return (
    <div className="space-y-8">

      <h1 className="text-3xl font-bold">

        Dashboard

      </h1>

      <DashboardGrid>

        <DashboardCard
          title="Students"
          value={325}
          subtitle="+18 this month"
        />

        <DashboardCard
          title="Courses"
          value={42}
        />

        <DashboardCard
          title="Trainers"
          value={18}
        />

        <DashboardCard
          title="Revenue"
          value="₹12,45,000"
        />

      </DashboardGrid>

    </div>
  );
}