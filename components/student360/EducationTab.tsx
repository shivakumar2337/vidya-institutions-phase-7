"use client";

import { useState } from "react";
import { Button, Card, Input } from "../ui";

interface Props {
  student: any;
}

export default function EducationTab({ student }: Props) {

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({

  highestQualification:
    student.education?.highestQualification ?? "",

  tenthSchool:
    student.education?.tenthSchool ?? "",

  tenthBoard:
    student.education?.tenthBoard ?? "",

  tenthYear:
    student.education?.tenthYear?.toString() ?? "",

  tenthPercentage:
    student.education?.tenthPercentage?.toString() ?? "",

  twelfthSchool:
    student.education?.twelfthSchool ?? "",

  twelfthBoard:
    student.education?.twelfthBoard ?? "",

  twelfthYear:
    student.education?.twelfthYear?.toString() ?? "",

  twelfthPercentage:
    student.education?.twelfthPercentage?.toString() ?? "",

  diplomaCollege:
    student.education?.diplomaCollege ?? "",

  diplomaBranch:
    student.education?.diplomaBranch ?? "",

  diplomaYear:
    student.education?.diplomaYear?.toString() ?? "",

  diplomaPercentage:
    student.education?.diplomaPercentage?.toString() ?? "",

  degreeCollege:
    student.education?.degreeCollege ?? "",

  degreeCourse:
    student.education?.degreeCourse ?? "",

  degreeYear:
    student.education?.degreeYear?.toString() ?? "",

  degreePercentage:
    student.education?.degreePercentage?.toString() ?? "",

  pgCollege:
    student.education?.pgCollege ?? "",

  pgCourse:
    student.education?.pgCourse ?? "",

  pgYear:
    student.education?.pgYear?.toString() ?? "",

  pgPercentage:
    student.education?.pgPercentage?.toString() ?? "",

  certifications:
    student.education?.certifications ?? "",

});

  function validate() {

  const currentYear = new Date().getFullYear();

  const years = [

    form.tenthYear,

    form.twelfthYear,

    form.diplomaYear,

    form.degreeYear,

    form.pgYear,

  ];

  for (const year of years) {

    if (year !== "") {

      const y = Number(year);

      if (y < 1950 || y > currentYear) {

        alert("Please enter valid passing year.");

        return false;

      }

    }

  }

  const percentages = [

    form.tenthPercentage,

    form.twelfthPercentage,

    form.diplomaPercentage,

    form.degreePercentage,

    form.pgPercentage,

  ];

  for (const p of percentages) {

    if (p !== "") {

      const value = Number(p);

      if (value < 0 || value > 100) {

        alert("Percentage should be between 0 and 100.");

        return false;

      }

    }

  }

  return true;

}
async function save() {

  if (!validate()) return;

  setLoading(true);

  const res = await fetch(

    `/api/students/${student.id}/education`,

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

    alert("Education Information Saved Successfully.");

    location.reload();

  } else {

    alert("Unable to save.");

  }

}
return (

<Card

title="Education Information"

className="border-[#d9c6a5]"

>

<form
  onSubmit={(e) => {
    e.preventDefault();
    save();
  }}
  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
>
  <div className="md:col-span-3">

  <h2 className="mb-5 border-b border-[#D8C39A] pb-2 text-xl font-bold text-[#5B0016]">

    Education Details

  </h2>

</div>
<div>

<label className="mb-2 block font-medium">

Highest Qualification

</label>

<select

className="w-full rounded-lg border border-gray-300 px-4 py-3"

value={form.highestQualification}

onChange={(e)=>

setForm({

...form,

highestQualification:e.target.value,

})

}

>

<option value="">Select</option>

<option value="10th">10th</option>

<option value="12th">12th</option>

<option value="Diploma">Diploma</option>

<option value="Degree">Degree</option>

<option value="Post Graduation">Post Graduation</option>

<option value="Doctorate">Doctorate</option>

</select>

</div>
<div className="md:col-span-3">

<h2 className="mt-8 mb-5 border-b border-[#D8C39A] pb-2 text-xl font-bold text-[#5B0016]">

10th Education

</h2>

</div>
<input

className="w-full rounded-lg border border-gray-300 px-4 py-3"

placeholder="School Name"

value={form.tenthSchool}

onChange={(e)=>

setForm({

...form,

tenthSchool:e.target.value,

})

}

/>
<input

className="w-full rounded-lg border border-gray-300 px-4 py-3"

placeholder="Board"

value={form.tenthBoard}

onChange={(e)=>

setForm({

...form,

tenthBoard:e.target.value,

})

}

/>
<input

type="number"

className="w-full rounded-lg border border-gray-300 px-4 py-3"

placeholder="Passing Year"

value={form.tenthYear}

onChange={(e)=>

setForm({

...form,

tenthYear:e.target.value,

})

}

/>
<input

type="number"

step="0.01"

className="w-full rounded-lg border border-gray-300 px-4 py-3"

placeholder="Percentage"

value={form.tenthPercentage}

onChange={(e)=>

setForm({

...form,

tenthPercentage:e.target.value,

})

}

/>
<div className="md:col-span-3">

<h2 className="mt-8 mb-5 border-b border-[#D8C39A] pb-2 text-xl font-bold text-[#5B0016]">

12th Education

</h2>

</div>
<input

className="w-full rounded-lg border border-gray-300 px-4 py-3"

placeholder="College / School"

value={form.twelfthSchool}

onChange={(e)=>

setForm({

...form,

twelfthSchool:e.target.value,

})

}

/>
<input

className="w-full rounded-lg border border-gray-300 px-4 py-3"

placeholder="Board"

value={form.twelfthBoard}

onChange={(e)=>

setForm({

...form,

twelfthBoard:e.target.value,

})

}

/>
<input

type="number"

className="w-full rounded-lg border border-gray-300 px-4 py-3"

placeholder="Passing Year"

value={form.twelfthYear}

onChange={(e)=>

setForm({

...form,

twelfthYear:e.target.value,

})

}

/>
<input

type="number"

step="0.01"

className="w-full rounded-lg border border-gray-300 px-4 py-3"

placeholder="Percentage"

value={form.twelfthPercentage}

onChange={(e)=>

setForm({

...form,

twelfthPercentage:e.target.value,

})

}

/>
{/* Diploma */}

<div className="md:col-span-3">

<h2 className="mt-8 mb-5 border-b border-[#D8C39A] pb-2 text-xl font-bold text-[#5B0016]">

Diploma

</h2>

</div>

<input
className="w-full rounded-lg border border-gray-300 px-4 py-3"
placeholder="Diploma College"
value={form.diplomaCollege}
onChange={(e)=>
setForm({
...form,
diplomaCollege:e.target.value,
})
}
/>

<input
className="w-full rounded-lg border border-gray-300 px-4 py-3"
placeholder="Branch"
value={form.diplomaBranch}
onChange={(e)=>
setForm({
...form,
diplomaBranch:e.target.value,
})
}
/>

<input
type="number"
className="w-full rounded-lg border border-gray-300 px-4 py-3"
placeholder="Passing Year"
value={form.diplomaYear}
onChange={(e)=>
setForm({
...form,
diplomaYear:e.target.value,
})
}
/>

<input
type="number"
step="0.01"
className="w-full rounded-lg border border-gray-300 px-4 py-3"
placeholder="Percentage"
value={form.diplomaPercentage}
onChange={(e)=>
setForm({
...form,
diplomaPercentage:e.target.value,
})
}
/>

{/* Degree */}

<div className="md:col-span-3">

<h2 className="mt-8 mb-5 border-b border-[#D8C39A] pb-2 text-xl font-bold text-[#5B0016]">

Degree

</h2>

</div>

<input
className="w-full rounded-lg border border-gray-300 px-4 py-3"
placeholder="College"
value={form.degreeCollege}
onChange={(e)=>
setForm({
...form,
degreeCollege:e.target.value,
})
}
/>

<input
className="w-full rounded-lg border border-gray-300 px-4 py-3"
placeholder="Course"
value={form.degreeCourse}
onChange={(e)=>
setForm({
...form,
degreeCourse:e.target.value,
})
}
/>

<input
type="number"
className="w-full rounded-lg border border-gray-300 px-4 py-3"
placeholder="Passing Year"
value={form.degreeYear}
onChange={(e)=>
setForm({
...form,
degreeYear:e.target.value,
})
}
/>

<input
type="number"
step="0.01"
className="w-full rounded-lg border border-gray-300 px-4 py-3"
placeholder="Percentage"
value={form.degreePercentage}
onChange={(e)=>
setForm({
...form,
degreePercentage:e.target.value,
})
}
/>

{/* Post Graduation */}

<div className="md:col-span-3">

<h2 className="mt-8 mb-5 border-b border-[#D8C39A] pb-2 text-xl font-bold text-[#5B0016]">

Post Graduation

</h2>

</div>

<input
className="w-full rounded-lg border border-gray-300 px-4 py-3"
placeholder="PG College"
value={form.pgCollege}
onChange={(e)=>
setForm({
...form,
pgCollege:e.target.value,
})
}
/>

<input
className="w-full rounded-lg border border-gray-300 px-4 py-3"
placeholder="Course"
value={form.pgCourse}
onChange={(e)=>
setForm({
...form,
pgCourse:e.target.value,
})
}
/>

<input
type="number"
className="w-full rounded-lg border border-gray-300 px-4 py-3"
placeholder="Passing Year"
value={form.pgYear}
onChange={(e)=>
setForm({
...form,
pgYear:e.target.value,
})
}
/>

<input
type="number"
step="0.01"
className="w-full rounded-lg border border-gray-300 px-4 py-3"
placeholder="Percentage"
value={form.pgPercentage}
onChange={(e)=>
setForm({
...form,
pgPercentage:e.target.value,
})
}
/>

{/* Certifications */}

<div className="md:col-span-3">

<h2 className="mt-8 mb-5 border-b border-[#D8C39A] pb-2 text-xl font-bold text-[#5B0016]">

Professional Certifications

</h2>

</div>

<textarea
rows={5}
className="md:col-span-3 w-full rounded-lg border border-gray-300 px-4 py-3"
placeholder="AWS, Salesforce, Microsoft, Oracle, Cisco, Azure, Java, Python..."
value={form.certifications}
onChange={(e)=>
setForm({
...form,
certifications:e.target.value,
})
}
/>
{/* Save Button */}

<div className="md:col-span-3 mt-8 flex justify-end">

  <Button
    type="submit"
    variant="primary"
    loading={loading}
  >
    Save Education
  </Button>

</div>

</form>

</Card>

);

}