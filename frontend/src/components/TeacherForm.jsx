import { useEffect, useState } from "react";
import API from "../api/api";

const TeacherForm = ({ onClose, refresh, editData }) => {
  const [form, setForm] = useState({
    name: "",
    gender: "",
    dob: "",
    mobile: "",
    department: "",
    address: ""
  });

  useEffect(() => {
    if (editData) {
      setForm({
        name: editData.name || "",
        gender: editData.gender || "",
        dob: editData.dob ? editData.dob.split("T")[0]: "",
        mobile: editData.mobile || "",
        department: editData.department || "",
        annualFees: editData.annualFees || ""
      });
    }
  }, [editData]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

   
    try{
    if (editData) {
      await API.put(`/teachers/${editData._id}`, form);
    } else {
      await API.post("/teachers", form);
    }

    refresh();
    onClose();
  }catch(error){
    alert("Failed to save teacher");
  }
};

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <h3 className="text-xl font-semibold">
        {editData ? "Edit Teacher" : "Add Teacher"}
      </h3>
      <input
        type="text"
        name= "name"
        placeholder="Teacher Name"
        value={form.name}
        onChange={handleChange}
        required 
        className="w-full border p-2"/>
      
         <select
         name="gender"
         value={form.gender}
         onChange={handleChange}
         required
         className="w-full border p-2"
         >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            

         </select>

         <input
         type="date"
         name="dob"
         value={form.dob}
         onChange={handleChange}
         required
         className="w-full border p-2"
         />
  

      <input
         
         name="mobile"
         placeholder="Mobile"
         value={form.mobile}
         onChange={handleChange}
         required
         className="w-full border p-2"
         />
         <input
         name="department"
         placeholder="Department"
         value={form.department}
         onChange={handleChange}
         required
         className="w-full border p-2"
         />
        <textarea
         name="address"
         placeholder="Address"
         value={form.address}
         onChange={handleChange}
         required
         className="w-full border p-2"
         />

         <div className="flex justify-end gap-2 pt-2">
            <button
            type="button"
            onClick={onclose}
            className="border px-4 py-2"
            >Cancel</button>

            <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2"
            >Save</button>

         </div>
      
    </form>
  );
};

export default TeacherForm;

