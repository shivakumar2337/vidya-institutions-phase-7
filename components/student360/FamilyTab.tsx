"use client";

import { useState } from "react";
import Button from "../ui/Button";
import Card from "../ui/Card";
import Input from "../ui/Input";
import SectionTitle from "../ui/SectionTitle"

interface Props {
  student: any;
}

interface Props {
  student: any;
}

export default function FamilyTab({ student }: Props) {

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({

    fatherName: student.family?.fatherName ?? "",
    fatherOccupation: student.family?.fatherOccupation ?? "",
    fatherCompany: student.family?.fatherCompany ?? "",
    fatherPhone: student.family?.fatherPhone ?? "",
    fatherEmail: student.family?.fatherEmail ?? "",

    motherName: student.family?.motherName ?? "",
    motherOccupation: student.family?.motherOccupation ?? "",
    motherCompany: student.family?.motherCompany ?? "",
    motherPhone: student.family?.motherPhone ?? "",
    motherEmail: student.family?.motherEmail ?? "",

    guardianName: student.family?.guardianName ?? "",
    guardianRelation: student.family?.guardianRelation ?? "",
    guardianPhone: student.family?.guardianPhone ?? "",
    guardianEmail: student.family?.guardianEmail ?? "",

    siblingDetails: student.family?.siblingDetails ?? "",

    familyIncome:
      student.family?.familyIncome?.toString() ?? "",

  });

async function save() {

  setLoading(true);

  const res = await fetch(
    `/api/students/${student.id}/family`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    }
  );

  setLoading(false);

  if (res.ok) {
    alert("Family Information Saved Successfully.");
    location.reload();
  } else {
    alert("Unable to save.");
  }
}

  return (
    <Card
      title="Family Information"
      className="border-[#d9c6a5]"
    >
      <div className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-[#7A0019] focus:ring-2 focus:ring-[#7A0019]/20 outline-none">

        Father Name

        Mother Name

        Guardian

        Occupation

      </div>
    </Card>
  );
}