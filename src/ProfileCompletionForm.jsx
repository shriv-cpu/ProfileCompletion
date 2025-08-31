import { useState } from "react";
import logo from "./RGPV_logo.png"; // 👈 place your logo in assets folder

export default function ProfileCompletionForm() {
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Data:", formData);
    alert("Form submitted successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 🔹 Top White Bar with Logo */}
      <div className="bg-white shadow-md px-6 py-3 flex items-center">
        <img src={logo} alt="Logo" className="h-10 w-auto" />
      </div>

      {/* 🔹 Form Container */}
      <div className="flex justify-center items-center p-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg border border-gray-200 rounded-lg p-8 w-full max-w-5xl"
        >
          {/* Title */}
          <h2 className="text-2xl font-bold mb-2">Profile Completion Form</h2>
          <p className="text-gray-600 mb-6">
            Please fill in all the required information carefully.
          </p>

          {/* Section 1: Profile Information */}
          <h3 className="text-lg font-semibold mb-4">1. Profile Information</h3>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <input name="enrollment" onChange={handleChange} placeholder="Enrollment Number *" className="border p-2 rounded" />
            <input name="name" onChange={handleChange} placeholder="Full Name *" className="border p-2 rounded" />
            <input name="phone" onChange={handleChange} placeholder="Phone Number *" className="border p-2 rounded" />
            <input name="email" onChange={handleChange} placeholder="Email Address *" className="border p-2 rounded" />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block mb-1 text-sm font-medium">Gender</label>
              <div className="flex gap-4">
                <label><input type="radio" name="gender" value="Male" onChange={handleChange} /> Male</label>
                <label><input type="radio" name="gender" value="Female" onChange={handleChange} /> Female</label>
                <label><input type="radio" name="gender" value="Other" onChange={handleChange} /> Other</label>
              </div>
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium">Category</label>
              <select name="category" onChange={handleChange} className="border p-2 rounded w-full">
                <option>General</option>
                <option>OBC</option>
                <option>SC</option>
                <option>ST</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <select name="branch" onChange={handleChange} className="border p-2 rounded">
              <option>Computer Science</option>
              <option>Electronics</option>
              <option>Mechanical</option>
              <option>Civil</option>
            </select>
            <select name="year" onChange={handleChange} className="border p-2 rounded">
              <option>2024</option>
              <option>2025</option>
              <option>2026</option>
              <option>2027</option>
            </select>
          </div>

          {/* Section 2: Academic Performance */}
          <h3 className="text-lg font-semibold mb-4">2. Academic Performance</h3>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <input name="cgpa" onChange={handleChange} placeholder="Current CGPA" className="border p-2 rounded" />
            <input name="sgpa" onChange={handleChange} placeholder="Previous Semester SGPA" className="border p-2 rounded" />
          </div>

          {/* Section 3: Educational Background */}
          <h3 className="text-lg font-semibold mb-4">3. Educational Background</h3>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <input name="classXSchool" onChange={handleChange} placeholder="Class X School Name" className="border p-2 rounded" />
            <input name="classXPercent" onChange={handleChange} placeholder="Class X Percentage" className="border p-2 rounded" />
            <input name="classXIISchool" onChange={handleChange} placeholder="Class XII School Name" className="border p-2 rounded" />
            <input name="classXIIPercent" onChange={handleChange} placeholder="Class XII Percentage" className="border p-2 rounded" />
          </div>

          {/* Section 4: Certification Details */}
          <h3 className="text-lg font-semibold mb-4">4. Certification Details</h3>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <input name="certName" onChange={handleChange} placeholder="Certification Name" className="border p-2 rounded" />
            <input name="certAuthority" onChange={handleChange} placeholder="Issuing Authority" className="border p-2 rounded" />
            <input type="date" name="certDate" onChange={handleChange} className="border p-2 rounded" />
          </div>

          {/* Section 5: Family Information */}
          <h3 className="text-lg font-semibold mb-4">5. Family Information</h3>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <input name="fatherName" onChange={handleChange} placeholder="Father's Name" className="border p-2 rounded" />
            <input name="fatherQual" onChange={handleChange} placeholder="Father's Qualification" className="border p-2 rounded" />
            <input name="fatherProf" onChange={handleChange} placeholder="Father's Profession" className="border p-2 rounded" />
            <input name="motherName" onChange={handleChange} placeholder="Mother's Name" className="border p-2 rounded" />
            <input name="motherQual" onChange={handleChange} placeholder="Mother's Qualification" className="border p-2 rounded" />
            <input name="motherProf" onChange={handleChange} placeholder="Mother's Profession" className="border p-2 rounded" />
          </div>

          {/* Section 6: Financial Information */}
          <h3 className="text-lg font-semibold mb-4">6. Financial Information</h3>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <input name="siblings" onChange={handleChange} placeholder="Number of Siblings" className="border p-2 rounded" />
            <select name="income" onChange={handleChange} className="border p-2 rounded">
              <option>Less than ₹250,000</option>
              <option>₹250,000 - ₹500,000</option>
              <option>₹500,000 - ₹1,000,000</option>
              <option>Above ₹1,000,000</option>
            </select>
          </div>

          {/* Section 7: Scholarship Information */}
          <h3 className="text-lg font-semibold mb-4">7. Scholarship Information</h3>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <input name="scholarshipName" onChange={handleChange} placeholder="Scholarship Name" className="border p-2 rounded" />
            <input name="scholarshipOrg" onChange={handleChange} placeholder="Provider Organization" className="border p-2 rounded" />
            <input name="scholarshipAmount" onChange={handleChange} placeholder="Amount Received" className="border p-2 rounded" />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4">
            <button type="button" className="px-6 py-2 rounded border border-gray-400">
              Cancel
            </button>
            <button type="submit" className="px-6 py-2 rounded bg-red-600 text-white hover:bg-red-700">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
