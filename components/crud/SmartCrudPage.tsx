"use client";

import { ReactNode } from "react";

interface SmartCrudPageProps {
  title: string;
  toolbar: ReactNode;
  table: ReactNode;
  pagination?: ReactNode;
}

export default function SmartCrudPage({
  title,
  toolbar,
  table,
  pagination,
}: SmartCrudPageProps) {
  return (
    <div className="space-y-6">

      <h1 className="text-2xl font-bold">

        {title}

      </h1>

      {toolbar}

      {table}

      {pagination}

    </div>
  );
}