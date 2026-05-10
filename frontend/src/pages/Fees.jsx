// import { useEffect, useState } from "react";
// import API from "../api/api";
// import Layout from "../layout/Layout";
// import Modal from "../components/Modal";
// import FeeForm from "../components/FeeForm";
// import toast from "react-hot-toast";

// const Fees = () => {
//   const [fees, setFees] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [showModal, setShowModal] = useState(false);
//   const [editFee, setEditFee] = useState(null);

//   useEffect(() => {
//     fetchFees();
//   }, []);

//   const fetchFees = async () => {
//     try {
//       const { data } = await API.get("/fees");
//       console.log("Fees From Backend", data);
//       setFees(data);
//     } catch (error) {
//       console.error("Error fetching fees:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this fee record?")) return;

//     try {
//       await API.delete(`/fees/${id}`);
//       setFees(fees.filter(f => f._id !== id));
//     } catch {
//       toast.error("Failed to delete fee record");
//     }
//   };

//   return (
//     <Layout>
//        <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
//   <div className="max-w-6xl mx-auto">
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-2xl font-semibold flex items-center gap-2">
//   💰 Fees
// </h2>

//         <button
//           onClick={() => {
//             setEditFee(null);
//             setShowModal(true);
//           }}
//           className="bg-blue-600 text-white px-4 py-2 rounded"
//         >
//           + Add Fee
//         </button>
//       </div>

//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="w-full bg-white border">
//             <thead className="bg-gray-100">
//               <tr>
//                 {[
//                   "Student Name",
//                   "Amount",
//                   "Payment Mode",
//                   "Date",
//                   "Actions"
//                 ].map(h => (
//                   <th key={h} className="border p-2 text-left">{h}</th>
//                 ))}
//               </tr>
//             </thead>

//             <tbody>
//               {fees.length === 0 ? (
//                 <tr>
//                   <td colSpan="5" className="text-center p-4">
//                     No fee records found
//                   </td>
//                 </tr>
//               ) : (
//                 fees.map(fee => (
//                   <tr key={fee._id} className="border-t">
//                     <td className="p-2">{fee.studentName}</td>
//                     <td className="p-2">₹ {fee.amount}</td>
//                     <td className="p-2">{fee.paymentMode}</td>
//                     <td className="p-2">
//                       {new Date(fee.date).toLocaleDateString()}
//                     </td>
//                     <td className="p-2">
//                       <button
//                         onClick={() => {
//                           setEditFee(fee);
//                           setShowModal(true);
//                         }}
//                         className="bg-green-600 text-white px-2 py-1 mr-2 rounded"
//                       >
//                         Edit
//                       </button>

//                       <button
//                         onClick={() => handleDelete(fee._id)}
//                         className="bg-red-600 text-white px-2 py-1 rounded"
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {showModal && (
//         <Modal onClose={() => setShowModal(false)}>
//           <FeeForm
//             editData={editFee}
//             refresh={fetchFees}
//             onClose={() => setShowModal(false)}
//           />
//         </Modal>
//       )}
//       </div>
// </div>
//     </Layout>
//   );
// };

// export default Fees;


import { useEffect, useState } from "react";
import API from "../api/api";
import Layout from "../layout/Layout";
import Modal from "../components/Modal";
import FeeForm from "../components/FeeForm";
import toast from "react-hot-toast";

const Fees = () => {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editFee, setEditFee] = useState(null);

  useEffect(() => {
    fetchFees();
  }, []);

  const fetchFees = async () => {
    try {
      const { data } = await API.get("/fees");
      setFees(data);
    } catch (error) {
      console.error("Error fetching fees:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this fee record?")) return;

    try {
      await API.delete(`/fees/${id}`);
      setFees(fees.filter((f) => f._id !== id));
      toast.success("Fee record deleted");
    } catch {
      toast.error("Failed to delete fee record");
    }
  };

  return (
    <Layout>
      <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
        <div className="max-w-6xl mx-auto">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">

            <h2 className="text-2xl font-semibold flex items-center gap-2">
              💰 Fees
            </h2>

            <button
              onClick={() => {
                setEditFee(null);
                setShowModal(true);
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded whitespace-nowrap hover:bg-blue-700"
            >
              + Add Fee
            </button>

          </div>

          {loading ? (
            <p>Loading...</p>
          ) : (

            <div className="overflow-x-auto bg-white rounded shadow">

              <table className="min-w-[700px] w-full border border-gray-300">

                <thead className="bg-gray-100">
                  <tr>
                    {[
                      "Student Name",
                      "Amount",
                      "Payment Mode",
                      "Date",
                      "Actions"
                    ].map((h) => (
                      <th
                        key={h}
                        className="px-4 py-2 border text-left whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {fees.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center p-4">
                        No fee records found
                      </td>
                    </tr>
                  ) : (
                    fees.map((fee) => (
                      <tr
                        key={fee._id}
                        className="border-t hover:bg-gray-50"
                      >
                        <td className="px-4 py-2 whitespace-nowrap">
                          {fee.studentName}
                        </td>

                        <td className="px-4 py-2 whitespace-nowrap">
                          ₹ {fee.amount}
                        </td>

                        <td className="px-4 py-2 whitespace-nowrap">
                          {fee.paymentMode}
                        </td>

                        <td className="px-4 py-2 whitespace-nowrap">
                          {new Date(fee.date).toLocaleDateString()}
                        </td>

                        <td className="px-4 py-2 whitespace-nowrap">

                          <button
                            onClick={() => {
                              setEditFee(fee);
                              setShowModal(true);
                            }}
                            className="bg-green-600 text-white px-3 py-1 rounded mr-2 whitespace-nowrap hover:bg-green-700"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(fee._id)}
                            className="bg-red-600 text-white px-3 py-1 rounded whitespace-nowrap hover:bg-red-700"
                          >
                            Delete
                          </button>

                        </td>
                      </tr>
                    ))
                  )}
                </tbody>

              </table>

            </div>

          )}

          {showModal && (
            <Modal onClose={() => setShowModal(false)}>
              <FeeForm
                editData={editFee}
                refresh={fetchFees}
                onClose={() => setShowModal(false)}
              />
            </Modal>
          )}

        </div>
      </div>
    </Layout>
  );
};

export default Fees;
