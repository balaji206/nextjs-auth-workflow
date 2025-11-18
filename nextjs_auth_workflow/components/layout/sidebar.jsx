import React from "react";

const Sidebar = ({ role }) => {
  const studentLinks = [
    { href: "/student_dashboard", label: "Dashboard" },
    { href: "/courses", label: "Courses" }
  ];

  const adminLinks = [
    { href: "/admin_dashboard", label: "Admin Panel" },
    { href: "/manage_users", label: "Manage Users" }
  ];

  const tutorLinks = [
    { href: "/tutor_dashboard", label: "Tutor Panel" },
    { href: "/lessons", label: "Lessons" }
  ];

  let links = role === "admin" ? adminLinks : role === "tutor" ? tutorLinks : studentLinks;

  return (
    <aside className="hidden md:block w-64 h-screen bg-gray-100 border-r p-4">
      <nav className="flex flex-col gap-4">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="text-blue-600 hover:underline">
            {l.label}
          </a>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
