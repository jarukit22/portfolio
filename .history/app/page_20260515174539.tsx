export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      {/* Background Effects: สร้างดวงไฟเรืองแสงด้านหลัง (Glowing Orbs) */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/30 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Grid Pattern: เส้นกริดบางๆ สร้างฟีลเทคโนโลยี */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      {/* Hero Section: กล่อง Glassmorphism */}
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
                Junior Developer
              </span>
            </h1>
            <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
              ผมหลงใหลในการสร้างสรรค์เว็บไซต์ที่ล้ำสมัย และการนำ AI/Automation มาประยุกต์ใช้เพื่อแก้ปัญหาในโลกความเป็นจริง พัฒนาตั้งแต่ระบบหน้าบ้านไปจนถึงฐานข้อมูล
            </p>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <a
                href="#projects"
                className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] text-center"
              >
                ดูผลงานของฉัน
              </a>
              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-3.5 border border-slate-600 hover:border-slate-400 hover:bg-slate-800/50 text-slate-300 rounded-full font-semibold transition-all duration-300 text-center"
              >
                ติดต่อพูดคุย
              </a>
            </div>
          </div>

          {/* Profile Image / Graphic Area */}
          <div className="hidden md:flex w-72 h-72 lg:w-96 lg:h-96 relative justify-center items-center">
            {/* กรอบรูป Profile ลอยๆ สไตล์ Cyber */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full blur-2xl opacity-20"></div>
            <div className="relative w-full h-full bg-slate-800/80 border border-slate-600/50 rounded-full overflow-hidden flex items-center justify-center backdrop-blur-sm">
              <span className="text-slate-500 text-sm">
                [ ใส่รูป Profile ที่นี่ ]
              </span>
              {/* หรือถ้ามีรูปแล้ว สามารถใช้ <img src="/your-image.jpg" alt="Profile" className="w-full h-full object-cover" /> */}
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div 
            key={project.id} 
            className="group relative bg-slate-900/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 flex flex-col h-full"
          >
            {/* Glow effect on hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none`}></div>
            
            <div className="relative z-10 flex-1 flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-slate-800/80 flex items-center justify-center border border-slate-700 mb-6">
                {project.icon}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">
                {project.description}
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag, index) => (
                  <span key={index} className="px-3 py-1 text-xs font-medium bg-slate-800 border border-slate-700 rounded-full text-slate-300">
                    {tag}
                  </span>
                ))}
              </div>

              {/* View Project Link */}
              <a href="#" className="inline-flex items-center text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors mt-auto">
                อ่านรายละเอียดเพิ่มเติม <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  </section>
  );
}