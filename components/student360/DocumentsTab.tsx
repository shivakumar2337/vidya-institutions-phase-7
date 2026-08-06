"use client";

import { useState } from "react";

import Card from "../ui/Card";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Select from "../ui/Select";
import TextArea from "../ui/TextArea";
import SectionTitle from "../ui/SectionTitle";


interface Props {
  student: any;
}

export default function DocumentsTab({ student }: Props) {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    documentName: "",
    documentType: "",
    category: "",
    expiryDate: "",
    remarks: "",
    file: null as File |null,
  });

  async function upload() {
    setLoading(true);

    // Upload API will be implemented in the next step

    alert("Upload functionality will be implemented next.");

    setLoading(false);
  }

  return (
    <Card className="border-[#D9C6A5]">

      <SectionTitle
        title="Student Documents"
        subtitle="Upload and manage student documents."
      />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          upload();
        }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >

        {/* Document Name */}

        <Input
          label="Document Name"
          placeholder="Enter document name"
          value={form.documentName}
          onChange={(e) =>
            setForm({
              ...form,
              documentName: e.target.value,
            })
          }
        />

        {/* Document Type */}

        <Select
          label="Document Type"
          value={form.documentType}
          onChange={(e) =>
            setForm({
              ...form,
              documentType: e.target.value,
            })
          }
        >
          <option value="">Select Document Type</option>

          <option value="Aadhaar Card">Aadhaar Card</option>
          <option value="PAN Card">PAN Card</option>
          <option value="Passport">Passport</option>
          <option value="Driving License">Driving License</option>
          <option value="Voter ID">Voter ID</option>

          <option value="SSC Memo">SSC Memo</option>
          <option value="Intermediate Memo">Intermediate Memo</option>
          <option value="Degree Certificate">Degree Certificate</option>

          <option value="Transfer Certificate">Transfer Certificate</option>
          <option value="Bonafide Certificate">Bonafide Certificate</option>

          <option value="Passport Photo">Passport Photo</option>

          <option value="Medical Certificate">
            Medical Certificate
          </option>

          <option value="Income Certificate">
            Income Certificate
          </option>

          <option value="Caste Certificate">
            Caste Certificate
          </option>

          <option value="Other">Other</option>
        </Select>

        {/* Category */}

        <Select
          label="Category"
          value={form.category}
          onChange={(e) =>
            setForm({
              ...form,
              category: e.target.value,
            })
          }
        >
          <option value="">Select Category</option>

          <option value="Identity">Identity</option>

          <option value="Academic">Academic</option>

          <option value="Medical">Medical</option>

          <option value="Financial">Financial</option>

          <option value="Certificates">
            Certificates
          </option>

          <option value="Others">Others</option>
        </Select>

        {/* Expiry Date */}

        <Input
          type="date"
          label="Expiry Date"
          value={form.expiryDate}
          onChange={(e) =>
            setForm({
              ...form,
              expiryDate: e.target.value,
            })
          }
        />

        {/* File Upload */}

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-[#5B0016]">
            Upload Document
          </label>

          <input
            type="file"
            onChange={(e) =>
              setForm({
                ...form,
                file: e.target.files?.[0] ?? null,
              })
            }
            className="
              w-full
              rounded-lg
              border
              border-[#D9C6A5]
              bg-white
              px-4
              py-3
              outline-none
              transition
              focus:border-[#7A0019]
              focus:ring-2
              focus:ring-[#7A0019]/20
            "
          />
        </div>

        {/* Remarks */}

        <div className="md:col-span-2">
          <TextArea
            label="Remarks"
            placeholder="Additional remarks..."
            value={form.remarks}
            onChange={(e) =>
              setForm({
                ...form,
                remarks: e.target.value,
              })
            }
          />
        </div>

        {/* Upload Button */}

        <div className="md:col-span-2 flex justify-end">
          <Button
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Uploading..."
              : "Upload Document"}
          </Button>
        </div>

      </form>

    </Card>
  );
}