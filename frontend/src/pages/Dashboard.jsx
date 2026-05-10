// import { useEffect,useState } from "react";
// import API from "../api/api";
// import Layout from "../layout/Layout";

// const Dashboard=()=>{
//     const [stats,setStats]=useState(null);

//     useEffect(()=>{
//         const fetchStats=async()=>{
//             try{
//                 const{data}=await API.get("/dashboard");
//                 setStats(data);
//             } catch(error){
//                 console.log(error);
//             }
//         };
//         fetchStats();
//     },[]);

//     if(!stats) return <p>Loading...</p>;


//     return(
//         <Layout>
             
//           <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
//   <div className="max-w-6xl mx-auto">
//           <h2 className="text-2xl font-semibold mb-6">
//   📊 Dashboard
// </h2>
//             <div style={style.grid}>
//                 <div style={style.card}>
//                  <h3>Total Students</h3>
//                  <p>{stats.totalStudents}</p>
//                 </div>

//                 <div style={style.card}>
//                  <h3>Total Teachers</h3>
//                  <p>{stats.totalTeachers}</p>
//                 </div>

//                  <div style={style.card}>
//                  <h3>Total Departments</h3>
//                  <p>{stats.totalDepartments}</p>
//                 </div>

//                 <div style={style.card}>
//                  <h3>Total Fees Collected</h3>
//                  <p>₹ {stats.fees}</p>
//                 </div>
//                  </div> 
//                  </div>
//                   </div>
//         </Layout>
  
//     );
// };



// const style={
//     grid:{
//         display:"grid",
//         gridTemplateColumns:"repeat(4, 1fr)",
//         gap:"20px",
//         marginTop:"20px"
//     },

//     card:{
//         background:"#fff",
//         padding:"20px",
//         borderRadius:"8px",
//         boxShadow:"0 0 5px rgba(0,0,0,0.1)",
//         textAlign:"center"
//     }
// };

// export default Dashboard;



import { useEffect, useState } from "react";
import API from "../api/api";
import Layout from "../layout/Layout";

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await API.get("/dashboard");
        setStats(data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchStats();
  }, []);

  if (!stats) return <p className="p-6">Loading...</p>;

  return (
    <Layout>

      <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
        <div className="max-w-6xl mx-auto">

          {/* Page Title */}
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            📊 Dashboard
          </h2>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Students */}
            <div className="bg-white p-6 rounded-lg shadow text-center hover:shadow-md transition">
              <div className="text-3xl mb-2">👨‍🎓</div>
              <h3 className="text-gray-600">Total Students</h3>
              <p className="text-2xl font-bold">{stats.totalStudents}</p>
            </div>

            {/* Teachers */}
            <div className="bg-white p-6 rounded-lg shadow text-center hover:shadow-md transition">
              <div className="text-3xl mb-2">👩‍🏫</div>
              <h3 className="text-gray-600">Total Teachers</h3>
              <p className="text-2xl font-bold">{stats.totalTeachers}</p>
            </div>

            {/* Departments */}
            <div className="bg-white p-6 rounded-lg shadow text-center hover:shadow-md transition">
              <div className="text-3xl mb-2">🏫</div>
              <h3 className="text-gray-600">Total Departments</h3>
              <p className="text-2xl font-bold">{stats.totalDepartments}</p>
            </div>

            {/* Fees */}
            <div className="bg-white p-6 rounded-lg shadow text-center hover:shadow-md transition">
              <div className="text-3xl mb-2">💰</div>
              <h3 className="text-gray-600">Total Fees Collected</h3>
              <p className="text-2xl font-bold">₹ {stats.fees}</p>
            </div>

          </div>

        </div>
      </div>

    </Layout>
  );
};

export default Dashboard;

