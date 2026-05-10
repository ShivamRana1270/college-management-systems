import { useState, useEffect } from "react";
import API from "../api/api";

const DepartmentForm=({editData, refresh, onClose})=>{
    const [form, setForm]=useState({
        name:"",
        description:"",
        duration:""
    });

     useEffect(() => {
    if (editData) {
      setForm({
        name: editData.name || "",
        description: editData.description || "",
        duration: editData.duration|| "",
        
      });
    }
  }, [editData]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

   
    try{
    if (editData) {
      await API.put(`/departments/${editData._id}`, form);
    } else {
      await API.post("/departments", form);
    }

    refresh();
    onClose();
  }catch(error){
    alert("Failed to save department");
  }
};

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <h3 className="text-xl font-semibold">
        {editData ? "Edit Department" : "Add Department"}
      </h3>
      <input
     
        name= "name"
        placeholder="Department Name"
        value={form.name}
        onChange={handleChange}
        required 
        className="w-full border p-2"/>
      
         
        <textarea
         name="description"
         value={form.description}
         onChange={handleChange}
         placeholder="Department Description"
         className="w-full border p-2 rounded-lg"
         rows="4"
         required
/>
  

      
         <input
         name="duration"
         placeholder="Duration (e.g. 4 Years)"
         value={form.duration}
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
export default DepartmentForm;