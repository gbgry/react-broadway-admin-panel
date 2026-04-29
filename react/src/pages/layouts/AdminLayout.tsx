// import { useState } from 'react';
// import { Outlet, Link, useLocation } from 'react-router-dom';

import { useState } from "react";
import { Link, Outlet } from "react-router";
import { useLocation } from "react-router-dom";
import { AdminHeader } from "../../components/header/AdminHeader";
import { AdminSidebar } from "../../components/sidebar/AdminSidebar";
import { AdminFooter } from "../../components/footer/AdminFooter";

// interface MenuItem {
//   id: string;
//   label: string;
//   icon: string;
//   path: string;
//   children?: MenuItem[];
// }

// const AdminLayout = () => {
//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const location = useLocation();

//   const menuItems: MenuItem[] = [
//     {
//       id: 'dashboard',
//       label: 'Dashboard',
//       icon: '📊',
//       path: '/admin/dashboard'
//     },
//     {
//       id: 'users',
//       label: 'Users',
//       icon: '👥',
//       path: '/admin/users'
//     },
//     {
//       id: 'content',
//       label: 'Content',
//       icon: '📝',
//       path: '/admin/content',
//       children: [
//         {
//           id: 'posts',
//           label: 'Posts',
//           icon: '📄',
//           path: '/admin/content/posts'
//         },
//         {
//           id: 'pages',
//           label: 'Pages',
//           icon: '📖',
//           path: '/admin/content/pages'
//         },
//         {
//           id: 'media',
//           label: 'Media',
//           icon: '🖼️',
//           path: '/admin/content/media'
//         }
//       ]
//     },
//     {
//       id: 'settings',
//       label: 'Settings',
//       icon: '⚙️',
//       path: '/admin/settings'
//     },
//     {
//       id: 'analytics',
//       label: 'Analytics',
//       icon: '📈',
//       path: '/admin/analytics'
//     }
//   ];

//   const isActive = (path: string) => {
//     return location.pathname === path || location.pathname.startsWith(path + '/');
//   };

//   const toggleSidebar = () => {
//     setSidebarOpen(!sidebarOpen);
//   };

//   const toggleMobileMenu = () => {
//     setMobileMenuOpen(!mobileMenuOpen);
//   };

//   const renderMenuItem = (item: MenuItem, level: number = 0) => {
//     const hasChildren = item.children && item.children.length > 0;
//     const isItemActive = isActive(item.path);

//     return (
//       <div key={item.id} className="w-full">
//         <Link
//           to={item.path}
//           className={`
//             flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200
//             ${isItemActive
//               ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
//               : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
//             }
//             ${level > 0 ? 'ml-' + (level * 4) : ''}
//           `}
//           onClick={() => setMobileMenuOpen(false)}
//         >
//           <span className="mr-3 text-lg">{item.icon}</span>
//           {(sidebarOpen || mobileMenuOpen) && (
//             <span className="flex-1">{item.label}</span>
//           )}
//           {hasChildren && (sidebarOpen || mobileMenuOpen) && (
//             <svg
//               className="w-4 h-4 ml-2 transition-transform duration-200"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//             </svg>
//           )}
//         </Link>
//         {hasChildren && (sidebarOpen || mobileMenuOpen) && (
//           <div className="mt-1 space-y-1">
//             {item.children!.map(child => renderMenuItem(child, level + 1))}
//           </div>
//         )}
//       </div>
//     );
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
//       {/* Mobile menu overlay */}
//       {mobileMenuOpen && (
//         <div
//           className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
//           onClick={toggleMobileMenu}
//         />
//       )}

//       {/* Sidebar */}
//       <aside className={`
//         fixed top-0 left-0 z-50 h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700
//         transition-transform duration-300 ease-in-out
//         ${sidebarOpen ? 'w-64' : 'w-16'}
//         ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
//       `}>
//         <div className="flex flex-col h-full">
//           {/* Sidebar Header */}
//           <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-700">
//             <div className="flex items-center">
//               <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
//                 <span className="text-white font-bold text-sm">A</span>
//               </div>
//               {(sidebarOpen || mobileMenuOpen) && (
//                 <span className="ml-3 text-lg font-semibold text-gray-900 dark:text-white">
//                   Admin Panel
//                 </span>
//               )}
//             </div>
//             <button
//               onClick={toggleSidebar}
//               className="hidden lg:block p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
//             >
//               <svg className="w-5 h-5 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//               </svg>
//             </button>
//           </div>

//           {/* Navigation Menu */}
//           <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto">
//             {menuItems.map(item => renderMenuItem(item))}
//           </nav>

//           {/* Sidebar Footer */}
//           <div className="p-4 border-t border-gray-200 dark:border-gray-700">
//             {(sidebarOpen || mobileMenuOpen) && (
//               <div className="flex items-center">
//                 <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
//                 <div className="ml-3">
//                   <p className="text-sm font-medium text-gray-900 dark:text-white">Admin User</p>
//                   <p className="text-xs text-gray-500 dark:text-gray-400">admin@example.com</p>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <div className={`lg:ml-${sidebarOpen ? '64' : '16'} transition-all duration-300`}>
//         {/* Header */}
//         <header className="sticky top-0 z-30 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
//           <div className="flex items-center justify-between h-16 px-4">
//             <div className="flex items-center">
//               <button
//                 onClick={toggleMobileMenu}
//                 className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
//               >
//                 <svg className="w-6 h-6 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                 </svg>
//               </button>
//               <button
//                 onClick={toggleSidebar}
//                 className="hidden lg:block p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
//               >
//                 <svg className="w-6 h-6 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                 </svg>
//               </button>
//             </div>

//             <div className="flex items-center space-x-4">
//               {/* Search Bar */}
//               <div className="hidden md:block">
//                 <div className="relative">
//                   <input
//                     type="text"
//                     placeholder="Search..."
//                     className="w-64 px-4 py-2 pl-10 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
//                   />
//                   <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                   </svg>
//                 </div>
//               </div>

//               {/* Notifications */}
//               <button className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
//                 <svg className="w-6 h-6 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
//                 </svg>
//                 <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
//               </button>

//               {/* User Menu */}
//               <div className="relative">
//                 <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
//                   <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
//                   <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                   </svg>
//                 </button>
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Page Content */}
//         <main className="p-6">
//           <div className="max-w-7xl mx-auto">
//             <Outlet />
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default AdminLayout;

// interface MenuItem {
//   id: string;
//   label: string;
//   icon: string;
//   path: string;
//   children?: MenuItem[];
// }

// const menuItems: MenuItem[] = [
//   {
//     id: 'dashboard',
//     label: 'Dashboard',
//     icon: '📊',
//     path: '/admin/dashboard'
//   },
//   {
//     id: 'users',
//     label: 'Users',
//     icon: '👥',
//     path: '/admin/users'
//   },
//   {
//     id: 'content',
//     label: 'Content',
//     icon: '📝',
//     path: '/admin/content',
//     children: [
//       {
//         id: 'posts',
//         label: 'Posts',
//         icon: '📄',
//         path: '/admin/content/posts'
//       },
//       {
//         id: 'pages',
//         label: 'Pages',
//         icon: '📖',
//         path: '/admin/content/pages'
//       },
//       {
//         id: 'media',
//         label: 'Media',
//         icon: '🖼️',
//         path: '/admin/content/media'
//       }
//     ]
//   },
//   {
//     id: 'settings',
//     label: 'Settings',
//     icon: '⚙️',
//     path: '/admin/settings'
//   },
//   {
//     id: 'analytics',
//     label: 'Analytics',
//     icon: '📈',
//     path: '/admin/analytics'
//   }
// ];

// export const AdminLayout = () => {
//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [darkMode, setDarkMode] = useState(false);
//   const location = useLocation();

//   const isActive = (path: string) => {
//     return location.pathname === path || location.pathname.startsWith(path + '/');
//   };

//   const toggleSidebar = () => {
//     setSidebarOpen(!sidebarOpen);
//   };

//   const toggleMobileMenu = () => {
//     setMobileMenuOpen(!mobileMenuOpen);
//   };

//   const toggleDarkMode = () => {
//     setDarkMode(!darkMode);
//     if (!darkMode) {
//       document.documentElement.classList.add('dark');
//     } else {
//       document.documentElement.classList.remove('dark');
//     }
//   };

//   const renderMenuItem = (item: MenuItem, level: number = 0) => {
//     const hasChildren = item.children && item.children.length > 0;
//     const isItemActive = isActive(item.path);

//     return (
//       <div key={item.id} className="w-full">
//         <Link
//           to={item.path}
//           className={`
//             flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200
//             ${isItemActive
//               ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
//               : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
//             }
//             ${level > 0 ? 'ml-' + (level * 4) : ''}
//           `}
//           onClick={() => setMobileMenuOpen(false)}
//         >
//           <span className="mr-3 text-lg">{item.icon}</span>
//           {(sidebarOpen || mobileMenuOpen) && (
//             <span className="flex-1">{item.label}</span>
//           )}
//           {hasChildren && (sidebarOpen || mobileMenuOpen) && (
//             <svg
//               className="w-4 h-4 ml-2 transition-transform duration-200"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//             </svg>
//           )}
//         </Link>
//         {hasChildren && (sidebarOpen || mobileMenuOpen) && (
//           <div className="mt-1 space-y-1">
//             {item.children!.map(child => renderMenuItem(child, level + 1))}
//           </div>
//         )}
//       </div>
//     );
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
//       {/* Mobile menu overlay */}
//       {mobileMenuOpen && (
//         <div
//           className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
//           onClick={toggleMobileMenu}
//         />
//       )}

//       {/* Sidebar */}
//       <aside className={`
//         fixed top-0 left-0 z-50 h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700
//         transition-transform duration-300 ease-in-out
//         ${sidebarOpen ? 'w-64' : 'w-16'}
//         ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
//       `}>
//         <div className="flex flex-col h-full">
//           {/* Sidebar Header */}
//           <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-700">
//             <div className="flex items-center">
//               <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
//                 <span className="text-white font-bold text-sm">A</span>
//               </div>
//               {(sidebarOpen || mobileMenuOpen) && (
//                 <span className="ml-3 text-lg font-semibold text-gray-900 dark:text-white">
//                   Admin Panel
//                 </span>
//               )}
//             </div>
//             <button
//               onClick={toggleSidebar}
//               className="hidden lg:block p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
//             >
//               <svg className="w-5 h-5 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//               </svg>
//             </button>
//           </div>

//           {/* Navigation Menu */}
//           <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto">
//             {menuItems.map(item => renderMenuItem(item))}
//           </nav>

//           {/* Sidebar Footer */}
//           <div className="p-4 border-t border-gray-200 dark:border-gray-700">
//             {(sidebarOpen || mobileMenuOpen) && (
//               <div className="flex items-center">
//                 <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
//                 <div className="ml-3">
//                   <p className="text-sm font-medium text-gray-900 dark:text-white">Admin User</p>
//                   <p className="text-xs text-gray-500 dark:text-gray-400">admin@example.com</p>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <div className={`lg:ml-${sidebarOpen ? '64' : '16'} transition-all duration-300`}>
//         {/* Header */}
//         <header className="sticky top-0 z-30 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
//           <div className="flex items-center justify-between h-16 px-4">
//             <div className="flex items-center">
//               <button
//                 onClick={toggleMobileMenu}
//                 className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
//               >
//                 <svg className="w-6 h-6 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                 </svg>
//               </button>
//               <button
//                 onClick={toggleSidebar}
//                 className="hidden lg:block p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
//               >
//                 <svg className="w-6 h-6 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                 </svg>
//               </button>
//             </div>

//             <div className="flex items-center space-x-4">
//               {/* Search Bar */}
//               <div className="hidden md:block">
//                 <div className="relative">
//                   <input
//                     type="text"
//                     placeholder="Search..."
//                     className="w-64 px-4 py-2 pl-10 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
//                   />
//                   <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                   </svg>
//                 </div>
//               </div>

//               {/* Dark Mode Toggle */}
//               <button
//                 onClick={toggleDarkMode}
//                 className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
//               >
//                 {darkMode ? (
//                   <svg className="w-6 h-6 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
//                   </svg>
//                 ) : (
//                   <svg className="w-6 h-6 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
//                   </svg>
//                 )}
//               </button>

//               {/* Notifications */}
//               <button className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
//                 <svg className="w-6 h-6 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
//                 </svg>
//                 <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
//               </button>

//               {/* User Menu */}
//               <div className="relative">
//                 <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
//                   <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
//                   <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                   </svg>
//                 </button>
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Page Content */}
//         <main className="p-6">
//           <div className="max-w-7xl mx-auto">
//             <Outlet />
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default AdminLayout;

export default function AdminLayout() {
  return (
    <>
      <AdminHeader></AdminHeader>
      <section className="w-full flex flex-col">
        <div className="w-full flex">
          <AdminSidebar />
          <section className="flex w-4/5 items-center justify-center">
            <Outlet />
          </section>
        </div>
        <AdminFooter></AdminFooter>
      </section>
    </>
  );
}
