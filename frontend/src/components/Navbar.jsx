// import { useNavigate } from "react-router-dom";

// const Navbar = () => {
//   const navigate = useNavigate();

//   const logout = () => {
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   return (
//     <div style={styles.navbar}>
//       <h3>Dashboard</h3>
//       <button onClick={logout} style={styles.button}>
//         Logout
//       </button>
//     </div>
//   );
// };

// const styles = {
//   navbar: {
//     height: "50px",
//     background: "#f8fafc",
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: "0 20px",
//     borderBottom: "1px solid #ddd"
//   },
//   button: {
//     padding: "6px 12px",
//     background: "#ef4444",
//     color: "#fff",
//     border: "none",
//     cursor: "pointer"
//   }
// };


// const Navbar = () => {
//   return (
//     <div className="flex justify-between items-center bg-white border-b px-6 py-3 min-w-[600px]">

//       <h1 className="text-lg font-semibold text-gray-700 whitespace-nowrap">
//         Dashboard
//       </h1>

//       <button className="bg-red-500 text-white px-4 py-2 rounded whitespace-nowrap hover:bg-red-600">
//         Logout
//       </button>

//     </div>
//   );
// };

// export default Navbar;


import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully");
    navigate("/");
  };

  const getTitle = () => {
    const path = location.pathname;

    if (path.includes("students")) return "👨‍🎓 Students";
    if (path.includes("teachers")) return "👩‍🏫 Teachers";
    if (path.includes("departments")) return "🏫 Departments";
    if (path.includes("fees")) return "💰 Fees";

    return "📊 Dashboard";
  };

  return (
    <div className="flex justify-between items-center bg-white border-b px-6 py-3">

      <h1 className="text-lg font-semibold text-gray-700">
        {getTitle()}
      </h1>

      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
      >
        Logout
      </button>

    </div>
  );
};

export default Navbar;