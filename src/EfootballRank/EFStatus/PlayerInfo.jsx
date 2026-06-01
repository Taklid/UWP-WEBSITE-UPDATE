// import React, { useEffect, useState, useCallback, createContext, useContext } from "react";
// import {
//   Trash2,
//   Mail,
//   Phone,
//   MapPin,
//   Droplet,
//   Facebook,
//   Search,
//   Edit,
//   SortAsc,
//   SortDesc,
//   Copy,
//   RefreshCw,
//   Filter,
//   AlertTriangle,
//   CheckCircle,
//   XCircle,
// } from "lucide-react";

// // --- 1. Custom Auth Context (Replacing "../../Provider/AuthProvider") ---
// // Single file restriction requires defining context and a mock provider here.
// const AuthContext = createContext({
//   // Mock user structure.
//   user: { email: "taklidahammed007@gmail.com", uid: "mock-uid-123" },
// });

// const useAuthContext = () => useContext(AuthContext);

// // --- 2. Custom Alert Modal (SweetAlert Style) ---
// const CustomAlert = ({ isOpen, type, title, text, onClose }) => {
//   if (!isOpen) return null;

//   let icon, color, buttonColor;
  
//   // Set icon and primary color based on type
//   switch (type) {
//     case 'success':
//       icon = <CheckCircle className="w-8 h-8 md:w-10 md:h-10" />;
//       color = 'text-green-400';
//       buttonColor = 'bg-green-600 hover:bg-green-700 shadow-green-500/50';
//       break;
//     case 'error':
//       icon = <XCircle className="w-8 h-8 md:w-10 md:h-10" />;
//       color = 'text-red-400';
//       buttonColor = 'bg-red-600 hover:bg-red-700 shadow-red-500/50';
//       break;
//     case 'warning':
//       icon = <AlertTriangle className="w-8 h-8 md:w-10 md:h-10" />;
//       color = 'text-yellow-400';
//       buttonColor = 'bg-red-600 hover:bg-red-700 shadow-red-500/50'; // Warning confirmation uses red button
//       break;
//     default:
//       icon = <AlertTriangle className="w-8 h-8 md:w-10 md:h-10" />;
//       color = 'text-blue-400';
//       buttonColor = 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/50';
//   }

//   // Determine if it's a Toast (only for copy success)
//   const isToast = type === 'success' && text.includes("copied to clipboard");

//   // Logic to auto-close toast
//   useEffect(() => {
//     if (isToast) {
//         // Automatically close the toast after 3000 milliseconds (3 seconds)
//         const timer = setTimeout(() => {
//             onClose(false); // Do not execute action
//         }, 1000);

//         // Cleanup function
//         return () => clearTimeout(timer);
//     }
//   }, [isToast, onClose]);

//   // --- Toast Display (For Copy Success) ---
//   if (isToast) {
//     // Reusing the general color variables for the toast background and icon
//     const toastBgColor = type === 'success' ? 'border-green-600' : 'border-red-600';
//     const iconBgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';

//     return (
//       <div className="fixed top-4 right-4 z-50 p-3 bg-gray-800 rounded-lg shadow-xl flex items-center space-x-3 border-2 transition-opacity duration-300 animate-slide-in-right" style={{ borderColor: toastBgColor.split('-')[1] }}>
//         <div className={`p-1 rounded-full text-white ${iconBgColor}`}>{icon}</div>
//         <div className="text-white text-sm font-medium">{text.split(': ')[0]}</div>
//       </div>
//     );
//   }

//   // --- Modal Display (For Delete Warning, Update Success, Update Error) ---
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 p-4">
//       <div className={`bg-gray-800 p-8 rounded-xl shadow-2xl w-full max-w-sm transform scale-100 transition-transform duration-300 animate-drop-in border-t-4 border-b-4`} style={{ borderColor: color.split('-')[1] }}>
//         <div className="flex flex-col items-center">
          
//           {/* ICON: Large and Colored */}
//           <div className={`p-3 rounded-full mb-4 ${color} animate-bounce-once`}>{icon}</div>
          
//           {/* TITLE */}
//           <h3 className="text-3xl font-extrabold text-white mb-2 text-center">{title}</h3>
          
//           {/* TEXT */}
//           <p className="text-md text-gray-400 text-center mb-6">{text}</p>
          
//           <div className="flex space-x-3 w-full">
//             {/* CANCEL BUTTON (Only for Warning) */}
//             {type === 'warning' && (
//               <button
//                 onClick={() => onClose(false)}
//                 className="flex-1 px-4 py-2 text-sm font-medium text-gray-300 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors shadow-md"
//               >
//                 Cancel
//               </button>
//             )}
            
//             {/* MAIN ACTION BUTTON (OK or Confirm) */}
//             <button
//               onClick={() => onClose(true)}
//               className={`flex-1 px-4 py-2 text-sm font-bold text-white rounded-lg transition-colors duration-300 shadow-xl ${buttonColor}`}
//             >
//               {type === 'warning' ? 'Yes, delete it!' : 'OK'}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Global styles for custom alert animations
// const GLOBAL_STYLES = `
// @keyframes slideInRight {
//   from { transform: translateX(100%); opacity: 0; }
//   to { transform: translateX(0); opacity: 1; }
// }
// .animate-slide-in-right { animation: slideInRight 0.3s forwards; }

// /* Enhanced Modal Drop-In Animation (SweetAlert style bounce) */
// @keyframes dropIn {
//   from { opacity: 0; transform: scale(0.9) translateY(-20px); }
//   to { opacity: 1; transform: scale(1) translateY(0); }
// }
// .animate-drop-in { animation: dropIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }

// @keyframes bounceOnce {
//   0%, 100% { transform: scale(1); }
//   50% { transform: scale(1.1); }
// }
// .animate-bounce-once { animation: bounceOnce 0.4s ease-out; }
// `;


// // --- Edit Modal Component ---
// const EditPlayerModal = ({
//   isEditModalOpen,
//   currentEditingPlayer,
//   editFormData,
//   handleEditFormSubmit,
//   handleEditFormChange,
//   setIsEditModalOpen,
//   PLAYER_STATUSES,
// }) => {
//   if (!isEditModalOpen || !currentEditingPlayer) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
//       <div className="bg-gray-800 p-8 rounded-xl shadow-2xl w-full max-w-lg overflow-y-auto max-h-[90vh]">
//         <h3 className="text-2xl font-bold mb-6 text-blue-400 border-b border-gray-700 pb-3">
//           Edit Player: {currentEditingPlayer.name}
//         </h3>
//         <form onSubmit={handleEditFormSubmit} className="space-y-4">
//           {[
//             "name",
//             "email",
//             "phone",
//             "district",
//             "bloodGroup",
//             "facebook",
//             "photo",
//           ].map((field) => (
//             <div key={field}>
//               <label className="block text-sm font-medium text-gray-300 mb-1 capitalize">
//                 {field}
//               </label>
//               <input
//                 type={field === "email" ? "email" : "text"}
//                 name={field}
//                 value={editFormData[field] || ''}
//                 onChange={handleEditFormChange}
//                 required={["name", "email"].includes(field)}
//                 className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-blue-500 focus:border-blue-500 transition duration-150"
//               />
//             </div>
//           ))}
//           {/* Status/Rank Field */}
//           <div>
//             <label className="block text-sm font-medium text-gray-300 mb-1 capitalize">
//               Status / Rank
//             </label>
//             <select
//               name="status"
//               value={editFormData.status || 'Active'}
//               onChange={handleEditFormChange}
//               className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-blue-500 focus:border-blue-500 transition duration-150"
//             >
//               {PLAYER_STATUSES.map((status) => (
//                 <option key={status} value={status}>
//                   {status}
//                 </option>
//               ))}
//             </select>
//           </div>
//           {editFormData.photo && (
//             <img
//               src={editFormData.photo}
//               alt="Player"
//               className="mt-3 w-20 h-20 rounded-full object-cover border-2 border-blue-400"
//             />
//           )}
//           <div className="flex justify-end gap-3 pt-4">
//             <button
//               type="button"
//               onClick={() => setIsEditModalOpen(false)}
//               className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-500 transition duration-200"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-300 shadow-md shadow-blue-500/50 hover:shadow-lg hover:shadow-blue-400/70"
//             >
//               Save Changes
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };
// // --- End Edit Modal Component ---

// const PLAYER_STATUSES = ["Active", "Inactive", "Pro", "Beginner", "Captain"];


// const PlayerInfo = () => {
//   const [players, setPlayers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortBy, setSortBy] = useState("name");
//   const [sortOrder, setSortOrder] = useState("asc");

//   // Filter states
//   const [filterDistrict, setFilterDistrict] = useState("");
//   const [filterBloodGroup, setFilterBloodGroup] = useState("");
//   const [filterStatus, setFilterStatus] = useState("");

//   // Edit modal states
//   const [isEditModalOpen, setIsEditModalOpen] = useState(false);
//   const [currentEditingPlayer, setCurrentEditingPlayer] = useState(null);
//   const [editFormData, setEditFormData] = useState({});

//   // Custom alert states 
//   const [isAlertOpen, setIsAlertOpen] = useState(false);
//   const [alertConfig, setAlertConfig] = useState({});
//   const [alertAction, setAlertAction] = useState(null);


//   const API_URL = "https://ef-server-rank-status.vercel.app/players";
//   // https://ef-server-rank-status.vercel.app/players
//   // http://localhost:13000/players

//   const { user } = useAuthContext();
//   // FIX: Declared currentUserEmail using 'const' to resolve ReferenceError
//   const currentUserEmail = user?.email || "";

//   // Admin List [AIKHNE JOTO ICCA ADMIN EMAIL ADD KORA AABE]
//   const adminEmails = [
//     "taklidahammed007@gmail.com",
//     "rahathossain200603@gmail.com"
//   ];
//   const isAdmin = adminEmails.includes(currentUserEmail);

//   // --- Alert Handler ---
//   const customAlert = useCallback((type, title, text, action = null) => {
//     setAlertConfig({ type, title, text });
//     setAlertAction(() => action); // Store the function to execute on confirmation
//     setIsAlertOpen(true);
//   }, []);

//   const handleAlertClose = (confirmed) => {
//     setIsAlertOpen(false);
//     // Execute action only if confirmed (used for delete warning)
//     if (confirmed && alertAction) {
//       alertAction();
//     }
//     setAlertAction(null); // Clear action after execution
//   };
//   // --- End Alert Handler ---

//   // --- Fetch Players Data ---
//   const fetchPlayers = useCallback(() => {
//     setLoading(true);
//     setError(null);
//     fetch(API_URL)
//       .then((res) => {
//         if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
//         return res.json();
//       })
//       .then((data) => {
//         const playersWithDefaultStatus = data.map((player) => ({
//           ...player,
//           status: player.status || "Active", 
//         }));
//         setPlayers(playersWithDefaultStatus);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Fetch Error:", err);
//         setError("Failed to load player data. Check your API server.");
//         setLoading(false);
//       });
//   }, []);

//   useEffect(() => {
//     fetchPlayers();
//   }, [fetchPlayers]);

//   // --- Copy to Clipboard ---
//   const copyToClipboard = (text, type) => {
//     // Check for document.execCommand('copy') fallback if navigator.clipboard fails
//     const copyFallback = (text) => {
//       const textarea = document.createElement('textarea');
//       textarea.value = text;
//       textarea.style.position = 'fixed'; 
//       document.body.appendChild(textarea);
//       textarea.select();
//       try {
//         const successful = document.execCommand('copy');
//         document.body.removeChild(textarea);
//         return successful;
//       } catch (err) {
//         console.error('Fallback copy failed', err);
//         document.body.removeChild(textarea);
//         return false;
//       }
//     };

//     navigator.clipboard
//       .writeText(text)
//       .then(() => {
//         customAlert("success", "Copied!", `${type} copied to clipboard: ${text}`);
//       })
//       .catch((err) => {
//         // If clipboard API fails (e.g., in an iframe without user gesture), use fallback
//         if (copyFallback(text)) {
//           customAlert("success", "Copied!", `${type} copied to clipboard (Fallback): ${text}`);
//         } else {
//           customAlert("error", "Copy Failed", "Could not copy text.");
//           console.error("Could not copy text: ", err);
//         }
//       });
//   };

//   // --- Delete Player (Admin Only) ---
//   const handleDelete = async (playerId, playerName) => {
//     if (!isAdmin) {
//       customAlert(
//         "error",
//         "Access Denied",
//         "You do not have permission to delete profiles."
//       );
//       return;
//     }

//     const deleteAction = async () => {
//       try {
//         const res = await fetch(`${API_URL}/${playerId}`, {
//           method: "DELETE",
//         });
//         if (!res.ok)
//           throw new Error("Failed to delete. Server status: " + res.status);

//         setPlayers((prev) =>
//           prev.filter((player) => player._id !== playerId)
//         );

//         customAlert("success", "Deleted!", `${playerName} has been removed.`);
//       } catch (error) {
//         customAlert("error", "Error!", error.message);
//       }
//     };

//     customAlert(
//       "warning",
//       `Delete ${playerName}?`,
//       "You won't be able to revert this!",
//       deleteAction 
//     );
//   };

//   // --- Edit Player (Admin Only) ---
//   const handleEditClick = (player) => {
//     if (!isAdmin) {
//       customAlert(
//         "error",
//         "Access Denied",
//         "You do not have permission to edit profiles."
//       );
//       return;
//     }

//     setCurrentEditingPlayer(player);
//     setEditFormData({
//       name: player.name,
//       email: player.email,
//       phone: player.phone || "",
//       district: player.district || "",
//       bloodGroup: player.bloodGroup || "",
//       facebook: player.facebook || "",
//       photo: player.photo || "",
//       status: player.status || "Active",
//     });
//     setIsEditModalOpen(true);
//   };

//   const handleEditFormChange = useCallback((e) => {
//     const { name, value } = e.target;
//     setEditFormData((prev) => ({ ...prev, [name]: value }));
//   }, []);

//   // ✅ ফিক্স: প্রোফাইল আপডেটের পর Swal-style modal দেখানো
//   const handleEditFormSubmit = useCallback(async (e) => {
//     e.preventDefault();
//     if (!currentEditingPlayer) return;
//     if (!isAdmin) {
//       customAlert(
//         "error",
//         "Access Denied",
//         "You do not have permission to update profiles."
//       );
//       return;
//     }

//     try {
//       const res = await fetch(`${API_URL}/${currentEditingPlayer._id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(editFormData),
//       });
//       if (!res.ok)
//         throw new Error("Failed to update. Server status: " + res.status);

//       setPlayers((prev) =>
//         prev.map((player) =>
//           player._id === currentEditingPlayer._id
//             ? { ...player, ...editFormData }
//             : player
//         )
//       );

//       setIsEditModalOpen(false);
//       // ✅ SUCCESS MODAL: Beautiful, centered, with green checkmark
//       customAlert("success", "Success!", "Player info updated successfully!");
      
//     } catch (error) {
//       setIsEditModalOpen(false);
//       // ✅ ERROR MODAL: Beautiful, centered, with red X
//       customAlert("error", "Error!", "Player info update failed: " + error.message);
//     }
//   }, [currentEditingPlayer, editFormData, isAdmin, setIsEditModalOpen, customAlert]);


//   // --- Search + Sort + Filter ---
//   const allDistricts = [
//     ...new Set(players.map((p) => p.district).filter(Boolean)),
//   ].sort();
//   const allBloodGroups = [
//     ...new Set(players.map((p) => p.bloodGroup).filter(Boolean)),
//   ].sort();

//   let filteredPlayers = players.filter((p) => {
//     const searchMatch =
//       p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       p.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       p.district?.toLowerCase().includes(searchTerm.toLowerCase());

//     const districtMatch =
//       !filterDistrict || p.district === filterDistrict;
//     const bloodGroupMatch =
//       !filterBloodGroup || p.bloodGroup === filterBloodGroup;
//     const statusMatch = !filterStatus || p.status === filterStatus;

//     return searchMatch && districtMatch && bloodGroupMatch && statusMatch;
//   });

//   const sortedPlayers = [...filteredPlayers].sort((a, b) => {
//     const valueA = (a[sortBy] || "").toString().toLowerCase();
//     const valueB = (b[sortBy] || "").toString().toLowerCase();
//     if (valueA < valueB) return sortOrder === "asc" ? -1 : 1;
//     if (valueA > valueB) return sortOrder === "asc" ? 1 : -1;
//     return 0;
//   });

//   const toggleSort = (column) => {
//     if (sortBy === column)
//       setSortOrder(sortOrder === "asc" ? "desc" : "asc");
//     else {
//       setSortBy(column);
//       setSortOrder("asc");
//     }
//   };

//   // --- Loading / Error ---
//   if (loading)
//     return (
//       <div className="min-h-screen flex items-center gap-3 justify-center text-blue-400 text-2xl bg-gray-900">
//         <RefreshCw className="animate-spin text-blue-400" size={35} />
//         <span className="font-semibold" style={{ textShadow: '0 0 8px rgba(59, 130, 246, 0.7)' }}>
//           Loading players...
//         </span>
//       </div>
//     );

//   if (error)
//     return (
//       <div className="min-h-screen flex items-center justify-center text-red-400 text-xl bg-gray-900">
//         {error}
//       </div>
//     );

//   // --- Render Players ---
//   return (
//     <div className="p-4 sm:p-6 bg-gray-900 min-h-screen font-sans">
//       <style>{GLOBAL_STYLES}</style>
//       <h2 className="text-3xl font-extrabold mb-8 text-center text-blue-400 border-b border-blue-400/30 pb-2">
//         👤 All Registered Players ({players.length})
//       </h2>

//       {/* Search + Sort + Refresh + Filters */}
//       <div className="mb-6 flex flex-col gap-4 bg-gray-800 p-4 rounded-xl shadow-lg border border-gray-700">
//         <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
//           {/* Search */}
//           <div className="relative w-full md:w-1/3">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search by name, email, or district..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-blue-500 focus:border-blue-500 transition duration-150"
//             />
//           </div>

//           {/* Sort Buttons */}
//           <div className="flex space-x-3 w-full md:w-auto justify-center">
//             {["name", "district", "email"].map((col) => (
//               <button
//                 key={col}
//                 onClick={() => toggleSort(col)}
//                 className={`flex items-center gap-1 px-3 py-2 text-sm rounded-lg transition duration-200 ${
//                   sortBy === col
//                     ? "bg-blue-600 text-white shadow-md shadow-blue-500/50"
//                     : "bg-gray-700 text-gray-300 hover:bg-gray-600"
//                 }`}
//               >
//                 <span className="hidden sm:inline">Sort by</span> {col.charAt(0).toUpperCase() + col.slice(1)}
//                 {sortBy === col &&
//                   (sortOrder === "asc" ? (
//                     <SortAsc size={16} />
//                   ) : (
//                     <SortDesc size={16} />
//                   ))}
//               </button>
//             ))}
//           </div>

//           {/* Refresh Button */}
//           <button
//             onClick={fetchPlayers}
//             className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg bg-green-600 text-white hover:bg-green-700 transition duration-300 w-full md:w-auto justify-center shadow-md shadow-green-500/50 hover:shadow-lg hover:shadow-green-400/70"
//             title="Refresh Player Data"
//           >
//             <RefreshCw size={16} /> Refresh
//           </button>
//         </div>

//         {/* Filter Dropdowns */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           {/* Filter by District */}
//           <div className="relative">
//             <Filter size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//             <select
//               value={filterDistrict}
//               onChange={(e) => setFilterDistrict(e.target.value)}
//               className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white appearance-none focus:ring-blue-500 focus:border-blue-500 transition duration-150"
//             >
//               <option value="">Filter by District (All)</option>
//               {allDistricts.map((d) => (
//                 <option key={d} value={d}>
//                   {d}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Filter by Blood Group */}
//           <div className="relative">
//             <Droplet size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-red-400" />
//             <select
//               value={filterBloodGroup}
//               onChange={(e) => setFilterBloodGroup(e.target.value)}
//               className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white appearance-none focus:ring-blue-500 focus:border-blue-500 transition duration-150"
//             >
//               <option value="">Filter by Blood Group (All)</option>
//               {allBloodGroups.map((bg) => (
//                 <option key={bg} value={bg}>
//                   {bg}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Filter by Status/Rank */}
//           <div className="relative">
//             <Filter size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-yellow-400" />
//             <select
//               value={filterStatus}
//               onChange={(e) => setFilterStatus(e.target.value)}
//               className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white appearance-none focus:ring-blue-500 focus:border-blue-500 transition duration-150"
//             >
//               <option value="">Filter by Status (All)</option>
//               {PLAYER_STATUSES.map((status) => (
//                 <option key={status} value={status}>
//                   {status}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>
//       </div>

//       {/* Players Grid */}
//       {sortedPlayers.length === 0 ? (
//         <div className="text-center text-gray-400 text-xl py-20">
//           No players found matching your criteria.
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {sortedPlayers.map((player) => (
//             <div
//               key={player._id}
//               className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 hover:border-blue-500 transition duration-300 relative"
//             >
//               {/* Admin Badge */}
//               {adminEmails.includes(player.email) && (
//                 <span className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold py-1 px-3 rounded-tr-xl rounded-bl-lg">
//                   ADMIN
//                 </span>
//               )}
//               {/* Status/Rank Badge */}
//               <span className={`absolute top-0 left-0 text-white text-xs font-bold py-1 px-3 rounded-tl-xl rounded-br-lg ${
//                   player.status === "Pro" ? "bg-purple-600" :
//                   player.status === "Captain" ? "bg-yellow-600" :
//                   player.status === "Active" ? "bg-green-600" :
//                   "bg-gray-500"
//               }`}>
//                 {player.status}
//               </span>

//               <div className="flex items-start justify-between mb-4 border-b border-gray-700 pb-3 mt-4">
//                 <div className="flex items-center gap-3">
//                   <img
//                     src={
//                       player.photo ||
//                       `https://placehold.co/64x64/2563eb/ffffff?text=${player.name.charAt(0).toUpperCase()}`
//                     }
//                     alt={player.name}
//                     className="w-16 h-16 rounded-full object-cover border-2 border-blue-400"
//                     onError={(e) => {
//                       // Fallback to placeholder if photo URL fails
//                       e.target.onerror = null;
//                       e.target.src = `https://placehold.co/64x64/2563eb/ffffff?text=${player.name.charAt(0).toUpperCase()}`;
//                     }}
//                   />
//                   <h3 className="font-extrabold text-xl text-white">
//                     {player.name}
//                   </h3>
//                 </div>
//                 {isAdmin && (
//                   <div className="flex gap-2">
//                     <button
//                       onClick={() => handleEditClick(player)}
//                       className="text-yellow-400 hover:text-yellow-500 p-2 rounded-full hover:bg-gray-700 transition duration-200"
//                       title="Edit"
//                     >
//                       <Edit size={20} />
//                     </button>
//                     <button
//                       onClick={() => handleDelete(player._id, player.name)}
//                       className="text-red-400 hover:text-red-500 p-2 rounded-full hover:bg-gray-700 transition duration-200"
//                       title="Delete"
//                     >
//                       <Trash2 size={20} />
//                     </button>
//                   </div>
//                 )}
//               </div>

//               <div className="space-y-2 text-sm text-gray-300">
//                 <p className="flex items-center justify-between gap-2">
//                   <span className="flex items-center gap-2 overflow-hidden">
//                     <Mail size={16} className="text-indigo-400 flex-shrink-0" />{" "}
//                     <span className="text-white truncate" title={player.email}>{player.email}</span>
//                   </span>
//                   {/* Copy Email */}
//                   {player.email && (
//                     <button
//                       onClick={() => copyToClipboard(player.email, "Email")}
//                       className="text-gray-400 hover:text-blue-400 p-1 rounded-full hover:bg-gray-700 transition duration-200 flex-shrink-0"
//                       title="Copy Email"
//                     >
//                       <Copy size={14} />
//                     </button>
//                   )}
//                 </p>
//                 <p className="flex items-center justify-between gap-2">
//                   <span className="flex items-center gap-2">
//                     <Phone size={16} className="text-indigo-400 flex-shrink-0" />{" "}
//                     {player.phone || "N/A"}
//                   </span>
//                   {/* Copy Phone */}
//                   {player.phone && (
//                     <button
//                       onClick={() => copyToClipboard(player.phone, "Phone")}
//                       className="text-gray-400 hover:text-blue-400 p-1 rounded-full hover:bg-gray-700 transition duration-200 flex-shrink-0"
//                       title="Copy Phone Number"
//                     >
//                       <Copy size={14} />
//                     </button>
//                   )}
//                 </p>
//                 <p className="flex items-center gap-2">
//                   <MapPin size={16} className="text-indigo-400" />{" "}
//                   {player.district || "N/A"}
//                 </p>
//                 <p className="flex items-center gap-2">
//                   <Droplet size={16} className="text-red-500" />{" "}
//                   {player.bloodGroup || "N/A"}
//                 </p>
//                 {player.facebook && (
//                   <a
//                     href={player.facebook.startsWith('http') ? player.facebook : `https://${player.facebook}`}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-blue-400 hover:text-blue-300 flex items-center gap-2 pt-2"
//                   >
//                     <Facebook size={16} /> Facebook Profile
//                   </a>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//       {/* Modal Component */}
//       <EditPlayerModal
//         isEditModalOpen={isEditModalOpen}
//         currentEditingPlayer={currentEditingPlayer}
//         editFormData={editFormData}
//         handleEditFormSubmit={handleEditFormSubmit}
//         handleEditFormChange={handleEditFormChange}
//         setIsEditModalOpen={setIsEditModalOpen}
//         PLAYER_STATUSES={PLAYER_STATUSES}
//       />

//       {/* Custom Alert Component */}
//       <CustomAlert
//         isOpen={isAlertOpen}
//         type={alertConfig.type}
//         title={alertConfig.title}
//         text={alertConfig.text}
//         onClose={handleAlertClose}
//       />
//     </div>
//   );
// };

// export default PlayerInfo;



//            UPDATE VIRSONE 

import React, { useEffect, useState, useCallback, createContext, useContext, useMemo } from "react";
import {
  Trash2,
  Mail,
  Phone,
  MapPin,
  Droplet,
  Facebook,
  Search,
  Edit,
  SortAsc,
  SortDesc,
  Copy,
  RefreshCw,
  Filter,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Users,
  Award,
  ShieldCheck,
  X,
  Download,
  Eye,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Database,
  Layers,
  Activity,
  FileSpreadsheet,
  Terminal,
} from "lucide-react";
import { AuthContext } from "../../Provider/AuthProvider";

// --- 1. Custom Auth Context Module ---
// const AuthContext = createContext({
//   user: { email: "taklidahammed007@gmail.com", uid: "mock-uid-123" },
// });

const useAuthContext = () => useContext(AuthContext);

// --- 2. Custom Sweet-Alert Notification Engine ---
const CustomAlert = ({ isOpen, type, title, text, onClose }) => {
  if (!isOpen) return null;

  let icon, color, buttonColor, borderLineColor;
  
  switch (type) {
    case 'success':
      icon = <CheckCircle className="w-12 h-12 animate-bounce" />;
      color = 'text-emerald-400';
      borderLineColor = 'border-emerald-500';
      buttonColor = 'bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-600/40';
      break;
    case 'error':
      icon = <XCircle className="w-12 h-12 text-rose-400" />;
      color = 'text-rose-400';
      borderLineColor = 'border-rose-500';
      buttonColor = 'bg-rose-600 hover:bg-rose-700 shadow-lg shadow-rose-600/40';
      break;
    case 'warning':
      icon = <AlertTriangle className="w-12 h-12 text-amber-400" />;
      color = 'text-amber-400';
      borderLineColor = 'border-amber-500';
      buttonColor = 'bg-rose-600 hover:bg-rose-700 shadow-lg shadow-rose-600/50';
      break;
    default:
      icon = <AlertTriangle className="w-12 h-12 text-sky-400" />;
      color = 'text-sky-400';
      borderLineColor = 'border-sky-500';
      buttonColor = 'bg-sky-600 hover:bg-sky-700 shadow-lg shadow-sky-600/40';
  }

  const isToast = type === 'success' && text.toLowerCase().includes("copied");

  useEffect(() => {
    if (isToast) {
      const timer = setTimeout(() => { onClose(false); }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isToast, onClose]);

  if (isToast) {
    return (
      <div className={`fixed bottom-6 right-6 z-50 p-4 bg-gray-800 rounded-xl shadow-2xl flex items-center space-x-3 border-l-4 ${borderLineColor} animate-slide-in-right`}>
        <div className={`${color}`}>{icon}</div>
        <div className="text-white text-sm font-semibold tracking-wide">{text}</div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
      <div className={`bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-sm transform border-t-4 ${borderLineColor} animate-drop-in`}>
        <div className="flex flex-col items-center">
          <div className={`p-3 rounded-full mb-4 bg-gray-900/50 ${color}`}>{icon}</div>
          <h3 className="text-2xl font-black text-white mb-2 text-center tracking-tight">{title}</h3>
          <p className="text-gray-400 text-center mb-6 text-sm leading-relaxed">{text}</p>
          
          <div className="flex space-x-3 w-full">
            {type === 'warning' && (
              <button
                onClick={() => onClose(false)}
                className="flex-1 px-4 py-2.5 text-sm font-bold text-gray-400 bg-gray-700 rounded-xl hover:bg-gray-600 hover:text-white transition duration-200"
              >
                Cancel Action
              </button>
            )}
            <button
              onClick={() => onClose(true)}
              className={`flex-1 px-4 py-2.5 text-sm font-black text-white rounded-xl transition duration-200 ${buttonColor}`}
            >
              {type === 'warning' ? 'Confirm, Purge!' : 'Acknowledge'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 3. Custom Inspection & Profile Summary Modal ---
const PlayerDetailModal = ({ isOpen, player, onClose, adminEmails }) => {
  if (!isOpen || !player) return null;
  const isPlayerAdmin = adminEmails.includes(player.email);

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-gray-800 border border-gray-700 p-6 md:p-8 rounded-2xl shadow-2xl w-full max-w-2xl overflow-y-auto max-h-[90vh] animate-drop-in relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-gray-900/60 text-gray-400 hover:text-white transition border border-gray-700/50"
        >
          <X size={18} />
        </button>

        <div className="flex flex-col md:flex-row gap-6 items-center md:items-start border-b border-gray-700/60 pb-6 mb-6">
          <img
            src={player.photo || `https://placehold.co/150x150/2563eb/ffffff?text=${encodeURIComponent(player.name.charAt(0).toUpperCase())}`}
            alt={player.name}
            className="w-32 h-32 rounded-2xl object-cover ring-4 ring-blue-500/30 shadow-2xl bg-gray-900"
          />
          <div className="text-center md:text-left space-y-2">
            <div className="flex flex-wrap gap-2 justify-center md:justify-start items-center">
              <h3 className="text-3xl font-black text-white tracking-tight">{player.name}</h3>
              <span className={`text-xs font-black px-2.5 py-1 rounded-md text-white ${
                player.status === "Pro" ? "bg-purple-600" :
                player.status === "Captain" ? "bg-yellow-600" :
                player.status === "Active" ? "bg-green-600" : "bg-gray-600"
              }`}>{player.status}</span>
              {isPlayerAdmin && <span className="bg-rose-600 text-xs font-black px-2.5 py-1 rounded-md text-white">ADMIN</span>}
            </div>
            <p className="text-gray-400 text-sm font-medium flex items-center justify-center md:justify-start gap-1">
              <MapPin size={16} className="text-blue-400" /> Based in {player.district || "Unknown District"}
            </p>
            <p className="text-xs text-gray-500 font-mono">Database Record ID: {player._id}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {[
            { label: "Email Address", val: player.email, icon: <Mail size={16} className="text-indigo-400" /> },
            { label: "Contact Phone", val: player.phone || "No Record", icon: <Phone size={16} className="text-emerald-400" /> },
            { label: "Blood Cluster Group", val: player.bloodGroup || "Not Provided", icon: <Droplet size={16} className="text-red-500" /> },
            { label: "District Locality", val: player.district || "Not Specified", icon: <MapPin size={16} className="text-amber-400" /> }
          ].map((item, index) => (
            <div key={index} className="p-3 bg-gray-900/40 border border-gray-700/50 rounded-xl space-y-1">
              <span className="text-[10px] font-bold uppercase text-gray-500 flex items-center gap-1.5">
                {item.icon} {item.label}
              </span>
              <p className="text-sm font-bold text-gray-200 truncate">{item.val}</p>
            </div>
          ))}
        </div>

        {player.facebook && (
          <div className="bg-blue-600/10 border border-blue-500/20 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="p-2 bg-blue-600/20 rounded-lg text-blue-400"><Facebook size={20} /></div>
              <div>
                <h5 className="text-sm font-bold text-white">Social Network Link</h5>
                <p className="text-xs text-gray-400 truncate max-w-xs md:max-w-md">{player.facebook}</p>
              </div>
            </div>
            <a 
              href={player.facebook.startsWith('http') ? player.facebook : `https://${player.facebook}`}
              target="_blank" rel="noopener noreferrer"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-black text-xs uppercase tracking-wider rounded-xl transition shadow-md shadow-blue-600/30 w-full sm:w-auto text-center"
            >
              Visit Handle
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

// --- 4. Custom Advanced Edit Profile Form Modal ---
const EditPlayerModal = ({
  isEditModalOpen,
  currentEditingPlayer,
  editFormData,
  handleEditFormSubmit,
  handleEditFormChange,
  setIsEditModalOpen,
  PLAYER_STATUSES,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  if (!isEditModalOpen || !currentEditingPlayer) return null;

  const runWrappedSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await handleEditFormSubmit(e);
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-gray-800 p-6 md:p-8 rounded-2xl shadow-2xl w-full max-w-xl overflow-y-auto max-h-[90vh] border border-gray-700 animate-drop-in">
        <div className="flex justify-between items-center mb-6 border-b border-gray-700 pb-4">
          <div>
            <h3 className="text-2xl font-black text-blue-400 tracking-tight">✏️ Restructure Profile</h3>
            <p className="text-xs text-gray-400 mt-0.5">Updating master record nodes live within cloud repository.</p>
          </div>
          <button 
            onClick={() => setIsEditModalOpen(false)}
            className="p-2 rounded-xl bg-gray-700 text-gray-400 hover:text-white transition"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={runWrappedSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { id: "name", label: "Full Identity Identifier", req: true },
              { id: "email", label: "Electronic Mail Vector", req: true, type: "email" },
              { id: "phone", label: "Mobile Communication Matrix" },
              { id: "district", label: "Regional District Node" },
              { id: "bloodGroup", label: "Blood Core Group Cluster" },
              { id: "facebook", label: "Social Account URI Gateway" },
              { id: "photo", label: "Network Portrait Resource Location (URL)" },
            ].map((field) => (
              <div key={field.id} className={field.id === "photo" || field.id === "facebook" ? "sm:col-span-2" : ""}>
                <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1">
                  {field.label} {field.req && <span className="text-rose-500">*</span>}
                </label>
                <input
                  type={field.type || "text"}
                  name={field.id}
                  value={editFormData[field.id] || ''}
                  onChange={handleEditFormChange}
                  required={field.req}
                  className="w-full px-4 py-2.5 bg-gray-900 border border-gray-700 rounded-xl text-white font-medium focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition"
                />
              </div>
            ))}
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1">
              Assigned Operational Rank / Clearance Role
            </label>
            <select
              name="status"
              value={editFormData.status || 'Active'}
              onChange={handleEditFormChange}
              className="w-full px-4 py-2.5 bg-gray-900 border border-gray-700 rounded-xl text-white font-medium focus:outline-none focus:border-blue-500 transition"
            >
              {PLAYER_STATUSES.map((status) => (
                <option key={status} value={status}>{status.toUpperCase()}</option>
              ))}
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-700 mt-6">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => setIsEditModalOpen(false)}
              className="px-5 py-2.5 bg-gray-700 text-gray-300 rounded-xl font-bold hover:bg-gray-600 hover:text-white transition text-xs uppercase"
            >
              Abort
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black rounded-xl shadow-lg shadow-blue-600/30 transition text-xs uppercase flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="animate-spin" size={14} /> Synchronizing...
                </>
              ) : "Commit Database Updates"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const PLAYER_STATUSES = ["Active", "Inactive", "Pro", "Beginner", "Captain"];

// --- 5. Global CSS Visual Matrix Core Injection ---
const GLOBAL_STYLES = `
@keyframes slideInRight {
  from { transform: translateX(120%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
.animate-slide-in-right { animation: slideInRight 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards; }

@keyframes dropIn {
  from { opacity: 0; transform: scale(0.95) translateY(-40px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}
.animate-drop-in { animation: dropIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
.animate-fade-in { animation: fadeIn 0.25s ease-out forwards; }

.custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: rgba(17,24,39,1); }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(75,85,99,1); border-radius: 10px; }
`;

// --- 6. Main Architecture Core Execution Layout Hub ---
const PlayerInfo = () => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filtering & Processing Parameters State
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [filterDistrict, setFilterDistrict] = useState("");
  const [filterBloodGroup, setFilterBloodGroup] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [groupByField, setGroupByField] = useState("none");

  // Pagination Matrix Parameters
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(12);

  // Modals Framework Layer Core States
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentEditingPlayer, setCurrentEditingPlayer] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const [inspectedPlayer, setInspectedPlayer] = useState(null);
  const [isInspectOpen, setIsInspectOpen] = useState(false);

  // Sweet Notification Vector Layer States
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [alertConfig, setAlertConfig] = useState({});
  const [alertAction, setAlertAction] = useState(null);

  // Audit Logs Stream Simulation
  const [auditLogs, setAuditLogs] = useState([
    { time: new Date().toLocaleTimeString(), text: "System initialized. Core vectors active." }
  ]);

  const addLog = useCallback((text) => {
    setAuditLogs((prev) => [{ time: new Date().toLocaleTimeString(), text }, ...prev.slice(0, 9)]);
  }, []);

  const API_URL = "https://ef-server-rank-status.vercel.app/players";
  const { user } = useAuthContext();
  const currentUserEmail = user?.email || "";

  // Master Network Security Profiles Configuration Matrix
  const adminEmails = useMemo(() => [
    "taklidahammed007@gmail.com",
    "rahathossain200603@gmail.com"
  ], []);
  const isAdmin = adminEmails.includes(currentUserEmail);

  // --- Alert System Processing Hook ---
  const customAlert = useCallback((type, title, text, action = null) => {
    setAlertConfig({ type, title, text });
    setAlertAction(() => action);
    setIsAlertOpen(true);
  }, []);

  const handleAlertClose = (confirmed) => {
    setIsAlertOpen(false);
    if (confirmed && alertAction) alertAction();
    setAlertAction(null);
  };

  // --- Cloud REST Fetching Framework Node ---
  const fetchPlayers = useCallback(() => {
    setLoading(true);
    setError(null);
    addLog("Pulling record frames from cloud endpoint...");
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP Matrix Fault! Status: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const playersWithDefaultStatus = data.map((player) => ({
          ...player,
          status: player.status || "Active", 
        }));
        setPlayers(playersWithDefaultStatus);
        setLoading(false);
        addLog(`Successfully sync'd ${data.length} structural entities.`);
      })
      .catch((err) => {
        console.error("Fetch Error:", err);
        setError("Fatal network anomaly while compiling core data.");
        setLoading(false);
        addLog("Database sync failure critical report.");
      });
  }, [addLog]);

  useEffect(() => { fetchPlayers(); }, [fetchPlayers]);

  // --- Clipboard Integration Engine ---
  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        customAlert("success", "Copied!", `${type} securely mapped to hardware clipboard.`);
        addLog(`Copied string sequence value for ${type}.`);
      })
      .catch(() => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        const successful = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (successful) {
          customAlert("success", "Copied Fallback!", `${type} captured.`);
          addLog(`Fallback tracking pipeline copy successful for ${type}.`);
        } else {
          customAlert("error", "Secure Core Failure", "Hardware interface denied tracking buffer link.");
        }
      });
  };

  // --- Record Disposal Deletion Cluster Module ---
  const handleDelete = async (playerId, playerName) => {
    if (!isAdmin) {
      customAlert("error", "Authentication Privilege Error", "Level 4 core clearance required.");
      return;
    }

    const deleteAction = async () => {
      try {
        addLog(`Transmitting structural erase signal for node: ${playerId}`);
        const res = await fetch(`${API_URL}/${playerId}`, { method: "DELETE" });
        if (!res.ok) throw new Error("Cloud repository refused disposal packet: " + res.status);

        setPlayers((prev) => prev.filter((player) => player._id !== playerId));
        customAlert("success", "Wiped Clean", `Personnel files mapping to ${playerName} have been incinerated.`);
        addLog(`Terminated entry sequence node for ${playerName}.`);
      } catch (error) {
        customAlert("error", "Purge Failure Anomaly", error.message);
      }
    };

    customAlert(
      "warning",
      `Incinerate ${playerName}?`,
      "This routine un-links all global data clusters inside the parent cloud bank permanently.",
      deleteAction 
    );
  };

  // --- Node Modification Subroutine Mapping Interface ---
  const handleEditClick = (player) => {
    if (!isAdmin) {
      customAlert("error", "Access Blocked", "Administrative core state flag missing.");
      return;
    }
    setCurrentEditingPlayer(player);
    setEditFormData({ ...player });
    setIsEditModalOpen(true);
  };

  const handleEditFormChange = useCallback((e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleEditFormSubmit = useCallback(async (e) => {
    if (!currentEditingPlayer || !isAdmin) return;
    addLog(`Pushing parameters payload mutation for structural node: ${currentEditingPlayer._id}`);

    try {
      const res = await fetch(`${API_URL}/${currentEditingPlayer._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editFormData),
      });
      if (!res.ok) throw new Error("Target cloud engine faulted code block processing: " + res.status);

      setPlayers((prev) =>
        prev.map((player) => player._id === currentEditingPlayer._id ? { ...player, ...editFormData } : player)
      );
      setIsEditModalOpen(false);
      customAlert("success", "Modifications Active", "Personnel data structures matched and re-compiled.");
      addLog(`Updated profile matrix definitions for ${editFormData.name}.`);
    } catch (error) {
      setIsEditModalOpen(false);
      customAlert("error", "Mutation Failed", "Internal exception trace: " + error.message);
    }
  }, [currentEditingPlayer, editFormData, isAdmin, customAlert, addLog]);

  // Comprehensive Parametric Filter Clean Vector Reset Routine
  const resetFilters = () => {
    setSearchTerm("");
    setFilterDistrict("");
    setFilterBloodGroup("");
    setFilterStatus("");
    setGroupByField("none");
    setCurrentPage(1);
    addLog("System telemetry search filtration array cleared.");
  };

  // --- Universal Structural Data Sheet Exporter ---
  const exportDataToCSV = () => {
    if (filteredPlayers.length === 0) return;
    addLog("Assembling flat data structure table for download...");
    const headers = ["ID,Full Name,Email,Phone,District,Blood Group,Role Status,Facebook Link\n"];
    const rows = filteredPlayers.map(p => 
      `"${p._id}","${p.name}","${p.email || ''}","${p.phone || ''}","${p.district || ''}","${p.bloodGroup || ''}","${p.status}","${p.facebook || ''}"`
    ).join("\n");
    
    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Roster_Export_Matrix_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addLog("Dispatched complete structured flat CSV payload.");
  };

  // --- Core Processing Filtration and Logical Computational Grid ---
  const allDistricts = useMemo(() => [...new Set(players.map((p) => p.district).filter(Boolean))].sort(), [players]);
  const allBloodGroups = useMemo(() => [...new Set(players.map((p) => p.bloodGroup).filter(Boolean))].sort(), [players]);

  const filteredPlayers = useMemo(() => {
    return players.filter((p) => {
      const query = searchTerm.toLowerCase();
      const searchMatch =
        p.name.toLowerCase().includes(query) ||
        p.email?.toLowerCase().includes(query) ||
        p.district?.toLowerCase().includes(query) ||
        p.phone?.includes(query);

      return searchMatch && 
        (!filterDistrict || p.district === filterDistrict) && 
        (!filterBloodGroup || p.bloodGroup === filterBloodGroup) && 
        (!filterStatus || p.status === filterStatus);
    });
  }, [players, searchTerm, filterDistrict, filterBloodGroup, filterStatus]);

  const sortedPlayers = useMemo(() => {
    return [...filteredPlayers].sort((a, b) => {
      const valA = (a[sortBy] || "").toString().toLowerCase();
      const valB = (b[sortBy] || "").toString().toLowerCase();
      return sortOrder === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
    });
  }, [filteredPlayers, sortBy, sortOrder]);

  // Multi-tier Grouping Processing Engine Computation Block
  const groupedData = useMemo(() => {
    if (groupByField === "none") return null;
    const groups = {};
    sortedPlayers.forEach(p => {
      const key = p[groupByField] || "NOT SPECIFIED/VACANT";
      if (!groups[key]) groups[key] = [];
      groups[key].push(p);
    });
    return groups;
  }, [sortedPlayers, groupByField]);

  // Real-time Analytic Dashboard Processing Engine Pipeline
  const stats = useMemo(() => {
    const total = players.length;
    return {
      total,
      captains: players.filter(p => p.status === "Captain").length,
      pros: players.filter(p => p.status === "Pro").length,
      active: players.filter(p => p.status === "Active").length,
      bloodRatio: total ? Math.round((players.filter(p => p.bloodGroup).length / total) * 100) : 0,
      activeRatio: total ? Math.round((players.filter(p => p.status === "Active" || p.status === "Pro" || p.status === "Captain").length / total) * 100) : 0
    };
  }, [players]);

  // Pagination Engine Segment Vector Split
  const paginatedPlayers = useMemo(() => {
    if (groupByField !== "none") return sortedPlayers; // Disable standard flat paging if clustered grouping mode active
    const startIndex = (currentPage - 1) * recordsPerPage;
    return sortedPlayers.slice(startIndex, startIndex + recordsPerPage);
  }, [sortedPlayers, currentPage, recordsPerPage, groupByField]);

  const totalPages = Math.ceil(sortedPlayers.length / recordsPerPage) || 1;

  // Sync current tracking viewport boundaries
  useEffect(() => { setCurrentPage(1); }, [searchTerm, filterDistrict, filterBloodGroup, filterStatus, groupByField]);

  const runDetailedInspection = (player) => {
    setInspectedPlayer(player);
    setIsInspectOpen(true);
    addLog(`Dispatched analytical visualizer view overlay for: ${player.name}`);
  };

  if (loading)
    return (
      <div className="min-h-screen flex flex-col gap-5 items-center justify-center bg-gray-950 text-sky-400">
        <div className="relative flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-dashed border-sky-500 rounded-full animate-spin absolute"></div>
          <Database size={24} className="animate-pulse text-sky-400" />
        </div>
        <div className="text-center space-y-1">
          <span className="font-black text-xs uppercase tracking-[0.3em] text-gray-400 block">System Protocol Active</span>
          <span className="font-bold text-sm tracking-widest text-sky-400 animate-pulse block">COMPILING GLOBAL COGNITIVE DATA...</span>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex flex-col gap-4 items-center justify-center bg-gray-950 px-6 text-center">
        <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-rose-400"><AlertTriangle size={40} /></div>
        <h4 className="text-xl font-black text-white">{error}</h4>
        <button onClick={fetchPlayers} className="px-5 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-xl text-xs font-bold uppercase transition">Retry Pipeline</button>
      </div>
    );

  return (
    <div className="p-3 sm:p-6 lg:p-8 bg-gray-950 min-h-screen font-sans text-gray-100 antialiased custom-scrollbar">
      <style>{GLOBAL_STYLES}</style>
      
      {/* Dynamic Header Unit */}
      <div className="mb-8 flex flex-col md:flex-row justify-between items-center bg-gray-900/40 p-6 rounded-2xl border border-gray-800/80 gap-4">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2.5 mb-1">
            <div className="p-1.5 bg-blue-600/20 rounded-xl border border-blue-500/30 text-blue-400"><Layers size={20} /></div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">Central Operations Hub</h2>
          </div>
          <p className="text-xs text-gray-400 font-medium tracking-wide">Authorized master system core tracking network logs dynamically.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={exportDataToCSV}
            disabled={filteredPlayers.length === 0}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl bg-gray-900 border border-gray-700 hover:border-gray-500 hover:bg-gray-800 text-gray-300 disabled:opacity-40 transition"
          >
            <FileSpreadsheet size={14} className="text-emerald-400" /> Export Matrix (CSV)
          </button>
        </div>
      </div>

      {/* --- LIVE STATISTICS COMPLEX BAR MODALITY --- */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Active Nodes Mapping", value: stats.total, sub: `${stats.active} Standard Recruits`, icon: <Users size={18} />, col: "from-blue-600/10 to-blue-500/5 border-blue-500/20 text-blue-400" },
          { label: "Master Captains", value: stats.captains, sub: "High clearance flag", icon: <ShieldCheck size={18} />, col: "from-amber-600/10 to-amber-500/5 border-amber-500/20 text-amber-400" },
          { label: "Pro Rank Veterans", value: stats.pros, sub: "Peak capability nodes", icon: <Award size={18} />, col: "from-purple-600/10 to-purple-500/5 border-purple-500/20 text-purple-400" },
          { label: "System Duty Integrity", value: `${stats.activeRatio}%`, sub: `Donation Map Ratio: ${stats.bloodRatio}%`, icon: <Activity size={18} />, col: "from-emerald-600/10 to-emerald-500/5 border-emerald-500/20 text-emerald-400" },
        ].map((stat, idx) => (
          <div key={idx} className={`p-4 bg-gradient-to-br ${stat.col} border rounded-2xl flex flex-col justify-between shadow-xl`}>
            <div className="flex items-start justify-between mb-2">
              <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">{stat.label}</p>
              <div className="p-1.5 bg-gray-900/60 rounded-lg border border-gray-800">{stat.icon}</div>
            </div>
            <div>
              <h4 className="text-2xl font-black tracking-tight mb-0.5">{stat.value}</h4>
              <p className="text-[10px] text-gray-500 font-medium truncate">{stat.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Universal Telemetry Filtering Grid Array Module Frame */}
      <div className="mb-8 flex flex-col gap-4 bg-gray-900/60 p-5 rounded-2xl shadow-xl border border-gray-800">
        <div className="flex flex-col xl:flex-row gap-4 justify-between items-center">
          {/* Multi-Vector Query Processing Input field */}
          <div className="relative w-full xl:w-2/5">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Query matrix identity strings, numbers or localization tokens..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm font-medium focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
            />
          </div>

          {/* Quick Dynamic Sort Mapping Cluster */}
          <div className="flex flex-wrap gap-2 w-full xl:w-auto justify-start sm:justify-center">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-500 mr-1 uppercase tracking-wider">
              <SlidersHorizontal size={12} /> Ordered Mapping:
            </div>
            {["name", "district", "email"].map((col) => (
              <button
                key={col}
                onClick={() => {
                  if (sortBy === col) setSortOrder(sortOrder === "asc" ? "desc" : "asc");
                  else { setSortBy(col); setSortOrder("asc"); }
                }}
                className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide rounded-xl transition ${
                  sortBy === col ? "bg-blue-600 text-white shadow-md shadow-blue-500/20" : "bg-gray-800 hover:bg-gray-700 text-gray-400"
                }`}
              >
                {col}
                {sortBy === col && (sortOrder === "asc" ? <SortAsc size={12} /> : <SortDesc size={12} />)}
              </button>
            ))}
          </div>

          {/* Master Reset and Synchronization Tools */}
          <div className="flex gap-2 w-full sm:w-auto justify-stretch sm:justify-end border-t xl:border-t-0 border-gray-800 pt-3 xl:pt-0">
            <button
              onClick={resetFilters}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 text-xs font-black uppercase tracking-wider rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 transition"
            >
              Flush Filters
            </button>
            <button
              onClick={fetchPlayers}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 text-xs font-black uppercase tracking-wider rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white shadow-md transition"
            >
              <RefreshCw size={12} /> Pull Stack
            </button>
          </div>
        </div>

        {/* Specialized Multi-Tier Refinement Layer Matrices */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-gray-800/60">
          <div className="relative">
            <Filter size={12} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <select
              value={filterDistrict}
              onChange={(e) => setFilterDistrict(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-gray-950 border border-gray-800 rounded-xl text-xs font-bold text-gray-400 focus:outline-none focus:border-blue-500"
            >
              <option value="">REGIONAL BOUNDARY (ALL)</option>
              {allDistricts.map((d) => <option key={d} value={d}>{d.toUpperCase()}</option>)}
            </select>
          </div>

          <div className="relative">
            <Droplet size={12} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-rose-500" />
            <select
              value={filterBloodGroup}
              onChange={(e) => setFilterBloodGroup(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-gray-950 border border-gray-800 rounded-xl text-xs font-bold text-gray-400 focus:outline-none focus:border-blue-500"
            >
              <option value="">BLOOD CLUSTER MATRIX (ALL)</option>
              {allBloodGroups.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
            </select>
          </div>

          <div className="relative">
            <Award size={12} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-purple-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-gray-950 border border-gray-800 rounded-xl text-xs font-bold text-gray-400 focus:outline-none focus:border-blue-500"
            >
              <option value="">CLEARANCE RANK STATUS (ALL)</option>
              {PLAYER_STATUSES.map((st) => <option key={st} value={st}>{st.toUpperCase()}</option>)}
            </select>
          </div>

          <div className="relative">
            <Layers size={12} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-amber-400" />
            <select
              value={groupByField}
              onChange={(e) => setGroupByField(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-gray-950 border border-gray-800 rounded-xl text-xs font-bold text-amber-400 focus:outline-none focus:border-amber-500"
            >
              <option value="none">GROUPED CATEGORIZATION (NONE)</option>
              <option value="district">CLUSTER BY LOCAL DISTRICT</option>
              <option value="bloodGroup">CLUSTER BY BLOOD TYPE</option>
              <option value="status">CLUSTER BY SYSTEM RANK</option>
            </select>
          </div>
        </div>
      </div>

      {/* --- DATA RENDER GRID SWITCH LAYOUT LAYER --- */}
      {sortedPlayers.length === 0 ? (
        <div className="text-center text-gray-500 font-bold py-24 bg-gray-900/20 border border-dashed border-gray-800 rounded-2xl">
          ⚠️ No active node telemetry traces matched specified filters matrix.
        </div>
      ) : groupByField !== "none" && groupedData ? (
        /* Clustered Group Rendering Block Framework Module */
        <div className="space-y-8 animate-fade-in">
          {Object.keys(groupedData).map((groupKey) => (
            <div key={groupKey} className="space-y-4 border-l-2 border-gray-800 pl-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                <h4 className="text-md font-black uppercase text-gray-400 tracking-widest">{groupKey} ({groupedData[groupKey].length})</h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {groupedData[groupKey].map((player) => (
                  <PlayerCard 
                    key={player._id} 
                    player={player} 
                    adminEmails={adminEmails} 
                    isAdmin={isAdmin} 
                    handleEditClick={handleEditClick} 
                    handleDelete={handleDelete} 
                    copyToClipboard={copyToClipboard} 
                    runDetailedInspection={runDetailedInspection}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Flat Grid Layout Core Vector Display View Block */
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {paginatedPlayers.map((player) => (
              <PlayerCard 
                key={player._id} 
                player={player} 
                adminEmails={adminEmails} 
                isAdmin={isAdmin} 
                handleEditClick={handleEditClick} 
                handleDelete={handleDelete} 
                copyToClipboard={copyToClipboard} 
                runDetailedInspection={runDetailedInspection}
              />
            ))}
          </div>

          {/* --- INTERACTIVE PAGINATION COMPONENT CORE WIDGET --- */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-900 bg-gray-950">
            <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Displaying <span className="text-gray-300">{Math.min(sortedPlayers.length, (currentPage-1)*recordsPerPage + 1)}-{Math.min(sortedPlayers.length, currentPage * recordsPerPage)}</span> of <span className="text-blue-400">{sortedPlayers.length}</span> node files.
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="p-2 bg-gray-900 rounded-xl text-gray-400 hover:text-white border border-gray-800 disabled:opacity-30 transition"
              >
                <ChevronLeft size={16} />
              </button>
              
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                // Simple logical truncator for high page indices bounds mapping
                if (totalPages > 5 && Math.abs(currentPage - pageNum) > 1 && pageNum !== 1 && pageNum !== totalPages) {
                  if (pageNum === 2 || pageNum === totalPages - 1) return <span key={pageNum} className="text-gray-600 text-xs px-1">...</span>;
                  return null;
                }
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-8 h-8 rounded-xl font-bold text-xs border transition ${
                      currentPage === pageNum 
                        ? "bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-600/20" 
                        : "bg-gray-900 text-gray-400 border-gray-800 hover:border-gray-700"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="p-2 bg-gray-900 rounded-xl text-gray-400 hover:text-white border border-gray-800 disabled:opacity-30 transition"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="flex items-center space-x-2 text-xs font-bold text-gray-500">
              <span className="uppercase tracking-wider">Density:</span>
              <select
                value={recordsPerPage}
                onChange={(e) => { setRecordsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                className="bg-gray-900 border border-gray-800 text-gray-300 rounded-lg p-1 text-xs focus:outline-none"
              >
                <option value={12}>12 Nodes</option>
                <option value={24}>24 Nodes</option>
                <option value={36}>36 Nodes</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* --- LIVE SYSTEM SECURITY LOGGER AUDIT TERMINAL PANEL --- */}
      <div className="mt-12 bg-gray-900/80 border border-gray-800 rounded-2xl p-4 font-mono shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-800 pb-3.5 mb-3">
          <div className="flex items-center gap-2 text-gray-400 text-xs uppercase font-bold tracking-widest">
            <Terminal size={14} className="text-sky-400 animate-pulse" /> System Operation Tracker Output
          </div>
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
        </div>
        <div className="space-y-1.5 h-32 overflow-y-auto custom-scrollbar text-[11px] text-gray-500 leading-relaxed">
          {auditLogs.map((log, index) => (
            <div key={index} className="flex gap-3 truncate">
              <span className="text-sky-600 font-bold flex-shrink-0">[{log.time}]</span>
              <span className="text-gray-400">{log.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* --- System Architectural Layers Instantiations Injection Framework --- */}
      <EditPlayerModal
        isEditModalOpen={isEditModalOpen}
        currentEditingPlayer={currentEditingPlayer}
        editFormData={editFormData}
        handleEditFormSubmit={handleEditFormSubmit}
        handleEditFormChange={handleEditFormChange}
        setIsEditModalOpen={setIsEditModalOpen}
        PLAYER_STATUSES={PLAYER_STATUSES}
      />

      <PlayerDetailModal
        isOpen={isInspectOpen}
        player={inspectedPlayer}
        onClose={() => setIsInspectOpen(false)}
        adminEmails={adminEmails}
      />

      <CustomAlert
        isOpen={isAlertOpen}
        type={alertConfig.type}
        title={alertConfig.title}
        text={alertConfig.text}
        onClose={handleAlertClose}
      />
    </div>
  );
};

// --- 7. Sub-Level Reusable Isolated Display Card Atom ---
const PlayerCard = ({ 
  player, 
  adminEmails, 
  isAdmin, 
  handleEditClick, 
  handleDelete, 
  copyToClipboard, 
  runDetailedInspection 
}) => {
  const isPlayerAdmin = adminEmails.includes(player.email);
  return (
    <div
      className={`bg-gray-900 p-5 rounded-2xl shadow-xl border transition-all duration-300 transform hover:-translate-y-1.5 relative flex flex-col justify-between ${
        isPlayerAdmin 
          ? "border-rose-600/30 hover:border-rose-500 shadow-rose-950/10" 
          : "border-gray-800/90 hover:border-blue-500 shadow-black/40"
      }`}
    >
      <div>
        {/* Absolute System Identification Tag Badges */}
        <div className="absolute top-0 left-0 flex gap-0.5">
          <span className={`text-[9px] font-black tracking-widest uppercase py-1 px-3 rounded-tl-2xl rounded-br-xl text-white ${
            player.status === "Pro" ? "bg-purple-600" :
            player.status === "Captain" ? "bg-yellow-600" :
            player.status === "Active" ? "bg-green-600" : "bg-gray-600"
          }`}>
            {player.status}
          </span>
          {isPlayerAdmin && (
            <span className="bg-rose-600 text-[9px] font-black tracking-widest py-1 px-2.5 rounded-br-xl text-white">
              CORE ADM
            </span>
          )}
        </div>

        {/* Level 4 Clearance Authorization Modifiers Controls Overlay Interface */}
        <div className="absolute top-3 right-3 flex items-center bg-gray-950/80 rounded-xl p-0.5 border border-gray-800 backdrop-blur-sm z-10">
          <button
            onClick={() => runDetailedInspection(player)}
            className="text-gray-400 hover:text-white p-2 rounded-lg transition"
            title="Inspect Data Core"
          >
            <Eye size={14} />
          </button>
          {isAdmin && (
            <>
              <button
                onClick={() => handleEditClick(player)}
                className="text-amber-400 hover:text-amber-300 p-2 rounded-lg transition"
                title="Modify Parametric Map"
              >
                <Edit size={14} />
              </button>
              <button
                onClick={() => handleDelete(player._id, player.name)}
                className="text-rose-400 hover:text-rose-500 p-2 rounded-lg transition"
                title="Purge Structural Log Entry"
              >
                <Trash2 size={14} />
              </button>
            </>
          )}
        </div>

        {/* Identity Head Module Card Segment */}
        <div className="flex items-center gap-4 border-b border-gray-800/80 pb-4 mt-3 mb-4">
          <img
            src={player.photo || `https://placehold.co/100x100/2563eb/ffffff?text=${encodeURIComponent(player.name.charAt(0).toUpperCase())}`}
            alt={player.name}
            className="w-12 h-12 rounded-xl object-cover ring-2 ring-gray-800 border border-gray-950 bg-gray-950 flex-shrink-0"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://placehold.co/100x100/2563eb/ffffff?text=${encodeURIComponent(player.name.charAt(0).toUpperCase())}`;
            }}
          />
          <div className="overflow-hidden w-3/5">
            <h3 className="font-black text-base text-white truncate leading-tight" title={player.name}>
              {player.name}
            </h3>
            <p className="text-[11px] text-gray-500 font-bold flex items-center gap-1 mt-0.5">
              <MapPin size={10} className="text-gray-600 flex-shrink-0" /> <span className="truncate">{player.district || "Localization Void"}</span>
            </p>
          </div>
        </div>

        {/* Multi-Channel Communications Links Structural Framework */}
        <div className="space-y-2 text-[11px] font-bold text-gray-400">
          <div className="flex items-center justify-between gap-2 p-2 bg-gray-950/50 rounded-xl border border-gray-800/40">
            <span className="flex items-center gap-2 overflow-hidden w-full">
              <Mail size={12} className="text-indigo-400 flex-shrink-0" />
              <span className="text-gray-300 truncate font-mono" title={player.email}>{player.email}</span>
            </span>
            {player.email && (
              <button
                onClick={() => copyToClipboard(player.email, "Email Link Vector")}
                className="text-gray-600 hover:text-blue-400 p-0.5 rounded transition"
              >
                <Copy size={10} />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 p-2 bg-gray-950/50 rounded-xl border border-gray-800/40">
            <span className="flex items-center gap-2">
              <Phone size={12} className="text-emerald-400 flex-shrink-0" />
              <span className="text-gray-300 font-mono tracking-wide">{player.phone || "No Operational Link"}</span>
            </span>
            {player.phone && (
              <button
                onClick={() => copyToClipboard(player.phone, "Mobile Matrix Connection")}
                className="text-gray-600 hover:text-blue-400 p-0.5 rounded transition"
              >
                <Copy size={10} />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between px-2 py-1 text-gray-500 text-[10px]">
            <span className="flex items-center gap-1.5 uppercase tracking-wider">
              <Droplet size={12} className="text-rose-600" /> Hema-Type Cluster:
            </span>
            <span className={`font-black tracking-widest px-2 py-0.5 rounded-md text-xs ${player.bloodGroup ? "text-rose-400 bg-rose-950/20" : "text-gray-600 bg-gray-950"}`}>
              {player.bloodGroup || "VACANT"}
            </span>
          </div>
        </div>
      </div>

      {/* Action Footer Gateway Link Block */}
      {player.facebook && (
        <div className="pt-3 mt-4 border-t border-gray-800/60">
          <a
            href={player.facebook.startsWith('http') ? player.facebook : `https://${player.facebook}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2 bg-gray-950 hover:bg-blue-600 text-gray-400 hover:text-white rounded-xl text-center font-black tracking-widest text-[10px] uppercase transition flex items-center justify-center gap-2 border border-gray-800 hover:border-blue-500"
          >
            <Facebook size={12} className="text-blue-500 group-hover:text-white" /> Access Social Profile
          </a>
        </div>
      )}
    </div>
  );
};

export default PlayerInfo; 

                    //  UPDATE VISRION START 794 PORE UPDATE RELASE DIBO 

