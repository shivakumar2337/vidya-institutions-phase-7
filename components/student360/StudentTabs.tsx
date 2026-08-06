"use client";

import { useState } from "react";

import OverviewTab from "./OverviewTab";
import PersonalTab from "./PersonalTab";
import ContactTab from "./ContactTab";
import FamilyTab from "./FamilyTab";
import MedicalTab from "./MedicalTab";
import EducationTab from "./EducationTab";
import DocumentsTab from "./DocumentsTab";

interface Props {
  student: any;
}

export default function StudentTabs({ student }: Props) {
  const [tab, setTab] = useState("overview");

  const tabs = [
    "overview",
    "personal",
    "contact",
    "family",
    "medical",
    "education",
    "documents",
    "attendance",
    "payments",
    "assignments",
    "certificates",
    "timeline",
  ];

  return (
    <>
      {/* Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`
              px-5
              py-3
              rounded-lg
              font-medium
              transition
              ${
                tab === t
                  ? "bg-blue-600 text-white shadow"
                  : "border bg-white hover:bg-blue-50"
              }
            `}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Existing Modules */}

      {tab === "overview" && (
        <OverviewTab student={student} />
      )}

      {tab === "personal" && (
        <PersonalTab student={student} />
      )}

      {tab === "contact" && (
        <ContactTab student={student} />
      )}

      {tab === "family" && (
        <FamilyTab student={student} />
      )}

      {tab === "medical" && (
        <MedicalTab student={student} />
      )}

      {tab === "education" && (
        <EducationTab student={student} />
      )}

      {tab === "documents" && (
        <DocumentsTab student={student} />
      )}

      {/* Coming Soon Modules */}

      {![
        "overview",
        "personal",
        "contact",
        "family",
        "medical",
        "education",
        "documents",
      ].includes(tab) && (
        <div className="rounded-xl bg-blue-600 p-6 text-center text-white shadow-md">
          <h2 className="text-2xl font-bold">
            {tab.toUpperCase()}
          </h2>

          <p className="mt-2">
            This module will be implemented in the next phase.
          </p>
        </div>
      )}
    </>
  );
}