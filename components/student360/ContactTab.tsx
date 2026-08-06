"use client";

import { useState } from "react";
import Button from "../ui/Button";
import Card from "../ui/Card";
import Input from "../ui/Input";
import SectionTitle from "../ui/SectionTitle";

interface Props {
  student: any;
}

export default function ContactTab({ student }: Props) {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    phone: student.contact?.phone ?? "",
    alternatePhone: student.contact?.alternatePhone ?? "",
    whatsapp: student.contact?.whatsapp ?? "",
    email: student.contact?.email ?? "",
    address: student.contact?.address ?? "",
    city: student.contact?.city ?? "",
    district: student.contact?.district ?? "",
    state: student.contact?.state ?? "",
    country: student.contact?.country ?? "",
    pinCode: student.contact?.pinCode ?? "",
  });

  async function save() {
    setLoading(true);

    const res = await fetch(
      `/api/students/${student.id}/contact`,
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
      alert("Contact Information Saved Successfully.");
      location.reload();
    } else {
      alert("Unable to save.");
    }
  }

  return (
    <Card className="border-[#D8C39A] shadow-md">
      <SectionTitle
        title="Contact Information"
        subtitle="Manage student's contact information."
      />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          save();
        }}
        className="space-y-10"
      >
        {/* ================= CONTACT DETAILS ================= */}

        <div className="rounded-xl border border-[#E8D8B5] bg-[#FFFDF9] p-6 shadow-sm">
          <h2 className="mb-6 border-b border-[#D8C39A] pb-3 text-xl font-bold text-[#5B0016]">
            Contact Details
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Input
              label="Phone Number"
              value={form.phone}
              onChange={(e) =>
                setForm({
                  ...form,
                  phone: e.target.value,
                })
              }
            />

            <Input
              label="Alternate Phone"
              value={form.alternatePhone}
              onChange={(e) =>
                setForm({
                  ...form,
                  alternatePhone: e.target.value,
                })
              }
            />

            <Input
              label="WhatsApp Number"
              value={form.whatsapp}
              onChange={(e) =>
                setForm({
                  ...form,
                  whatsapp: e.target.value,
                })
              }
            />

            <Input
              label="Email Address"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
            />
          </div>
        </div>

        {/* ================= ADDRESS INFORMATION ================= */}

        <div className="rounded-xl border border-[#E8D8B5] bg-[#FFFDF9] p-6 shadow-sm">
          <h2 className="mb-6 border-b border-[#D8C39A] pb-3 text-xl font-bold text-[#5B0016]">
            Address Information
          </h2>

          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#5B0016]">
                Address
              </label>

              <textarea
                rows={4}
                value={form.address}
                onChange={(e) =>
                  setForm({
                    ...form,
                    address: e.target.value,
                  })
                }
                className="
                  w-full
                  rounded-lg
                  border
                  border-[#D9C6A5]
                  px-4
                  py-3
                  outline-none
                  focus:border-[#7A0019]
                  focus:ring-2
                  focus:ring-[#7A0019]/20
                "
              />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-5">
              <Input
                label="City"
                value={form.city}
                onChange={(e) =>
                  setForm({
                    ...form,
                    city: e.target.value,
                  })
                }
              />

              <Input
                label="District"
                value={form.district}
                onChange={(e) =>
                  setForm({
                    ...form,
                    district: e.target.value,
                  })
                }
              />

              <Input
                label="State"
                value={form.state}
                onChange={(e) =>
                  setForm({
                    ...form,
                    state: e.target.value,
                  })
                }
              />

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#5B0016]">
                  Country
                </label>

                <select
                  value={form.country}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      country: e.target.value,
                    })
                  }
                  className="
                    w-full
                    rounded-lg
                    border
                    border-[#D9C6A5]
                    px-4
                    py-3
                    outline-none
                    focus:border-[#7A0019]
                    focus:ring-2
                    focus:ring-[#7A0019]/20
                  "
                >
                  <option value="">Select Country</option>
                  <option value="India">India</option>
                  <option value="USA">USA</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                </select>
              </div>

              <Input
                label="PIN Code"
                value={form.pinCode}
                onChange={(e) =>
                  setForm({
                    ...form,
                    pinCode: e.target.value,
                  })
                }
              />
            </div>
          </div>
        </div>

        {/* ================= ACTION BUTTONS ================= */}

        <div className="flex justify-end gap-4 border-t border-[#E8D8B5] pt-6">
          <Button
            type="button"
            variant="secondary"
            onClick={() => location.reload()}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            variant="primary"
            loading={loading}
          >
            Save Contact Information
          </Button>
        </div>
      </form>
    </Card>
  );
}