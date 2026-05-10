// import {Link} from "react-router-dom";

// const Sidebar=()=>{
//     return(
//         <div style={style.sidebar}>
//             <h2 style={style.logo}>College</h2>
//             <nav>
//                 <Link style={style.link} to="/dashboard">Dashboard</Link>
//                 <Link style={style.link} to="/students">Students</Link>
//                 <Link style={style.link} to="/teachers">Teachers</Link>
//                 <Link style={style.link} to="/departments">Departments</Link>
//                 <Link style={style.link} to="/fees">Fees</Link>
//             </nav>
//         </div>
//     );
// };

// const style={
//     sidebar:{
//         width:"200px",
//         background:"#1e293b", color:"#fff",  padding:"20px"
//     },

//     logo:{
//         textAlign:"center",
//         marginBottom:"20px"
//     },
//     link:{
//         display:"block", color:"#fff", textDecoration:"none", margin:"10px 0"
//     }
// };

// export default Sidebar;




import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-56 min-h-screen bg-slate-800 text-white p-6">

      {/* Logo */}
      <h2 className="text-2xl font-bold text-center mb-8 tracking-wide">
        🎓 College
      </h2>

      {/* Navigation */}
      <nav className="flex flex-col gap-4">

        <Link 
          to="/dashboard" 
          className="text-lg hover:text-gray-300 transition"
        >
          📊 Dashboard
        </Link>

        <Link 
          to="/students" 
          className="text-lg hover:text-gray-300 transition"
        >
          👨‍🎓 Students
        </Link>

        <Link 
          to="/teachers" 
          className="text-lg hover:text-gray-300 transition"
        >
          👩‍🏫 Teachers
        </Link>

        <Link 
          to="/departments" 
          className="text-lg hover:text-gray-300 transition"
        >
          🏫 Departments
        </Link>

        <Link 
          to="/fees" 
          className="text-lg hover:text-gray-300 transition"
        >
          💰 Fees
        </Link>

      </nav>

    </div>
  );
};

export default Sidebar;