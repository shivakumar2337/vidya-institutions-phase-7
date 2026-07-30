"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  ["Dashboard","/admin"],["Students","/admin/students"],["Trainers","/admin/trainers"],
  ["Courses","/admin/courses"],["Batches","/admin/batches"],["Enrollments","/admin/enrollments"],
  ["Attendance","/admin/attendance"],["Assignments","/admin/assignments"],["Materials","/admin/materials"],["Progress","/admin/progress"],
  ["Submissions","/admin/submissions"],["Payments","/admin/payments"],["Certificates","/admin/certificates"],["Testimonials","/admin/testimonials"],["Reports","/admin/reports"],["Audit Logs","/admin/audit"]
];

export default function AdminShell({children}:{children:React.ReactNode}) {
  const path = usePathname();
  return <div className="admin-layout">
    <aside className="sidebar">
      <Link href="/" className="side-brand"><img src="/vidya-logo.jpg" alt="Vidya"/><div><b>VIDYA</b><span>ADMIN PORTAL</span></div></Link>
      <nav>{nav.map(([name,href])=><Link key={href} className={path===href?"active":""} href={href}>{name}</Link>)}</nav>
      <Link href="/" className="side-home">← Public Website</Link>
    </aside>
    <div className="admin-main"><header className="admin-top"><div><b>Vidya Institutions</b><span>Training Management System</span></div><div className="admin-user">Administrator</div></header>{children}</div>
  </div>;
}