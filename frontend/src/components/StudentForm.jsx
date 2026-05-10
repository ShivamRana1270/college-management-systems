// import { useEffect, useState } from "react";
// import API from "../api/api";

// const StudentForm = ({ onClose, refresh, editData }) => {
//   const [form, setForm] = useState({
//     name: "",
//     gender: "",
//     dob: "",
//     mobile: "",
//     department: "",
//     annualFees: ""
//   });

//   // 🔁 Fill form when editing
//   useEffect(() => {
//     if (editData) {
//       setForm({
//         name: editData.name || "",
//         gender: editData.gender || "",
//         dob: editData.dob ? editData.dob.split("T")[0] : "",
//         mobile: editData.mobile || "",
//         department: editData.department || "",
//         annualFees: editData.annualFees || ""
//       });
//     }
//   }, [editData]);

//   // 🔄 Handle input change
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // 💾 Save student (Add / Edit)
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const payload = {
//         ...form,
//         annualFees: Number(form.annualFees) // 🔥 ensure number
//       };

//       if (editData) {
//         await API.put(`/students/${editData._id}`, payload);
//       } else {
//         await API.post("/students", payload);
//       }

//       refresh();   // reload students list
//       onClose();   // close modal
//     } catch (error) {
//       console.error(
//         "SAVE STUDENT ERROR:",
//         error.response?.data || error.message
//       );
//       alert(error.response?.data?.error || "Failed to save student");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-3">
//       <h3 className="text-xl font-semibold mb-2">
//         {editData ? "Edit Student" : "Add Student"}
//       </h3>

//       {/* Name */}
//       <input
//         type="text"
//         name="name"
//         placeholder="Student Name"
//         value={form.name}
//         onChange={handleChange}
//         required
//         className="w-full border p-2 rounded"
//       />

//       {/* Gender */}
//       <select
//         name="gender"
//         value={form.gender}
//         onChange={handleChange}
//         required
//         className="w-full border p-2 rounded"
//       >
//         <option value="">Select Gender</option>
//         <option value="Male">Male</option>
//         <option value="Female">Female</option>
//       </select>

//       {/* DOB */}
//       <input
//         type="date"
//         name="dob"
//         value={form.dob}
//         onChange={handleChange}
//         required
//         className="w-full border p-2 rounded"
//       />

//       {/* Mobile */}
//       <input
//         type="text"
//         name="mobile"
//         placeholder="Mobile Number"
//         value={form.mobile}
//         onChange={handleChange}
//         required
//         className="w-full border p-2 rounded"
//       />

//       {/* Department */}
//       <input
//         type="text"
//         name="department"
//         placeholder="Department (e.g. BCA, CS)"
//         value={form.department}
//         onChange={handleChange}
//         required
//         className="w-full border p-2 rounded"
//       />

//       {/* Annual Fees */}
//       <input
//         type="number"
//         name="annualFees"
//         placeholder="Annual Fees"
//         value={form.annualFees}
//         onChange={handleChange}
//         required
//         className="w-full border p-2 rounded"
//       />

//       {/* Buttons */}
//       <div className="flex justify-end gap-2 pt-3">
     
//         <button
//           type="button"
//           onClick={onClose}
//           className="px-4 py-2 border rounded"
//         >
//           Cancel
//         </button>

//         <button
//           type="submit"
//           className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//         >
//           Save
//         </button>
//       </div>
//     </form>
//   );
// };

// export default StudentForm;


import { useEffect, useState } from "react";
import API from "../api/api";
import{FiUser, FiPhone,FiBook, FiCalendar} from "react-icons/fi";
import IconInput from "./IconInput";
import toast from "react-hot-toast";
const StudentForm = ({ onClose, refresh, editData }) => {
  const [form, setForm] = useState({
    name: "",
    gender: "",
    dob: "",
    mobile: "",
    department: "",
    annualFees: ""
  });

  useEffect(() => {
    if (editData) {
      setForm({
        name: editData.name,
        gender: editData.gender,
        dob: editData.dob.split("T")[0],
        mobile: editData.mobile,
        department: editData.department,
        annualFees: editData.annualFees
      });
    }
  }, [editData]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (editData) {
      await API.put(`/students/${editData._id}`, form);
      toast.success("Student updated successfully");
    } else {
      await API.post("/students", form);
      toast.success("Student added successfully");
    }

    refresh();     
    onClose();     

  } catch (error) {
    toast.error("Failed to save student");
  }
};


  return (
  <form 
  onSubmit={handleSubmit}
  className="space-y-4 bg-white p-6 rounded-lg shadow-sm">
  <h3 className="text-xl font-semibold mb-4">
    {editData ? "Edit Student" : "Add Student"}
  </h3>

  <IconInput
    icon={FiUser}
    name="name"
    placeholder="Student Name"
    value={form.name}
    onChange={handleChange}
    required
  />

  <select
    name="gender"
    value={form.gender}
    onChange={handleChange}
    className="w-full py-2 px-3 border border-gray-300 rounded-lg"
    required
  >
    <option value="">Select Gender</option>
    <option value="Male">Male</option>
    <option value="Female">Female</option>
  </select>

  <IconInput
    icon={FiCalendar}
    type="date"
    name="dob"
    value={form.dob}
    onChange={handleChange}
    required
  />

  <IconInput
    icon={FiPhone}
    name="mobile"
    placeholder="Mobile Number"
    value={form.mobile}
    onChange={handleChange}
    required
  />


  <IconInput
    icon={FiBook}
    name="department"
    placeholder="Department"
    value={form.department}
    onChange={handleChange}
    required
  />

  <IconInput
  icon={FiBook}
  type="number"
  name="annualFees"
  placeholder="Annual Fees"
  value={form.annualFees}
  onChange={handleChange}
  required
  />

  <div className="flex justify-end gap-3 pt-2">
    <button
      type="button"
      onClick={onClose}
      className="px-4 py-2 border rounded-lg"
    >
      Cancel
    </button>

    <button
      type="submit"
      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
    >
      Save
    </button>
  </div>
</form>
  );
};

export default StudentForm;

