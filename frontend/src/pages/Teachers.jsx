// import { useEffect,useState } from "react";
// import API from "../api/api";
// import Layout from "../layout/Layout";
// import Modal from "../components/Modal";
// import TeacherForm from "../components/TeacherForm";
// import toast from "react-hot-toast";

// const Teachers=()=>{
//     const[teachers,setTeachers]=useState([]);
//     const[loading,setLoading]=useState([]);

//     const[showModal,setShowModal]= useState(false);
//     const[editTeacher,setEditTeacher]= useState(null);

//     useEffect(()=>{
//         fetchTeachers();
//     },[]);

//     const fetchTeachers=async()=>{
//         try{
//             const{data}=await API.get("/teachers");
//             setTeachers(data);
//         }catch(error){
//             console.error("Error fetching teachers:",error);
//         }finally{setLoading(false);}
//     };

//     const handleDelete=async (id)=>{
//         if(!window.confirm("Delete this teacher?")) return;

//         try{
//             await API.delete(`/teachers/${id}`);
//             setTeachers(teachers.filter(t=>t._id !== id));

//         } catch{
//             toast.error("Failed to delete teacher");
//         }
//     };


//     return(
//         <Layout>
//             <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
//   <div className="max-w-6xl mx-auto">
//            <div className="flex justify-between items-center mb-6">
//        <h2 className="text-2xl font-semibold flex items-center gap-2">
//   👩‍🏫 Teachers
// </h2>

//         <button
//           onClick={() => {
//             setEditTeacher(null);
//             setShowModal(true);
//           }}
//           className="bg-blue-600 text-white px-4 py-2 rounded"
//         >
//           + Add Teacher
//         </button>
//       </div>

//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="w-full bg-white border">
//             <thead className="bg-gray-100">
//               <tr>
//                 {["Name", "Gender", "DOB", "Mobile", "Department", "Address", "Actions"]
//                   .map(h => (
//                     <th key={h} className="border p-2 text-left">{h}</th>
//                   ))}
//               </tr>
//             </thead>

//             <tbody>
//               {teachers.length === 0 ? (
//                 <tr>
//                   <td colSpan="7" className="text-center p-4">
//                     No teachers found
//                   </td>
//                 </tr>
//               ) : (
//                 teachers.map(teacher => (
//                   <tr key={teacher._id} className="border-t">
//                     <td className="p-2">{teacher.name}</td>
//                     <td className="p-2">{teacher.gender}</td>
//                     <td className="p-2">
//                       {new Date(teacher.dob).toLocaleDateString()}
//                     </td>
//                     <td className="p-2">{teacher.mobile}</td>
//                     <td className="p-2">{teacher.department}</td>
//                     <td className="p-2">{teacher.address}</td>
//                     <td className="p-2">
//                       <button
//                         onClick={() => {
//                           setEditTeacher(teacher);
//                           setShowModal(true);
//                         }}
//                         className="bg-green-600 text-white px-2 py-1 mr-2 rounded"
//                       >
//                         Edit
//                       </button>

//                       <button
//                         onClick={() => handleDelete(teacher._id)}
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
//           <TeacherForm
//             editData={editTeacher}
//             refresh={fetchTeachers}
//             onClose={() => setShowModal(false)}
//           />
//         </Modal>
//       )}
//       </div>
//       </div>
//         </Layout>
//     );
// };

// export default Teachers;



import { useEffect, useState } from "react";
import API from "../api/api";
import Layout from "../layout/Layout";
import Modal from "../components/Modal";
import TeacherForm from "../components/TeacherForm";
import toast from "react-hot-toast";

const Teachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editTeacher, setEditTeacher] = useState(null);

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      const { data } = await API.get("/teachers");
      setTeachers(data);
    } catch (error) {
      console.error("Error fetching teachers:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this teacher?")) return;

    try {
      await API.delete(`/teachers/${id}`);
      setTeachers(teachers.filter((t) => t._id !== id));
      toast.success("Teacher deleted");
    } catch {
      toast.error("Failed to delete teacher");
    }
  };

  return (
    <Layout>
      <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
        <div className="max-w-6xl mx-auto">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">

            <h2 className="text-2xl font-semibold flex items-center gap-2">
              👩‍🏫 Teachers
            </h2>

            <button
              onClick={() => {
                setEditTeacher(null);
                setShowModal(true);
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded whitespace-nowrap hover:bg-blue-700"
            >
              + Add Teacher
            </button>

          </div>

          {loading ? (
            <p>Loading...</p>
          ) : (

            <div className="overflow-x-auto bg-white rounded shadow">

              <table className="min-w-[900px] w-full border border-gray-300">

                <thead className="bg-gray-100">
                  <tr>
                    {[
                      "Name",
                      "Gender",
                      "DOB",
                      "Mobile",
                      "Department",
                      "Address",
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
                  {teachers.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center p-4">
                        No teachers found
                      </td>
                    </tr>
                  ) : (
                    teachers.map((teacher) => (
                      <tr
                        key={teacher._id}
                        className="border-t hover:bg-gray-50"
                      >
                        <td className="px-4 py-2 whitespace-nowrap">
                          {teacher.name}
                        </td>

                        <td className="px-4 py-2 whitespace-nowrap">
                          {teacher.gender}
                        </td>

                        <td className="px-4 py-2 whitespace-nowrap">
                          {new Date(teacher.dob).toLocaleDateString()}
                        </td>

                        <td className="px-4 py-2 whitespace-nowrap">
                          {teacher.mobile}
                        </td>

                        <td className="px-4 py-2 whitespace-nowrap">
                          {teacher.department}
                        </td>

                        <td className="px-4 py-2">
                          {teacher.address}
                        </td>

                        <td className="px-4 py-2 whitespace-nowrap">

                          <button
                            onClick={() => {
                              setEditTeacher(teacher);
                              setShowModal(true);
                            }}
                            className="bg-green-600 text-white px-3 py-1 rounded mr-2 whitespace-nowrap hover:bg-green-700"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(teacher._id)}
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
              <TeacherForm
                editData={editTeacher}
                refresh={fetchTeachers}
                onClose={() => setShowModal(false)}
              />
            </Modal>
          )}

        </div>
      </div>
    </Layout>
  );
};

export default Teachers;