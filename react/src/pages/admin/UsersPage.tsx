// import { Heading } from '../../components/ui/typography/Headings';

import { useState } from "react";

// const UsersPage = () => {
//   const users = [
//     { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
//     { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Editor', status: 'Active' },
//     { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive' },
//     { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Editor', status: 'Active' },
//     { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'User', status: 'Active' },
//   ];

//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <Heading pageTitle="Users" />
//         <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
//           Add New User
//         </button>
//       </div>

//       <div className="bg-white shadow rounded-lg dark:bg-gray-800">
//         <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
//           <div className="flex items-center justify-between">
//             <div className="relative">
//               <input
//                 type="text"
//                 placeholder="Search users..."
//                 className="w-64 px-4 py-2 pl-10 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
//               />
//               <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//               </svg>
//             </div>
//             <div className="flex items-center space-x-2">
//               <button className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700">
//                 Filter
//               </button>
//               <button className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700">
//                 Export
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead className="bg-gray-50 dark:bg-gray-700">
//               <tr>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">
//                   Name
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">
//                   Email
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">
//                   Role
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">
//                   Status
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">
//                   Actions
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
//               {users.map((user) => (
//                 <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <div className="flex items-center">
//                       <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
//                       <div className="ml-3">
//                         <p className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</p>
//                       </div>
//                     </div>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <p className="text-sm text-gray-900 dark:text-white">{user.email}</p>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <span className={`px-2 py-1 text-xs font-medium rounded-full ${
//                       user.role === 'Admin' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' :
//                       user.role === 'Editor' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
//                       'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
//                     }`}>
//                       {user.role}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <span className={`px-2 py-1 text-xs font-medium rounded-full ${
//                       user.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
//                       'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
//                     }`}>
//                       {user.status}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
//                     <button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 mr-3">
//                       Edit
//                     </button>
//                     <button className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
//           <div className="flex items-center justify-between">
//             <p className="text-sm text-gray-700 dark:text-gray-300">
//               Showing 1 to {users.length} of {users.length} results
//             </p>
//             <div className="flex items-center space-x-2">
//               <button className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700">
//                 Previous
//               </button>
//               <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg">
//                 1
//               </button>
//               <button className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700">
//                 Next
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UsersPage;

export const UsersPage = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Ram", email: "ram@test.com" },
    { id: 2, name: "Sita", email: "sita@test.com" },
    { id: 3, name: "Hari", email: "hari@test.com" },
  ]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const addUser = () => {
    const newUser = {
      id: Date.now(),
      name,
      email,
    };
    setUsers([...users, newUser]);

    setName("");
    setEmail("");
  };

  const deleteUser = (id: number) => {
    setUsers(users.filter((user) => user.id != id));
  };
  return (
    <div>
      <h1>Users page</h1>

      <div>
        <input
          placeholder="enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="enter email"
          value={email}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={addUser}>Add User</button>
      </div>
      
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => {
            return (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>

                <td>
                  <button>Edit</button>
                  <button
                    onClick={() => {
                      deleteUser(user.id);
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
