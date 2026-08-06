"use client";

import { Button, Card, Input } from "@/components/ui";

export default function StudentForm() {
  return (
    <Card title="Student Information">

      <div className="grid grid-cols-2 gap-4">

        <Input
          label="Student Name"
          placeholder="Student Name"
        />

        <Input
          label="Email"
          placeholder="Email"
        />

        <Input
          label="Phone"
          placeholder="Phone"
        />

      </div>

      <div className="mt-6">

        <Button>

          Save Student

        </Button>

      </div>

    </Card>
  );
}