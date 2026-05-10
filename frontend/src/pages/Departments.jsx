// import { useEffect,useState } from "react";
// import API from "../api/api";
// import Layout from "../layout/Layout";
// import Modal from "../components/Modal";
// import DepartmentForm from "../components/DepartmentForm";
// import toast from "react-hot-toast";

// const Departments=()=>{
//     const[departments,setDepartments]=useState([]);
//     const[loading,setLoading]=useState([]);

//     const [showModal,setShowModal]=useState(false);
//     const [editDepartment,setEditDepartment]=useState(null);

//     useEffect(()=>{
//         fetchDepartments();
//     },[]);

//     const fetchDepartments=async()=>{
//         try{
//             const{data}=await API.get("/departments");
//             setDepartments(data);
//         }catch(error){
//             console.error("Error fetching departments:",error);
//         }finally{setLoading(false);}
//     };

//     const handleDelete=async (id)=>{
//         if(!window.confirm("Delete this department?"))return;

//         try{
//             await API.delete(`/departments/${id}`);
//             setDepartments(departments.filter(d => d._id !== id));
//         } catch{
//             toast.error("Failed to delete department");
//         }
//     };


//     return(
//         <Layout>
//               <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
//   <div className="max-w-6xl mx-auto">
//             <div className="flex justify-between items-center mb-6">
//                <h2 className="text-2xl font-semibold flex items-center gap-2">
//   🏫 Departments
// </h2>
//                 <button onClick={()=>{
//                     setEditDepartment(null);
//                     setShowModal(true);
//                 }}
//                 className="bg-blue-600 text-white px-4 py-2 rounded"
//                 >+ Add Department</button>
//             </div>


//             {loading ? (
//                 <p>Loading...</p>
//             ):(
              
//                 <div className="overflow-x-auto">
//                 <table className="w-full bg-white border">
//                  <thead className="bg-grey-100">
//                     <tr>
//                         {["Name","Description","Duration","Actions"].map(h=>(
//                            <th key={h} className="border p-2 text-left">{h}</th> 
//                         ))}
                       
//                     </tr>
//                  </thead>
//                  <tbody>
//                     {departments.length === 0 ?(
//                         <tr>
//                             <td colSpan="4" className="text-center p-4">No Departments Found</td>
//                         </tr>
//                     ):(
//                         departments.map((dept)=>(
//                             <tr key={dept._id} className="border-t">
//                             <td className="p-2">{dept.name}</td>
//                             <td className="p-2">{dept.description}</td>
//                             <td className="p-2">{dept.duration}</td>
//                              <td className="p-2">
//                                 <button onClick={()=>{
//                                     setEditDepartment(dept);
//                                         setShowModal(true);
//                                 }} 
//                                 className="bg-green-600 text-white px-2 py-1 mr-2 rounded"
//                                 >Edit</button>
//                                 <button onClick={()=> handleDelete(dept._id)}
//                                     className="bg-red-600 text-white px-2 py-1 rounded"
//                                     >Delete</button>
//                              </td>
//                             </tr>
//                         ))
//                     )}
//                  </tbody>
//                 </table>
//                 </div>
//             )}

//             {showModal && (
//                 <Modal onClose={()=> setShowModal(false)}>
//                 <DepartmentForm
//                 editData={editDepartment}
//                 refresh={fetchDepartments}
//                 onClose={()=> setShowModal(false)}/>
//                 </Modal>
//             )}
//               </div>
// </div>
//         </Layout>
//     );
// };

// export default Departments;




import { useEffect, useState } from "react";
import API from "../api/api";
import Layout from "../layout/Layout";
import Modal from "../components/Modal";
import DepartmentForm from "../components/DepartmentForm";
import toast from "react-hot-toast";

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editDepartment, setEditDepartment] = useState(null);

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const { data } = await API.get("/departments");
      setDepartments(data);
    } catch (error) {
      console.error("Error fetching departments:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this department?")) return;

    try {
      await API.delete(`/departments/${id}`);
      setDepartments(departments.filter((d) => d._id !== id));
      toast.success("Department deleted");
    } catch {
      toast.error("Failed to delete department");
    }
  };

  return (
    <Layout>
      <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
        <div className="max-w-6xl mx-auto">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
            <h2 className="text-2xl font-semibold flex items-center gap-2">
              🏫 Departments
            </h2>

            <button
              onClick={() => {
                setEditDepartment(null);
                setShowModal(true);
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded whitespace-nowrap hover:bg-blue-700"
            >
              + Add Department
            </button>
          </div>

          {/* Table */}
          {loading ? (
            <p>Loading...</p>
          ) : (
            <div className="overflow-x-auto bg-white rounded shadow">

              <table className="min-w-[700px] w-full border border-gray-300">

                <thead className="bg-gray-100">
                  <tr>
                    {["Name", "Description", "Duration", "Actions"].map((h) => (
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
                  {departments.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center p-4">
                        No Departments Found
                      </td>
                    </tr>
                  ) : (
                    departments.map((dept) => (
                      <tr
                        key={dept._id}
                        className="border-t hover:bg-gray-50"
                      >
                        <td className="px-4 py-2 whitespace-nowrap">
                          {dept.name}
                        </td>

                        <td className="px-4 py-2">
                          {dept.description}
                        </td>

                        <td className="px-4 py-2 whitespace-nowrap">
                          {dept.duration}
                        </td>

                        <td className="px-4 py-2 whitespace-nowrap">

                          <button
                            onClick={() => {
                              setEditDepartment(dept);
                              setShowModal(true);
                            }}
                            className="bg-green-600 text-white px-3 py-1 rounded mr-2 whitespace-nowrap hover:bg-green-700"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(dept._id)}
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

          {/* Modal */}
          {showModal && (
            <Modal onClose={() => setShowModal(false)}>
              <DepartmentForm
                editData={editDepartment}
                refresh={fetchDepartments}
                onClose={() => setShowModal(false)}
              />
            </Modal>
          )}

        </div>
      </div>
    </Layout>
  );
};

export default Departments;