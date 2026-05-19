import React from 'react';
import { ArrowRight, Code, Cpu, Database, Mail, Terminal, User, Send, ExternalLink } from 'lucide-react'; // เพิ่ม Icon ใหม่

import projects from '../app/data/projects.json';

export default function Home() {
  // ข้อมูลจำลองสำหรับผลงาน
  // const projects = [
  //   {
  //     id: 1,
  //     title: 'Automated Ad Spend Tracker',
  //     description: 'ระบบดึงข้อมูลค่าโฆษณาผ่าน API อัตโนมัติ ประมวลผลและส่งรายงานแจ้งเตือนเข้า Slack ช่วยลดเวลาการทำ Manual Report',
  //     tags: ['n8n', 'Slack API', 'Automation'],
  //     icon: <Cpu className="w-6 h-6 text-blue-400" />,
  //     gradient: 'from-blue-500/20 to-cyan-500/20',
  //   },
  //   {
  //     id: 2,
  //     title: 'Recycle AI Vision',
  //     description: 'โมเดล Computer Vision สำหรับตรวจจับและคัดแยกประเภทขวดพลาสติกเพื่อการรีไซเคิลด้วยความแม่นยำสูง',
  //     tags: ['YOLOv8', 'Python', 'Machine Learning'],
  //     icon: <Database className="w-6 h-6 text-purple-400" />,
  //     gradient: 'from-purple-500/20 to-pink-500/20',
  //   },
  //   {
  //     id: 3,
  //     title: 'CutQ Barber Booking',
  //     description: 'Web Application สำหรับจองคิวร้านตัดผมออนไลน์ พร้อมระบบจัดการหลังบ้านสำหรับช่างและเจ้าของร้าน',
  //     tags: ['Next.js', 'Tailwind', 'PHP'],
  //     icon: <Code className="w-6 h-6 text-emerald-400" />,
  //     gradient: 'from-emerald-500/20 to-teal-500/20',
  //   },
  // ];

  // ข้อมูลจำลองสำหรับทักษะความสามารถ
  const skills = [
    { category: 'Frontend', icon: <Terminal className="w-5 h-5 text-blue-400" />, items: ['Next.js', 'React', 'Tailwind CSS', 'Figma'] },
    { category: 'Backend & DB', icon: <Database className="w-5 h-5 text-purple-400" />, items: ['Node.js', 'PHP', 'PostgreSQL', 'MongoDB'] },
    { category: 'AI & Data', icon: <Cpu className="w-5 h-5 text-emerald-400" />, items: ['Python', 'YOLOv8', 'Machine Learning', 'Pandas'] },
    { category: 'DevOps & Tools', icon: <Code className="w-5 h-5 text-pink-400" />, items: ['Docker', 'Git', 'n8n', 'Slack API'] },
  ];

  return (
    <>
      {/* ================= NAVBAR SECTION ================= */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/70 backdrop-blur-lg border-b border-slate-800/50 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="text-2xl font-black tracking-tighter text-white">
            Dev<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Space.</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
            <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
            <a href="#contact" className="px-5 py-2.5 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-full transition-all">
              Contact Me
            </a>
          </div>

          {/* Mobile Menu Button (Optional / Visual Only for now) */}
          <button className="md:hidden text-slate-300 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
          </button>
        </div>
      </nav>

      {/* ================= HERO SECTION ================= */}
      <main className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/30 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

        <div className="relative z-10 w-full max-w-5xl mx-auto px-6">
          <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 md:p-16 shadow-2xl text-center md:text-left flex flex-col md:flex-row items-center gap-10">

            {/* Text Content */}
            <div className="flex-1">
              <div className="inline-block px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-sm font-medium mb-6">
                🚀 Welcome to my universe
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight mb-4">
                Hi, I'm <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                  Full-Stack Developer
                </span>
              </h1>
              <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
                ผมหลงใหลในการสร้างสรรค์เว็บไซต์ที่ล้ำสมัย และการนำ AI/Automation มาประยุกต์ใช้เพื่อแก้ปัญหาในโลกความเป็นจริง พัฒนาตั้งแต่ระบบหน้าบ้านไปจนถึงฐานข้อมูล
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
                <a href="#projects" className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] text-center">
                  ดูผลงานของฉัน
                </a>
                <a href="#contact" className="w-full sm:w-auto px-8 py-3.5 border border-slate-600 hover:border-slate-400 hover:bg-slate-800/50 text-slate-300 rounded-full font-semibold transition-all duration-300 text-center">
                  ติดต่อพูดคุย
                </a>
              </div>
            </div>

            {/* Profile Image Area */}
            <div className="hidden md:flex w-72 h-72 lg:w-96 lg:h-96 relative justify-center items-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full blur-2xl opacity-20"></div>
              <div className="relative w-full h-full bg-slate-800/80 border border-slate-600/50 rounded-full overflow-hidden flex items-center justify-center backdrop-blur-sm">
                <span className="text-slate-500 text-sm">[ ใส่รูป Profile ที่นี่ ]</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ================= PROJECTS SECTION ================= */}
      <section id="projects" className="relative py-24 border-t border-slate-800/50 bg-slate-950/50">
        <div className="max-w-6xl mx-auto px-6 relative z-10">

          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Featured Projects</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">รวมผลงานที่คัดสรรมาแล้ว ทั้งการพัฒนาระบบ Web Application, การทำงานกับข้อมูล และการนำโมเดล AI มาใช้งานจริง</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project.id} className="group relative p-6 bg-slate-900/50 hover:bg-slate-800/80 backdrop-blur-sm border border-slate-800 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] flex flex-col h-full">
                <div className="text-xs font-semibold tracking-wider text-blue-400 mb-3 uppercase">
                  {project.category}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-slate-400 mb-6 text-sm leading-relaxed flex-grow">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-800/50">
                  <div className="flex gap-2">
                    {project.tech.slice(0, 2).map((tech, i) => (
                      <span key={i} className="text-xs font-medium px-2 py-1 bg-slate-950 text-slate-300 rounded-md border border-slate-800">
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 2 && (
                      <span className="text-xs font-medium px-2 py-1 bg-slate-950 text-slate-400 rounded-md border border-slate-800">
                        +{project.tech.length - 2}
                      </span>
                    )}
                  </div>
                  
                  <button 
                    // onClick={() => setSelectedProject(project)}
                    className="flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
                  >
                    รายละเอียด <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= ABOUT & SKILLS SECTION ================= */}
      <section id="about" className="relative py-24 border-t border-slate-800/50 bg-slate-900/30">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16">

            {/* About Text */}
            <div className="lg:w-1/3">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                  <User className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-3xl font-bold text-white">About Me</h2>
              </div>
              <p className="text-slate-400 leading-relaxed mb-6">
                ผมเป็นนักพัฒนาที่สนุกกับการเปลี่ยนไอเดียให้กลายเป็นระบบที่ใช้งานได้จริง ไม่ว่าจะเป็นการออกแบบ UI/UX ที่สวยงาม การวางโครงสร้าง Database ที่มีประสิทธิภาพ หรือการเชื่อมต่อ API เพื่อทำระบบ Automation
              </p>
              <p className="text-slate-400 leading-relaxed">
                เป้าหมายของผมคือการนำเทคโนโลยีสมัยใหม่ เช่น AI และระบบอัตโนมัติ มาช่วยลดภาระงานซ้ำซ้อน และสร้างประสบการณ์ที่ยอดเยี่ยมให้กับผู้ใช้งาน
              </p>
            </div>

            {/* Skills Grid */}
            <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <div key={index} className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:border-slate-600 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    {skill.icon}
                    <h3 className="text-lg font-semibold text-white">{skill.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item, i) => (
                      <span key={i} className="px-3 py-1 bg-slate-800/80 text-slate-300 text-sm rounded-md border border-slate-700/50">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section id="contact" className="relative py-24 border-t border-slate-800/50 bg-slate-950">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-800/80 border border-slate-700 mb-6">
            <Mail className="w-8 h-8 text-blue-400" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Let's Work Together</h2>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto">
            มีโปรเจกต์ที่น่าสนใจ หรือต้องการปรึกษาเรื่องการพัฒนาระบบ? ส่งข้อความหาผมได้เลยครับ ข้อความนี้จะส่งตรงเข้า Slack ของผมทันที!
          </p>

          {/* Contact Form */}
          <form className="max-w-2xl mx-auto bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 text-left shadow-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">ชื่อของคุณ</label>
                <input type="text" className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">อีเมลติดต่อกลับ</label>
                <input type="email" className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" placeholder="john@example.com" />
              </div>
            </div>
            <div className="mb-8">
              <label className="block text-sm font-medium text-slate-400 mb-2">ข้อความ</label>
              <textarea rows={4} className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none" placeholder="บอกเล่าเกี่ยวกับโปรเจกต์ของคุณ..."></textarea>
            </div>
            <button type="button" className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-xl font-bold text-lg transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(147,51,234,0.5)] flex items-center justify-center gap-2">
              <Send className="w-5 h-5" />
              ส่งข้อความ
            </button>
          </form>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="py-8 text-center border-t border-slate-800/80 bg-slate-950 text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} My Portfolio. Built with Next.js, Tailwind CSS & Magic ✨</p>
      </footer>
    </>
  );
}