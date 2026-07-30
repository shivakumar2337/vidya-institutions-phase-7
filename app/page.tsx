import Link from "next/link";

const courses = [
  ["Social Media Essentials","Learn the fundamentals of modern social platforms, digital communication and responsible online presence."],
  ["WhatsApp for Business","Build professional customer communication, catalogs, workflows and business engagement."],
  ["Instagram Growth","Learn content planning, profile positioning, Reels strategy, engagement and analytics."],
  ["Facebook & Meta","Understand pages, communities, content strategy and campaign fundamentals."],
  ["YouTube Foundations","Plan, create, publish and improve educational or business video content."],
  ["Canva & Content Design","Create professional social posts, presentations and visual content."]
];

export default function Home() {
  return <main>
    <div className="topbar"><div className="container"><span>Welcome to Vidya Institutions</span><span>Inspiring Minds. Empowering Futures.</span></div></div>
    <nav className="nav"><div className="container navin">
      <Link href="/" className="brand"><img src="/vidya-logo.jpg" alt="Vidya Institutions"/><div><strong>VIDYA INSTITUTIONS</strong><span>INSPIRING MINDS • EMPOWERING FUTURES</span></div></Link>
      <div className="links"><Link href="#about">About</Link><Link href="#courses">Courses</Link><Link href="#trainers">Trainers</Link><Link href="#contact">Contact</Link><Link className="btn btn-primary" href="/login">Portal Login</Link></div>
    </div></nav>

    <header className="hero"><div className="container hero-grid">
      <div><div className="eyebrow">Premium Learning Experience</div><h1>Learn Skills.<br/>Build Confidence.<br/>Create Your Future.</h1>
      <p className="lead">Vidya Institutions provides practical, professional and future-ready training with structured learning, expert guidance and measurable student progress.</p>
      <div className="actions"><Link className="btn btn-primary" href="#courses">Explore Courses</Link><Link className="btn btn-gold" href="/enquiry">Course Enquiry</Link><Link className="btn btn-gold" href="/login">Student Login</Link></div></div>
      <div className="hero-card"><img src="/vidya-logo.jpg" alt="Vidya Institutions identity"/></div>
    </div></header>

    <div className="container stats"><div className="stat"><strong>6+</strong><span>Training Programs</span></div><div className="stat"><strong>3</strong><span>Dedicated Portals</span></div><div className="stat"><strong>100%</strong><span>Progress Tracking</span></div><div className="stat"><strong>1</strong><span>Learning Community</span></div></div>

    <section id="about"><div className="container"><div className="section-head"><div className="eyebrow">About Us</div><h2>Education for a Better Tomorrow</h2><p>We combine knowledge, values and practical skills to help learners grow with confidence. Our training ecosystem connects students, trainers and administrators in one professional platform.</p></div></div></section>

    <section id="courses" className="alt"><div className="container"><div className="section-head"><div className="eyebrow">Our Courses</div><h2>Social Apps Training Programs</h2><p>Courses can be created, updated, scheduled and assigned to trainers and batches through the Admin Portal.</p></div>
    <div className="cards">{courses.map((c,i)=><article className="card" key={c[0]}><div className="icon">{String(i+1).padStart(2,"0")}</div><h3>{c[0]}</h3><p>{c[1]}</p><Link href="/login" style={{color:"#7b1018",fontWeight:700}}>View course →</Link></article>)}</div></div></section>

    <section id="trainers"><div className="container"><div className="section-head"><div className="eyebrow">Learning Experience</div><h2>Structured for Student Success</h2></div><div className="cards">
      <div className="card"><div className="icon">✓</div><h3>Expert Guidance</h3><p>Trainer-led batches, learning materials, assignments and student progress monitoring.</p></div>
      <div className="card"><div className="icon">✓</div><h3>Track Progress</h3><p>Attendance, assignments, course completion and certificate records in one place.</p></div>
      <div className="card"><div className="icon">✓</div><h3>Professional Learning</h3><p>A premium, organized and transparent learning experience for every student.</p></div>
    </div></div></section>

    <section className="portal"><div className="container"><div className="section-head"><div className="eyebrow">One Platform</div><h2>Three Powerful Portals</h2><p>Role-based dashboards designed for the complete training lifecycle.</p></div><div className="cards">
      <div className="card"><h3>Student Portal</h3><p>Courses, batches, attendance, assignments, study materials, payments, progress and certificates.</p><Link className="btn btn-gold" href="/student">Open Demo</Link></div>
      <div className="card"><h3>Trainer Portal</h3><p>Manage batches, students, attendance, assignments, learning materials and student progress.</p><Link className="btn btn-gold" href="/trainer">Open Demo</Link></div>
      <div className="card"><h3>Admin Portal</h3><p>Control students, trainers, courses, batches, payments, enquiries, certificates and reports.</p><Link className="btn btn-gold" href="/admin">Open Demo</Link></div>
    </div></div></section>

    <footer id="contact"><div className="container"><div className="foot"><div><h3>VIDYA INSTITUTIONS</h3><p>Inspiring Minds. Empowering Futures.</p><p>Professional education, practical skills and structured growth.</p></div><div><h3>Quick Links</h3><p>About</p><p>Courses</p><p>Student Portal</p></div><div><h3>Contact</h3><p>Add your phone number</p><p>Add your email address</p><p>Add your Guntur address</p></div></div><div className="copyright">© 2026 Vidya Institutions. All rights reserved.</div></div></footer>
  </main>
}