"use client";

import { useState } from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Select from "../ui/Select";
import SectionTitle from "../ui/SectionTitle";

interface Props {
  student: any;
}

export default function PersonalTab({ student }: Props) {
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    firstName: student.personal?.firstName ?? student.user?.name ?? "",
    lastName: student.personal?.lastName ?? "",

    gender: student.personal?.gender ?? "",
    dob: student.personal?.dob
      ? new Date(student.personal.dob).toISOString().split("T")[0]
      : "",

    nationality: student.personal?.nationality ?? "",
    religion: student.personal?.religion ?? "",
    motherTongue: student.personal?.motherTongue ?? "",
    maritalStatus: student.personal?.maritalStatus ?? "",

    aadhaarNo: student.personal?.aadhaarNo ?? "",
    panNo: student.personal?.panNo ?? "",
    passportNo: student.personal?.passportNo ?? "",
    voterId: student.personal?.voterId ?? "",
    drivingLicense: student.personal?.drivingLicense ?? "",

    bloodGroup: student.personal?.bloodGroup ?? "",
    height: student.personal?.height ?? "",
    weight: student.personal?.weight ?? "",
    identificationMarks:
      student.personal?.identificationMarks ?? "",
  });

  function validateForm() {
    const newErrors: Record<string, string> = {};

    if (
      form.aadhaarNo &&
      !/^\d{12}$/.test(form.aadhaarNo)
    ) {
      newErrors.aadhaarNo =
        "Aadhaar must contain exactly 12 digits.";
    }

    if (
      form.panNo &&
      !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(form.panNo)
    ) {
      newErrors.panNo =
        "Invalid PAN Number.";
    }

    if (
      form.passportNo &&
      !/^[A-Z][0-9]{7}$/.test(form.passportNo)
    ) {
      newErrors.passportNo =
        "Invalid Passport Number.";
    }

    if (
      form.height &&
      Number(form.height) <= 0
    ) {
      newErrors.height =
        "Height must be greater than zero.";
    }

    if (
      form.weight &&
      Number(form.weight) <= 0
    ) {
      newErrors.weight =
        "Weight must be greater than zero.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function save() {
    if (!validateForm()) return;

    setLoading(true);

    const res = await fetch(
      `/api/students/${student.id}/personal`,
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
      alert("Personal Information Saved Successfully.");
      location.reload();
    } else {
      alert("Unable to save.");
    }
  }

  return (
    <Card className="border-[#D9C6A5]">

      <SectionTitle
        title="Personal Information"
        subtitle="Manage student's personal profile."
      />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          save();
        }}
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
      >
        {/* ================= BASIC INFORMATION ================= */}

<div className="md:col-span-2 xl:col-span-3">
  <h2 className="mb-6 border-b border-[#D8C39A] pb-3 text-xl font-bold text-[#5B0016]">
    Basic Information
  </h2>
</div>

<Input
  label="First Name"
  value={form.firstName}
  onChange={(e) =>
    setForm({
      ...form,
      firstName: e.target.value,
    })
  }
/>

<Input
  label="Last Name"
  value={form.lastName}
  onChange={(e) =>
    setForm({
      ...form,
      lastName: e.target.value,
    })
  }
/>

<Select
  label="Gender"
  value={form.gender}
  onChange={(e) =>
    setForm({
      ...form,
      gender: e.target.value,
    })
  }
>
  <option value="">Select Gender</option>
  <option value="Male">Male</option>
  <option value="Female">Female</option>
  <option value="Other">Other</option>
  <option value="Prefer not to say">
    Prefer not to say
  </option>
</Select>

<Input
  type="date"
  label="Date of Birth"
  value={form.dob}
  onChange={(e) =>
    setForm({
      ...form,
      dob: e.target.value,
    })
  }
/>

<Select
  label="Nationality"
  value={form.nationality}
  onChange={(e) =>
    setForm({
      ...form,
      nationality: e.target.value,
    })
  }
>
  <option value="">Select Nationality</option>
  <option value="Indian">Indian</option>
  <option value="American">American</option>
  <option value="Canadian">Canadian</option>
  <option value="Australian">Australian</option>
  <option value="British">British</option>
  <option value="Other">Other</option>
</Select>

<Select
  label="Religion"
  value={form.religion}
  onChange={(e) =>
    setForm({
      ...form,
      religion: e.target.value,
    })
  }
>
  <option value="">Select Religion</option>
  <option value="Hindu">Hindu</option>
  <option value="Muslim">Muslim</option>
  <option value="Christian">Christian</option>
  <option value="Sikh">Sikh</option>
  <option value="Buddhist">Buddhist</option>
  <option value="Jain">Jain</option>
  <option value="Parsi">Parsi</option>
  <option value="Other">Other</option>
</Select>

<Select
  label="Mother Tongue"
  value={form.motherTongue}
  onChange={(e) =>
    setForm({
      ...form,
      motherTongue: e.target.value,
    })
  }
>
  <option value="">Select Language</option>
  <option value="Telugu">Telugu</option>
  <option value="Hindi">Hindi</option>
  <option value="Tamil">Tamil</option>
  <option value="Kannada">Kannada</option>
  <option value="Malayalam">Malayalam</option>
  <option value="Marathi">Marathi</option>
  <option value="Gujarati">Gujarati</option>
  <option value="Punjabi">Punjabi</option>
  <option value="Bengali">Bengali</option>
  <option value="English">English</option>
  <option value="Other">Other</option>
</Select>

<Select
  label="Marital Status"
  value={form.maritalStatus}
  onChange={(e) =>
    setForm({
      ...form,
      maritalStatus: e.target.value,
    })
  }
>
  <option value="">Select Status</option>
  <option value="Single">Single</option>
  <option value="Married">Married</option>
  <option value="Divorced">Divorced</option>
  <option value="Widowed">Widowed</option>
  <option value="Separated">Separated</option>
</Select>


{/* ================= GOVERNMENT IDENTIFICATION ================= */}

<div className="md:col-span-2 xl:col-span-3">
  <h2 className="mb-6 mt-8 border-b border-[#D8C39A] pb-3 text-xl font-bold text-[#5B0016]">
    Government Identification
  </h2>
</div>

<Input
  label="Aadhaar Number"
  placeholder="123412341234"
  value={form.aadhaarNo}
  onChange={(e) =>
    setForm({
      ...form,
      aadhaarNo: e.target.value,
    })
  }
/>

<Input
  label="PAN Number"
  placeholder="ABCDE1234F"
  value={form.panNo}
  onChange={(e) =>
    setForm({
      ...form,
      panNo: e.target.value.toUpperCase(),
    })
  }
/>

<Input
  label="Passport Number"
  placeholder="A1234567"
  value={form.passportNo}
  onChange={(e) =>
    setForm({
      ...form,
      passportNo: e.target.value.toUpperCase(),
    })
  }
/>

<Input
  label="Voter ID"
  value={form.voterId}
  onChange={(e) =>
    setForm({
      ...form,
      voterId: e.target.value,
    })
  }
/>

<Input
  label="Driving License"
  value={form.drivingLicense}
  onChange={(e) =>
    setForm({
      ...form,
      drivingLicense: e.target.value,
    })
  }
/>

<div></div>

{/* Validation Messages */}

{errors.aadhaarNo && (
  <p className="text-sm text-red-600">
    {errors.aadhaarNo}
  </p>
)}

{errors.panNo && (
  <p className="text-sm text-red-600">
    {errors.panNo}
  </p>
)}

{errors.passportNo && (
  <p className="text-sm text-red-600">
    {errors.passportNo}
  </p>
)}

{/* ================= PHYSICAL DETAILS ================= */}

<div className="md:col-span-2 xl:col-span-3">
  <h2 className="mb-6 mt-8 border-b border-[#D8C39A] pb-3 text-xl font-bold text-[#5B0016]">
    Physical Details
  </h2>
</div>

<Select
  label="Blood Group"
  value={form.bloodGroup}
  onChange={(e) =>
    setForm({
      ...form,
      bloodGroup: e.target.value,
    })
  }
>
  <option value="">Select Blood Group</option>
  <option value="A+">A+</option>
  <option value="A-">A-</option>
  <option value="B+">B+</option>
  <option value="B-">B-</option>
  <option value="AB+">AB+</option>
  <option value="AB-">AB-</option>
  <option value="O+">O+</option>
  <option value="O-">O-</option>
</Select>

<Input
  label="Height (cm)"
  type="number"
  value={form.height}
  onChange={(e) =>
    setForm({
      ...form,
      height: e.target.value,
    })
  }
/>

<Input
  label="Weight (kg)"
  type="number"
  value={form.weight}
  onChange={(e) =>
    setForm({
      ...form,
      weight: e.target.value,
    })
  }
/>

<div className="md:col-span-2 xl:col-span-3">

  <label className="mb-2 block text-sm font-semibold text-[#5B0016]">
    Identification Marks
  </label>

  <textarea
    rows={4}
    className="
      w-full
      rounded-lg
      border
      border-[#D9C6A5]
      px-4
      py-3
      outline-none
      transition
      focus:border-[#7A0019]
      focus:ring-2
      focus:ring-[#7A0019]/20
    "
    value={form.identificationMarks}
    onChange={(e) =>
      setForm({
        ...form,
        identificationMarks: e.target.value,
      })
    }
  />

</div>

{errors.height && (
  <p className="text-sm text-red-600">
    {errors.height}
  </p>
)}

{errors.weight && (
  <p className="text-sm text-red-600">
    {errors.weight}
  </p>
)}

{/* ================= SAVE BUTTON ================= */}

<div className="md:col-span-2 xl:col-span-3 mt-8 flex justify-end">

  <Button
    type="submit"
    variant="primary"
    loading={loading}
  >
    Save Personal Information
  </Button>

</div>

</form>

</Card>

);

}