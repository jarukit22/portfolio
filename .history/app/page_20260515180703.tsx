'use client';

import { useState } from 'react';
import { 
  Terminal, Code, Database, Cpu, Layout, Server, 
  Bot, Shield, ChevronRight, Mail, Send, X, 
  CheckCircle2, ExternalLink, Github, User, Briefcase 
} from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Automated Ad Spend Tracker",
    category: "Automation / Data",
    description: "ระบบดึงข้อมูลค่าโฆษณาจาก Facebook & Google Ads และสรุปยอดแจ้งเตือนผ่าน Slack ทุกเช้า",
    tech: ["n8n", "Node.js", "Slack API"],
    fullDescription: "โปรเจกต์นี้เริ่มต้นจากปัญหาที่ทีมการตลาดต้องเสียเวลาดึง Report ค่าโฆษณาทุกวัน ผมจึงพัฒนาระบบ Automation ที่สามารถเชื่อมต่อกับ API ของแพลตฟอร์มโฆษณาต่างๆ เพื่อดึงข้อมูล วิเคราะห์ และสร้างรายงานสรุปผลส่งตรงเข้าห้อง Slack ของทีมแบบอัตโนมัติ ช่วยลดเวลาการทำงานได้ถึง 10 ชั่วโมงต่อสัปดาห์",
    features: ["เชื่อมต่อ Facebook Ads & Google Ads API", "ระบบตั้งเวลาการทำงานอัตโนมัติ (Cron Job)", "แจ้งเตือนผ่าน Slack พร้อมกราฟสรุปผล", "บันทึกข้อมูลย้อนหลังลง Google Sheets"]
  },
  {
    id: 2,
    title: "AI Recyclable Waste Sorting",
    category: "Machine Learning",
    description: "โมเดล Computer Vision สำหรับตรวจจับและแยกประเภทขวดพลาสติกอัตโนมัติด้วยความแม่นยำ 95%",
    tech: ["Python", "YOLOv8", "OpenCV"],
    fullDescription: "ระบบตรวจจับและคัดแยกขยะรีไซเคิลโดยใช้กล้องเว็บแคมธรรมดา ร่วมกับโมเดล YOLOv8 ที่ถูกเทรนด้วยภาพขยะกว่า 5,000 ภาพ ระบบสามารถวิเคราะห์และระบุประเภทขยะ (เช่น ขวด PET, กระป๋องอลูมิเนียม) ได้แบบ Real-time",
    features: ["Object Detection ด้วย YOLOv8 แบบ Real-time", "ระบบนับจำนวนและแยกประเภทขยะอัตโนมัติ", "ส่งข้อมูลจำนวนขยะเข้าฐานข้อมูล", "Dashboard แสดงผลสถิติการคัดแยกรายวัน"]
  },
  {
    id: 3,
    title: "CutQ - Salon Booking App",
    category: "Full-Stack Web",
    description: "เว็บแอปพลิเคชันจัดการคิวร้านตัดผม ลดปัญหาลูกค้ามารอหน้าร้านและจัดการคิวช่างได้มีประสิทธิภาพ",
    tech: ["Next.js", "Tailwind", "PostgreSQL"],
    fullDescription: "แพลตฟอร์มสำหรับจองคิวร้านตัดผม ที่ออกแบบมาเพื่อแก้ปัญหาลูกค้าต้องมานั่งรอคิวที่ร้านนานๆ ระบบมีทั้งฝั่งลูกค้าสำหรับเลือกช่างและเวลาที่สะดวก และฝั่งร้านค้าสำหรับจัดการคิวและดูรายได้",
    features: ["ระบบล็อกอินและจัดการโปรไฟล์", "ปฏิทินเลือกวันและเวลาจองคิวแบบ Real-time", "ระบบแจ้งเตือนเมื่อใกล้ถึงคิว", "ระบบจัดการพนักงานและรายงานรายได้ของร้าน"]
  }
];

const skills = [
  { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "TypeScript"], icon: <Layout className="text-blue-400" /> },
  { category: "Backend", items: ["Node.js", "PHP", "PostgreSQL", "REST API"], icon: <Server className="text-emerald-400" /> },
  { category: "AI & Data", items: ["Python", "YOLOv8", "OpenCV", "Pandas"], icon: <Bot className="text-purple-400" /> },
  { category: "Tools", items: ["Git", "Docker", "n8n", "Figma"], icon: <Cpu className="text-orange-400" /> },
];

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  return (
    <>
      {/* ================= NAVBAR SECTION ================= */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent flex items-center gap-2">
            <Terminal size={24} className="text-blue-400" />
            DevSpace
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#home" className="hover:text-blue-400 transition-colors">Home</a>
            <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
            <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
          </div>
          <a href="#contact" className="px-4 py-2 bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white border border-blue-500/50 rounded-lg text-sm font-medium transition-all">
            Hire Me
          </a>
        </div>
      </nav>

      {}
      {/* ================= HERO SECTION ================= */}
      <main id="home" className="relative flex min-h-screen flex-col items-center justify-center p-6 sm:p-24 overflow-hidden pt-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] -z-10"></div>
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/20 rounded-full blur-[120px] -z-10"></div>
        
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] -z-20"></div>

        <div className="text-center z-10 space-y-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-slate-700 text-sm text-blue-400 backdrop-blur-sm mb-4">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            Available for new projects
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-500">
            Building Digital <br className="hidden sm:block" /> Experiences
          </h1>
          
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Full-Stack Developer & Automation Enthusiast. 
            เปลี่ยนไอเดียซับซ้อนให้เป็นระบบที่ใช้งานได้จริง ด้วยโค้ดที่สะอาดและ AI.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <a href="#projects" className="px-8 py-4 w-full sm:w-auto rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all flex items-center justify-center gap-2 group">
              ดูผลงานของฉัน 
              <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20}/>
            </a>
            <a href="#contact" className="px-8 py-4 w-full sm:w-auto rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold border border-slate-700 transition-all">
              ติดต่องาน
            </a>
          </div>
        </div>
      </main>

      {}
      {/* ================= PROJECTS SECTION ================= */}
      <section id="projects" className="relative py-24 border-t border-slate-800/50 bg-slate-950/50">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 flex items-center gap-3">
              <Code className="text-blue-500" size={32} />
              Featured Projects
            </h2>
            <p className="text-slate-400 text-lg">ผลงานบางส่วนที่ผมได้พัฒนาและออกแบบระบบด้วยตัวเอง</p>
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
                    onClick={() => setSelectedProject(project)}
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

      {}
      {/* ================= ABOUT & SKILLS SECTION ================= */}
      <section id="about" className="py-24 border-t border-slate-800/50 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* About Me */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 flex items-center gap-3">
                <User className="text-purple-500" size={32} />
                About Me
              </h2>
              <div className="prose prose-invert prose-slate text-slate-400 text-lg leading-relaxed">
                <p className="mb-4">
                  สวัสดีครับ ผมเป็นนักพัฒนาที่หลงใหลในการสร้างสรรค์ซอฟต์แวร์ที่แก้ปัญหาได้จริง 
                  มีความสนใจเป็นพิเศษในด้าน <strong>Web Development</strong>, <strong>Automation</strong> และการนำ <strong>AI</strong> มาประยุกต์ใช้ในธุรกิจ
                </p>
                <p>
                  ผมเชื่อว่าโค้ดที่ดีไม่ใช่แค่โค้ดที่ทำงานได้ แต่ต้องเป็นโค้ดที่อ่านง่าย ดูแลรักษาง่าย 
                  และส่งมอบประสบการณ์ที่ดีที่สุดให้กับผู้ใช้งาน
                </p>
              </div>
              
              <div className="mt-8 flex gap-4">
                <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl">
                  <div className="text-3xl font-bold text-white mb-1">3+</div>
                  <div className="text-sm text-slate-400">Years of Experience</div>
                </div>
                <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl">
                  <div className="text-3xl font-bold text-white mb-1">15+</div>
                  <div className="text-sm text-slate-400">Projects Completed</div>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 flex items-center gap-3">
                <Cpu className="text-blue-500" size={32} />
                Technical Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skills.map((skillGroup, idx) => (
                  <div key={idx} className="p-5 bg-slate-900/50 border border-slate-800 rounded-2xl">
                    <div className="flex items-center gap-3 mb-4">
                      {skillGroup.icon}
                      <h3 className="text-white font-semibold">{skillGroup.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((item, i) => (
                        <span key={i} className="text-xs font-medium px-2.5 py-1.5 bg-slate-950 text-slate-300 rounded-lg border border-slate-800">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {}
      {/* ================= CONTACT SECTION ================= */}
      <section id="contact" className="py-24 border-t border-slate-800/50 bg-slate-950/50 relative">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
        
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Mail className="w-12 h-12 text-blue-500 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to collaborate?
          </h2>
          <p className="text-slate-400 mb-10 text-lg">
            สนใจพูดคุยเรื่องโปรเจกต์ จ้างงาน หรือแลกเปลี่ยนไอเดีย ส่งข้อความหาผมได้เลยครับ
          </p>

          <form className="space-y-4 text-left" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 ml-1">Name</label>
                <input type="text" placeholder="John Doe" className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all placeholder:text-slate-600" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 ml-1">Email</label>
                <input type="email" placeholder="john@example.com" className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all placeholder:text-slate-600" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 ml-1">Message</label>
              <textarea rows={4} placeholder="เล่าไอเดียของคุณให้ผมฟังหน่อย..." className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all resize-none placeholder:text-slate-600"></textarea>
            </div>
            
            <button className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)]">
              <Send size={18} /> ส่งข้อความ
            </button>
          </form>
        </div>
      </section>

      {}
      {/* ================= FOOTER SECTION ================= */}
      <footer className="py-8 text-center text-slate-500 border-t border-slate-800/50 bg-slate-950 text-sm">
        <p>© {new Date().getFullYear()} DevSpace. Crafted with Next.js & Tailwind.</p>
      </footer>

      {}
      {/* ================= PROJECT DETAIL MODAL ================= */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 opacity-100 transition-opacity">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md cursor-pointer" 
            onClick={() => setSelectedProject(null)}
          ></div>

          {/* Modal Box */}
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl z-10 flex flex-col animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header / Banner */}
            <div className="h-48 sm:h-64 bg-gradient-to-br from-blue-900/40 to-purple-900/40 relative rounded-t-2xl border-b border-slate-800 flex items-center justify-center overflow-hidden shrink-0">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px] opacity-20"></div>
              <Terminal className="w-24 h-24 text-slate-700/50" />
              
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 bg-slate-950/50 hover:bg-slate-800 text-slate-400 hover:text-white rounded-full transition-colors backdrop-blur-md"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-10 text-left">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-sm font-semibold rounded-full border border-blue-500/20">
                  {selectedProject.category}
                </span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-6 tracking-tight">
                {selectedProject.title}
              </h3>

              <div className="flex flex-wrap gap-2 mb-8">
                {selectedProject.tech.map((tech: string, i: number) => (
                  <span key={i} className="text-sm font-medium px-3 py-1.5 bg-slate-950 text-slate-300 rounded-lg border border-slate-800">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="space-y-8">
                <div>
                  <h4 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
                    <Terminal size={20} className="text-blue-400"/> ภาพรวมโปรเจกต์ (Overview)
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-lg">
                    {selectedProject.fullDescription}
                  </p>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                    <CheckCircle2 size={20} className="text-emerald-400"/> ฟีเจอร์หลัก (Key Features)
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedProject.features.map((feature: string, i: number) => (
                      <li key={i} className="flex items-start gap-3 text-slate-300 bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-slate-800 flex flex-wrap gap-4">
                <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)]">
                  <ExternalLink size={18} /> เข้าชมเว็บไซต์จริง (Live Demo)
                </button>
                <button className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl flex items-center gap-2 transition-all border border-slate-700">
                  {/* <Github size={18} /> ดูโค้ดบน GitHub */}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}