"use client";

import { useState } from "react";
import {
  Button,
  Card,
  Input,
  Select,
  TextArea,
} from "../ui";

interface Props {
  student: any;
}

export default function MedicalTab({ student }: Props) {
  const [loading, setLoading] = useState(false);

const [form, setForm] = useState({
  bloodGroup: student.medical?.bloodGroup ?? "",
  height: student.medical?.height ?? "",
  weight: student.medical?.weight ?? "",

  allergies: student.medical?.allergies ?? "",
  medicalConditions:
    student.medical?.medicalConditions ?? "",
  medications:
    student.medical?.medications ?? "",
  disabilities:
    student.medical?.disabilities ?? "",

  emergencyContact:
    student.medical?.emergencyContact ?? "",
  emergencyPhone:
    student.medical?.emergencyPhone ?? "",

  doctorName:
    student.medical?.doctorName ?? "",
  doctorPhone:
    student.medical?.doctorPhone ?? "",

  insuranceProvider:
    student.medical?.insuranceProvider ?? "",
  insuranceNumber:
    student.medical?.insuranceNumber ?? "",

  organDonor:
    student.medical?.organDonor ?? false,

  lastMedicalCheckup:
    student.medical?.lastMedicalCheckup ?? "",

  notes:
    student.medical?.notes ?? "",
});

  async function save() {
  setLoading(true);

  const res = await fetch(
    `/api/students/${student.id}/medical`,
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
    alert("Medical Information Saved Successfully.");
    location.reload();
  } else {
    alert("Unable to save.");
  }
}

  return (
<Card
title="Medical Information"
className="border-[#d9c6a5]"
>

<form

onSubmit={(e)=>{

e.preventDefault();

save();

}}

className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"

      >
       <div className="md:col-span-2 xl:col-span-3">

<h2 className="mb-5 border-b border-[#D8C39A] pb-2 text-xl font-bold text-[#5B0016]">

Health Information

</h2>

</div>

<Select

label="Blood Group"

value={form.bloodGroup}

onChange={(e)=>

setForm({

...form,

bloodGroup:e.target.value

})

}

>

<option value="">Select Blood Group</option>

<option>A+</option>

<option>A-</option>

<option>B+</option>

<option>B-</option>

<option>O+</option>

<option>O-</option>

<option>AB+</option>

<option>AB-</option>

</Select>

<Input

label="Height (cm)"

type="number"

value={form.height}

onChange={(e)=>

setForm({

...form,

height:e.target.value

})

}

/>

<Input

label="Weight (kg)"

type="number"

value={form.weight}

onChange={(e)=>

setForm({

...form,

weight:e.target.value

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
        <div>

<label className="mb-2 block text-sm font-semibold text-[#5B0016]">

BMI

</label>

<div className="rounded-lg border border-[#D9C6A5] bg-gray-50 px-4 py-3">

{form.height && form.weight
? (
(
Number(form.weight) /
Math.pow(Number(form.height)/100,2)
).toFixed(2)
)
: "--"}

</div>
<div className="md:col-span-2 xl:col-span-3">
  <h2 className="mt-6 mb-5 border-b border-[#D8C39A] pb-2 text-xl font-bold text-[#5B0016]">
    Medical History
  </h2>
</div>

<TextArea
  label="Allergies"
  rows={3}
  value={form.allergies}
  onChange={(e) =>
    setForm({
      ...form,
      allergies: e.target.value,
    })
  }
/>

<TextArea
  label="Medical Conditions"
  rows={3}
  value={form.medicalConditions}
  onChange={(e) =>
    setForm({
      ...form,
      medicalConditions: e.target.value,
    })
  }
/>

<TextArea
  label="Current Medications"
  rows={3}
  value={form.medications}
  onChange={(e) =>
    setForm({
      ...form,
      medications: e.target.value,
    })
  }
/>

<TextArea
  label="Disabilities"
  rows={3}
  value={form.disabilities}
  onChange={(e) =>
    setForm({
      ...form,
      disabilities: e.target.value,
    })
  }
/>
</div>
<div className="md:col-span-2 xl:col-span-3">
  <h2 className="mt-6 mb-5 border-b border-[#D8C39A] pb-2 text-xl font-bold text-[#5B0016]">
    Emergency Contact
  </h2>
</div>

<Input
  label="Emergency Contact"
  value={form.emergencyContact}
  onChange={(e) =>
    setForm({
      ...form,
      emergencyContact: e.target.value,
    })
  }
/>

<Input
  label="Emergency Phone"
  value={form.emergencyPhone}
  onChange={(e) =>
    setForm({
      ...form,
      emergencyPhone: e.target.value,
    })
  }
/>
<div className="md:col-span-2 xl:col-span-3">
  <h2 className="mt-6 mb-5 border-b border-[#D8C39A] pb-2 text-xl font-bold text-[#5B0016]">
    Doctor Information
  </h2>
</div>

<Input
  label="Doctor Name"
  value={form.doctorName}
  onChange={(e) =>
    setForm({
      ...form,
      doctorName: e.target.value,
    })
  }
/>

<Input
  label="Doctor Phone"
  value={form.doctorPhone}
  onChange={(e) =>
    setForm({
      ...form,
      doctorPhone: e.target.value,
    })
  }
/>
<div className="md:col-span-2 xl:col-span-3">
  <h2 className="mt-6 mb-5 border-b border-[#D8C39A] pb-2 text-xl font-bold text-[#5B0016]">
    Insurance Information
  </h2>
</div>

<Input
  label="Insurance Provider"
  value={form.insuranceProvider}
  onChange={(e) =>
    setForm({
      ...form,
      insuranceProvider: e.target.value,
    })
  }
/>

<Input
  label="Insurance Number"
  value={form.insuranceNumber}
  onChange={(e) =>
    setForm({
      ...form,
      insuranceNumber: e.target.value,
    })
  }
/>

<div className="flex items-center gap-3">
  <input
    id="organDonor"
    type="checkbox"
    checked={form.organDonor}
    onChange={(e) =>
      setForm({
        ...form,
        organDonor: e.target.checked,
      })
    }
  />

  <label
    htmlFor="organDonor"
    className="font-medium text-[#5B0016]"
  >
    Organ Donor
  </label>
</div>
<div className="md:col-span-2 xl:col-span-3">
  <h2 className="mt-6 mb-5 border-b border-[#D8C39A] pb-2 text-xl font-bold text-[#5B0016]">
    Additional Information
  </h2>
</div>

<Input
  label="Last Medical Checkup"
  type="date"
  value={form.lastMedicalCheckup}
  onChange={(e) =>
    setForm({
      ...form,
      lastMedicalCheckup: e.target.value,
    })
  }
/>

<div className="md:col-span-2 xl:col-span-3">
  <TextArea
    label="Medical Notes"
    rows={5}
    value={form.notes}
    onChange={(e) =>
      setForm({
        ...form,
        notes: e.target.value,
      })
    }
  />
</div>
<div className="md:col-span-2 xl:col-span-3 flex justify-end mt-8">
  <Button
    type="submit"
    loading={loading}
    variant="primary"
  >
    Save Medical Information
  </Button>
</div>
      </form>
    </Card>
  );
}