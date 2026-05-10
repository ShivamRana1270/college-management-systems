// import Sidebar from "../components/Sidebar";
// import Navbar from "../components/Navbar";

// const Layout = ({ children }) => {
//   return (
//     <div className="min-h-screen bg-gray-100 flex">

//       {/* Sidebar */}
//       <aside className="w-64 bg-slate-800 text-white">
//         <Sidebar />
//       </aside>

//       {/* Main Section */}
//       <div className="flex-1 flex flex-col">

//         {/* Navbar */}
//         <Navbar />

//         {/* Page Content */}
//         <main className="p-6">
//           {children}
//         </main>

//       </div>
//     </div>
//   );
// };

// export default Layout;


import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col sm:flex-row">

      {/* Sidebar */}
      <aside className="w-full sm:w-64 bg-slate-800 text-white">
        <Sidebar />
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="p-4 overflow-x-auto">
          {children}
        </main>

      </div>

    </div>
  );
};

export default Layout;