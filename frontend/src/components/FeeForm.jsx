import { useEffect, useState } from "react";
import API from "../api/api";

const FeeForm = ({ editData, refresh, onClose }) => {
  const [students, setStudents] = useState([]);

  const [form, setForm] = useState({
    studentName: "",
    amount: "",
    paymentMode: "Cash"
  });

  // Fetch students
  useEffect(() => {
    const fetchStudents = async () => {
      const { data } = await API.get("/students");
      setStudents(data);
    };
    fetchStudents();
  }, []);

  // Fill form in edit mode
  useEffect(() => {
    if (editData) {
      setForm({
        studentName: editData.studentName || "",
        amount: editData.amount || "",
        paymentMode: editData.paymentMode || "Cash"
      });
    }
  }, [editData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔒 FRONTEND VALIDATION (IMPORTANT)
    if (!form.studentName) {
      alert("Please select a student");
      return;
    }

    if (!form.amount || Number(form.amount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    const payload = {
      studentName: form.studentName,
      amount: Number(form.amount),
      paymentMode: form.paymentMode
    };

    console.log("SENDING FEE:", payload);

    try {
      if (editData) {
        await API.put(`/fees/${editData._id}`, payload);
      } else {
        await API.post("/fees", payload);
      }

      refresh();
      onClose();
    } catch (error) {
      console.error("FEE SAVE ERROR:", error.response?.data || error.message);
      alert("Failed to save fee");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <h3 className="text-xl font-semibold">
        {editData ? "Edit Fee" : "Add Fee"}
      </h3>

      {/* STUDENT DROPDOWN */}
      <select
        name="studentName"
        value={form.studentName}
        onChange={handleChange}
        required
        className="w-full border p-2"
      >
        <option value="">-- Select Student --</option>
        {students.map((s) => (
          <option key={s._id} value={s.name}>
            {s.name}
          </option>
        ))}
      </select>

      {/* AMOUNT */}
      <input
        type="number"
        name="amount"
        placeholder="Amount"
        value={form.amount}
        onChange={handleChange}
        required
        className="w-full border p-2"
      />

      {/* PAYMENT MODE */}
      <select
        name="paymentMode"
        value={form.paymentMode}
        onChange={handleChange}
        className="w-full border p-2"
      >
        <option value="Cash">Cash</option>
        <option value="UPI">UPI</option>
        <option value="Bank">Bank</option>
        <option value="Card">Card</option>
      </select>

      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onClose}
          className="border px-4 py-2"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2"
        >
          Save
        </button>
      </div>
    </form>
  );
};

export default FeeForm;
