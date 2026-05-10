// import { useEffect,useState } from "react";
// import API from "../api/api";
// import Layout from "../layout/Layout";
// import Modal from "../components/Modal";
// import StudentForm from "../components/StudentForm";

// const Students=()=>{
   
//     const[students,setStudents]=useState([]);
//     const[loading,setLoading]=useState([]);

//      const[showModal,setShowModal]=useState(false);
//     const[editStudent,setEditStudent]=useState(null);

//     useEffect(()=>{
//         fetchStudents();
//     },[]);

//     const fetchStudents=async()=>{
//         try{
//             const{data}=await API.get("/students");
//             setStudents(data);
//         }catch(error){
//             console.log("Error fetching students:",error);
            
//         }finally{setLoading(false);}
//     };

//     const handleDelete=async(id)=>{
//         if(!window.confirm("Are you sure you want to delete this student?")) return;

//         try{
//             await API.delete(`/students/${id}`);
//             setStudents(students.filter((s)=>s._id !== id));
//         } catch(error){
//             alert("Failed to delete student");
//         }
//     };


//     return(
//         <Layout>
//             <div className="flex justify-between items-center mb-6">
//                 <h2 className="text-2xl font-semibold">Students</h2>
//                 <button style={style.addBtn} onClick={()=>{
//                     setEditStudent(null);
//                     setShowModal(true);
//                 }}>+ Add Student</button>
//             </div>


//             {loading ? (
//                 <p>Loading...</p>
//             ):(
             
//                 <table style={style.table}>
//                  <thead>
//                     <tr>
//                         <th>Name</th>
//                         <th>Gender</th>
//                         <th>DOB</th>
//                         <th>Mobile</th>
//                         <th>Department</th>
//                         <th>Annual Fees</th>
//                         <th>Actions</th>
//                     </tr>
//                  </thead>
//                  <tbody>
//                     {students.length === 0 ?(
//                         <tr>
//                             <td colSpan="7" style={{textAlign:"center"}}>No Student Found</td>
//                         </tr>
//                     ):(
//                         students.map((student)=>(
//                             <tr key={student._id}>
//                             <td>{student.name}</td>
//                             <td>{student.gender}</td>
//                             <td>{new Date(student.dob).toLocalDateString()}</td>
//                              <td>{student.mobile}</td>
//                              <td>{student.department}</td>
//                              <td>₹ {student.annualFees}</td>
//                              <td>
//                                 <button style={style.editBtn} onClick={()=>{
//                                     setEditStudent(student);
//                                     setshowModal(true);
//                                 }}>Edit</button>
//                                 <button style={style.deleteBtn} 
//                                 onClick={()=> handleDelete(students._id)}
//                                 >Delete</button>
//                              </td>
//                             </tr>
//                         ))
//                     )}
//                  </tbody>
//                 </table>
//             )}
//         </Layout>
//     );
// };

// const style={
//     header:{
//         display:"flex",
//         justifyContent:"space-between",
//         alignItems:"center",
//         marginBottom:"20px"
//     },
//     addBtn:{
//         padding:"8px 12px",
//         background:"#4f46e5",
//         color:"#fff",
//         border:"none",
//         borderRadius:"4px",
//         cursor:"pointer"
//     },
//     table:{
//         width:"100%",
//         borderCollaps:"collaps",
//         background:"#fff"
//     },
//     editBtn:{
//         marginRight:"5px",
//         padding:"4px 8px",
//         background:"#22c55e",
//         color:"#fff",
//         border:"none",
//         borderRadius:"4px",
//         cursor:"pointer"
//     },
//     deleteBtn:{
//       padding:"4px 8px",
//       border:"#ef4444",
//       color:"#fff",
//        border:"none",
//          borderRadius:"4px",
//         cursor:"pointer"
//     }
// };

// {showModal &&(
//     <Model onClose={()=> setshowModal(false)}>
//         <StudentForm
//         editData={editStudent}
//         onClose={()=> setshowModal(false)}
//         refresh={fetchStudents}
//         />

//     </Model>
// )}

// export default Students;


// import { useEffect, useState } from "react";
// import API from "../api/api";
// import Layout from "../layout/Layout";
// import Modal from "../components/Modal";
// import StudentForm from "../components/StudentForm";
// import toast from "react-hot-toast";

// const Students = () => {
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [showModal, setShowModal] = useState(false);
//   const [editStudent, setEditStudent] = useState(null);

//   useEffect(() => {
//     fetchStudents();
//   }, []);

//   const fetchStudents = async () => {
//     try {
//       const { data } = await API.get("/students");
//       setStudents(data);
//     } catch (error) {
//       console.error("Error fetching students:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this student?")) return;

//     try {
//       await API.delete(`/students/${id}`);
//       setStudents(students.filter((s) => s._id !== id));
//     } catch (error) {
//       toast.error("Failed to delete student");
//     }
//   };

//   return (
//     <Layout>
//       <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
//   <div className="max-w-6xl mx-auto">
//       <div className="flex justify-between items-center mb-6">
//        <h2 className="text-2xl font-semibold mb-6">
//   👨‍🎓 Students
// </h2>

//         <button
//           onClick={() => {
//             setEditStudent(null);
//             setShowModal(true);
//           }}
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           + Add Student
//         </button>
//       </div>

//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="w-full bg-white rounded shadow">
//             <thead className="bg-gray-100">
//               <tr>
//                 <th className="p-2 text-left">Name</th>
//                 <th className="p-2 text-left">Gender</th>
//                 <th className="p-2 text-left">DOB</th>
//                 <th className="p-2 text-left">Mobile</th>
//                 <th className="p-2 text-left">Department</th>
//                 <th className="p-2 text-left">Annual Fees</th>
//                 <th className="p-2 text-center">Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {students.length === 0 ? (
//                 <tr>
//                   <td colSpan="7" className="text-center p-4">
//                     No students found
//                   </td>
//                 </tr>
//               ) : (
//                 students.map((student) => (
//                   <tr key={student._id} className="border-t">
//                     <td className="p-2">{student.name}</td>
//                     <td className="p-2">{student.gender}</td>
//                     <td className="p-2">
//                       {new Date(student.dob).toLocaleDateString()}
//                     </td>
//                     <td className="p-2">{student.mobile}</td>
//                     <td className="p-2">{student.department}</td>
//                     <td className="p-2">₹ {student.annualFees}</td>
//                     <td className="p-2 text-center">
//                       <button
//                         onClick={() => {
//                           setEditStudent(student);
//                           setShowModal(true);
//                         }}
//                         className="bg-green-600 text-white px-2 py-1 rounded mr-2 hover:bg-green-700"
//                       >
//                         Edit
//                       </button>

//                       <button
//                         onClick={() => handleDelete(student._id)}
//                         className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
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
//           <StudentForm
//             editData={editStudent}
//             onClose={() => setShowModal(false)}
//             refresh={fetchStudents}
//           />
//         </Modal>
//       )}
//       </div>
//       </div>
//     </Layout>
//   );
// };

// export default Students;



import { useEffect, useState } from "react";
import API from "../api/api";
import Layout from "../layout/Layout";
import Modal from "../components/Modal";
import StudentForm from "../components/StudentForm";
import toast from "react-hot-toast";

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editStudent, setEditStudent] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const { data } = await API.get("/students");
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      await API.delete(`/students/${id}`);
      setStudents(students.filter((s) => s._id !== id));
      toast.success("Student deleted");
    } catch {
      toast.error("Failed to delete student");
    }
  };

  return (
    <Layout>
      <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
        <div className="max-w-6xl mx-auto">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">

            <h2 className="text-2xl font-semibold flex items-center gap-2">
              👨‍🎓 Students
            </h2>

            <button
              onClick={() => {
                setEditStudent(null);
                setShowModal(true);
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded whitespace-nowrap hover:bg-blue-700"
            >
              + Add Student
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
                      "Annual Fees",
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
                  {students.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center p-4">
                        No students found
                      </td>
                    </tr>
                  ) : (
                    students.map((student) => (
                      <tr
                        key={student._id}
                        className="border-t hover:bg-gray-50"
                      >
                        <td className="px-4 py-2 whitespace-nowrap">
                          {student.name}
                        </td>

                        <td className="px-4 py-2 whitespace-nowrap">
                          {student.gender}
                        </td>

                        <td className="px-4 py-2 whitespace-nowrap">
                          {new Date(student.dob).toLocaleDateString()}
                        </td>

                        <td className="px-4 py-2 whitespace-nowrap">
                          {student.mobile}
                        </td>

                        <td className="px-4 py-2 whitespace-nowrap">
                          {student.department}
                        </td>

                        <td className="px-4 py-2 whitespace-nowrap">
                          ₹ {student.annualFees}
                        </td>

                        <td className="px-4 py-2 whitespace-nowrap text-center">

                          <button
                            onClick={() => {
                              setEditStudent(student);
                              setShowModal(true);
                            }}
                            className="bg-green-600 text-white px-3 py-1 rounded mr-2 whitespace-nowrap hover:bg-green-700"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(student._id)}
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
              <StudentForm
                editData={editStudent}
                onClose={() => setShowModal(false)}
                refresh={fetchStudents}
              />
            </Modal>
          )}

        </div>
      </div>
    </Layout>
  );
};

export default Students;