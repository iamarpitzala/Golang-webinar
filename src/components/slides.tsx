import React from 'react';
import { motion } from 'motion/react';
import {
  Server, Container, Zap, Code, ShieldCheck, HardDrive, Thermometer,
  Layers, ChevronRight, CheckCircle2, TrendingUp, Anchor, Coffee, Activity, ArrowRight, BarChart3, Database, Globe, Hexagon, Boxes, Cloud
} from 'lucide-react';

const colors = {
  blue: 'text-cyan-400',
  blueBg: 'bg-cyan-500/10',
  blueBorder: 'border-cyan-400/30',
  teal: 'text-teal-400',
  tealBg: 'bg-teal-500/10',
  tealBorder: 'border-teal-400/30',
};

const SlideContainer = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.4 }}
    className={`w-full h-full flex flex-col p-12 bg-slate-900 overflow-hidden relative ${className}`}
  >
    {children}
  </motion.div>
);

const SlideHeader = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-10">
    <h1 className="text-4xl font-serif font-bold tracking-tight text-slate-100">{title}</h1>
    {subtitle && <p className="text-lg mt-2 text-slate-400 font-medium">{subtitle}</p>}
    <div className="w-16 h-1 mt-6 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full" />
  </div>
);

const ZenithiveLogo = () => (
  <div className="absolute top-8 right-8 flex items-center space-x-2 opacity-80">
    <Hexagon className="w-6 h-6 text-teal-400 fill-teal-400/20" />
    <span className="font-bold tracking-widest text-sm text-slate-300 uppercase">Zenithive</span>
  </div>
);

const Footer = ({ slideNumber, total }: { slideNumber: number, total: number }) => (
  <div className="absolute bottom-6 right-8 text-sm font-mono text-slate-500">
    {slideNumber} / {total}
  </div>
);

export const slidesData = [
  {
    id: 1,
    notes: "Welcome the audience. Set the stage that this isn't a 'Java-hate' talk, but a 'future-readiness' talk. Introduce Zenithive as the home of high-performance engineering.",
    component: () => (
      <SlideContainer className="justify-center items-center text-center relative bg-slate-950">
        <ZenithiveLogo />
        <div className="flex items-center justify-center space-x-12 mb-10">
          <div className="p-6 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 shadow-[0_0_40px_rgba(34,211,238,0.1)]">
            <Layers className="w-24 h-24 text-cyan-400" />
          </div>
          <div className="text-slate-600 text-3xl font-light italic">vs</div>
          <div className="p-6 rounded-2xl bg-orange-500/5 border border-orange-500/10">
            <Coffee className="w-20 h-20 text-orange-500/80" />
          </div>
        </div>
        <h1 className="text-6xl font-serif font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-teal-200 mb-6 drop-shadow-sm">
          Golang is the New Java
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed mb-12">
          Why the Modern Backend is Shifting Toward Engineering Velocity and Cloud-Native Efficiency.
        </p>
        <div className="inline-flex flex-col items-center p-4 rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm">
          <p className="text-slate-200 font-semibold tracking-wide">Basit</p>
          <p className="text-slate-500 text-sm mt-1">Backend Engineering Lead & Systems Architect @ Zenithive</p>
        </div>
      </SlideContainer>
    )
  },
  {
    id: 2,
    notes: "Discuss industry trends. Why did we move away from massive servers to containers?",
    component: () => (
      <SlideContainer>
        <ZenithiveLogo />
        <SlideHeader title="The Context - Why Are We Here?" subtitle="The evolution of deployment and scale (2010–2025)" />
        <div className="flex-1 flex flex-col justify-center pb-12">
          <div className="grid grid-cols-2 gap-12">
            <div className="space-y-8">
              {[
                { icon: Server, title: "The Shift from Monoliths", desc: "Moving to independent microservices." },
                { icon: Activity, title: "Infrastructure Costs", desc: "Heavy RAM/CPU usage directly impacts margins." },
                { icon: TrendingUp, title: "Engineering Velocity", desc: "Iterating and deploying faster than the competition." },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className={`p-3 rounded-lg ${colors.tealBg} ${item.icon === Activity ? colors.blueBg : ''}`}>
                    <item.icon className={`w-6 h-6 ${item.icon === Activity ? colors.blue : colors.teal}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-slate-200">{item.title}</h3>
                    <p className="text-slate-400 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center p-8 bg-slate-800/30 rounded-2xl border border-slate-700/50 relative">
              <div className="absolute top-4 left-6 text-6xl text-slate-700 font-serif">"</div>
              <p className="text-2xl font-light leading-relaxed text-slate-300 relative z-10 italic px-8 text-center pt-4">
                Companies now optimize not only for scale but also for <span className="text-cyan-400 font-medium not-italic">engineering velocity</span>.
              </p>
              <div className="absolute bottom-0 right-6 text-6xl text-slate-700 font-serif rotate-180">"</div>
            </div>
          </div>
        </div>
      </SlideContainer>
    )
  },
  {
    id: 3,
    notes: "Give credit to Java. It built the modern web. But explain that the 'Virtual Machine' overhead is becoming a bottleneck in the world of Docker and Kubernetes.",
    component: () => (
      <SlideContainer>
        <ZenithiveLogo />
        <SlideHeader title="The King of the Past" subtitle="Why Java Dominated the Enterprise" />
        <div className="flex-1 flex flex-col items-center pt-8">
          <div className="grid grid-cols-3 gap-8 w-full max-w-5xl mb-16">
            {[
              { icon: ShieldCheck, title: "The JVM Power", text: "Write Once,\nRun Anywhere." },
              { icon: Boxes, title: "The Ecosystem", text: "Huge libraries, deep\ncommunity support." },
              { icon: Anchor, title: "Reliability", text: "Type safety and mature\ngarbage collection." },
            ].map((item, i) => (
              <div key={i} className="bg-slate-800/40 border border-slate-700 p-8 rounded-2xl flex flex-col items-center text-center hover:bg-slate-800/60 transition-colors">
                <item.icon className="w-12 h-12 text-orange-400 mb-6 opacity-90" />
                <h3 className="text-xl font-semibold text-slate-200 mb-3">{item.title}</h3>
                <p className="text-slate-400 whitespace-pre-line leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="w-full flex justify-center items-center space-x-6">
            <div className="h-[1px] bg-slate-700 flex-1 max-w-[200px]" />
            <p className="text-teal-300/80 font-mono tracking-widest uppercase text-sm">But modern priorities have changed...</p>
            <div className="h-[1px] bg-slate-700 flex-1 max-w-[200px]" />
          </div>
        </div>
      </SlideContainer>
    )
  },
  {
    id: 4,
    notes: "Focus on how Go reduces the cognitive load for developers. It’s easier to read, which means fewer bugs and faster shipping.",
    component: () => (
      <SlideContainer>
        <ZenithiveLogo />
        <SlideHeader title="The Rising Challenger" subtitle="Why Golang is leading the modern stack" />
        <div className="flex-1 grid grid-cols-2 gap-x-16 gap-y-12 items-center content-center max-w-5xl mx-auto pb-12">
          {[
            { icon: Code, title: "Simplicity", text: "No more 50-level deep inheritance. Clear, readable, and explicit code.", color: colors.blue, bg: colors.blueBg },
            { icon: Zap, title: "Performance", text: "Compiles directly to machine code. No Virtual Machine overhead.", color: colors.teal, bg: colors.tealBg },
            { icon: Layers, title: "Concurrency", text: "Built-in 'Goroutines' provide lightweight, highly-scalable concurrent execution.", color: colors.teal, bg: colors.tealBg },
            { icon: Cloud, title: "Cloud-Native", text: "Built for the era of Kubernetes, Docker, and distributed systems.", color: colors.blue, bg: colors.blueBg },
          ].map((item, i) => (
            <div key={i} className="flex gap-6 items-start group">
              <div className={`p-4 rounded-xl ${item.bg} border-l-2 border-transparent group-hover:border-current ${item.color} transition-all`}>
                <item.icon className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-medium text-slate-100 mb-2">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed text-lg">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </SlideContainer>
    )
  },
  {
    id: 5,
    notes: "Use this slide as the bridge to the practical demo. This summarizes the 'Theory' part of the webinar.",
    component: () => (
      <SlideContainer>
        <ZenithiveLogo />
        <SlideHeader title="Side-by-Side Comparison" subtitle="The architectural tradeoffs" />
        <div className="flex-1 flex justify-center items-center pb-12">
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/50 backdrop-blur-md shadow-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-800/80 text-slate-300">
                  <th className="py-5 px-8 font-medium uppercase tracking-wider text-sm border-b border-slate-700">Area</th>
                  <th className="py-5 px-8 font-medium uppercase tracking-wider text-sm border-b border-slate-700 text-orange-400/90">Java</th>
                  <th className="py-5 px-8 font-medium uppercase tracking-wider text-sm border-b border-slate-700 text-cyan-400">Golang</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {[
                  { area: "Boilerplate", java: "High (Heavy patterns)", go: "Low (Minimalistic)" },
                  { area: "Compile Speed", java: "Moderate", go: "Very Fast" },
                  { area: "Memory Usage", java: "Higher (JVM Overhead)", go: "Lower (Static Binary)" },
                  { area: "Concurrency", java: "Complex (OS Threads)", go: "Simple (Goroutines)" },
                  { area: "Deployment", java: "Heavy (JAR/WAR, JVM needed)", go: "Lightweight (Single Static Binary)" },
                  { area: "Cloud Native", java: "Moderate", go: "Excellent" },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-slate-800/30 transition-colors">
                    <td className="py-4 px-8 font-medium text-slate-300">{row.area}</td>
                    <td className="py-4 px-8 text-slate-400">{row.java}</td>
                    <td className="py-4 px-8 text-cyan-100/90">{row.go}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SlideContainer>
    )
  },
  {
    id: 6,
    notes: "Show that Go is 'explicit.' There is no 'magic' or hidden reflection. What you see is exactly what the CPU executes.",
    component: () => (
      <SlideContainer>
        <ZenithiveLogo />
        <SlideHeader title="Practical Demo: The Syntax" subtitle="Comparing 'Hello World' microservices" />
        <div className="flex-1 grid grid-cols-2 gap-8 pb-8">
          {/* Java Code */}
          <div className="bg-[#1e1e1e] rounded-xl border border-slate-700 overflow-hidden flex flex-col shadow-lg">
            <div className="bg-[#2d2d2d] py-3 px-6 border-b border-slate-700 flex items-center justify-between">
              <span className="text-orange-400 font-medium text-sm tracking-wide">HelloWorldApplication.java</span>
              <Coffee className="w-4 h-4 text-orange-400/50" />
            </div>
            <div className="p-6 overflow-auto font-mono text-sm leading-relaxed">
              <pre className="text-slate-300 font-mono">
                <span className="text-blue-400">import</span> org.springframework.boot.SpringApplication;<br />
                <span className="text-blue-400">import</span> org.springframework.boot.autoconfigure.SpringBootApplication;<br />
                <span className="text-blue-400">import</span> org.springframework.web.bind.annotation.GetMapping;<br />
                <span className="text-blue-400">import</span> org.springframework.web.bind.annotation.RestController;<br />
                <br />
                <span className="text-yellow-400">@SpringBootApplication</span><br />
                <span className="text-yellow-400">@RestController</span><br />
                <span className="text-blue-400">public class</span> <span className="text-teal-300">HelloWorldApplication</span> {'{'}<br />
                <br />
                {'    '}<span className="text-blue-400">public static void</span> <span className="text-yellow-200">main</span>(String[] args) {'{'}<br />
                {'        '}SpringApplication.<span className="text-yellow-200">run</span>(HelloWorldApplication.class, args);<br />
                {'    '}{'}'}<br />
                <br />
                {'    '}<span className="text-yellow-400">@GetMapping</span>(<span className="text-orange-300">"/"</span>)<br />
                {'    '}<span className="text-blue-400">public</span> String <span className="text-yellow-200">hello</span>() {'{'}<br />
                {'        '}<span className="text-blue-400">return</span> <span className="text-orange-300">"Hello World"</span>;<br />
                {'    '}{'}'}<br />
                {'}'}
              </pre>
            </div>
          </div>
          
          {/* Go Code */}
          <div className="bg-[#1e1e1e] rounded-xl border border-slate-700 overflow-hidden flex flex-col shadow-lg">
            <div className="bg-[#2d2d2d] py-3 px-6 border-b border-slate-700 flex items-center justify-between">
              <span className="text-cyan-400 font-medium text-sm tracking-wide">main.go</span>
              <Code className="w-4 h-4 text-cyan-400/50" />
            </div>
            <div className="p-6 overflow-auto font-mono text-sm leading-relaxed">
              <pre className="text-slate-300 font-mono">
                <span className="text-blue-400">package</span> main<br />
                <br />
                <span className="text-blue-400">import</span> (<br />
                {'    '}<span className="text-orange-300">"fmt"</span><br />
                {'    '}<span className="text-orange-300">"net/http"</span><br />
                )<br />
                <br />
                <span className="text-blue-400">func</span> <span className="text-yellow-200">main</span>() {'{'}<br />
                {'    '}http.<span className="text-yellow-200">HandleFunc</span>(<span className="text-orange-300">"/"</span>, <span className="text-blue-400">func</span>(w http.<span className="text-teal-300">ResponseWriter</span>, r *http.<span className="text-teal-300">Request</span>) {'{'}<br />
                {'        '}fmt.<span className="text-yellow-200">Fprintf</span>(w, <span className="text-orange-300">"Hello World"</span>)<br />
                {'    '}{'})'}<br />
                <br />
                {'    '}http.<span className="text-yellow-200">ListenAndServe</span>(<span className="text-orange-300">":8080"</span>, <span className="text-purple-400">nil</span>)<br />
                {'}'}
              </pre>
            </div>
          </div>
        </div>
      </SlideContainer>
    )
  },
  {
    id: 7,
    notes: "(Perform the live run here). 'Watch how Go handles 50,000 requests without breaking a sweat, while our Java service starts to struggle with RAM allocation.'",
    component: () => (
      <SlideContainer>
        <ZenithiveLogo />
        <SlideHeader title="Practical Demo: Concurrency" subtitle="Memory usage at 50,000 concurrent tasks" />
        <div className="flex-1 flex flex-col items-center justify-center pb-12 w-full max-w-5xl mx-auto">
          <div className="w-full bg-slate-800/30 p-8 rounded-2xl border border-slate-700/50 relative">
            
            {/* Chart Area Simulation */}
            <div className="h-64 w-full relative border-l-2 border-b-2 border-slate-600 mb-6 flex items-end">
               {/* Y-Axis Labels */}
               <div className="absolute -left-16 bottom-0 top-0 flex flex-col justify-between text-xs text-slate-500 pb-2">
                 <span>2GB</span>
                 <span>1.5GB</span>
                 <span>1GB</span>
                 <span>500MB</span>
                 <span>0MB</span>
               </div>
               
               {/* X-Axis Labels */}
               <div className="absolute -bottom-8 left-0 right-0 flex justify-between text-xs text-slate-500">
                 <span>0 Tasks</span>
                 <span>25k Tasks</span>
                 <span>50k Tasks</span>
               </div>

               {/* Grid lines */}
               <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                 {[1,2,3,4].map(i => <div key={i} className="w-full border-t border-slate-700/30" />)}
               </div>

               {/* Java Graph Line */}
               <svg className="absolute inset-0 w-full h-full overflow-visible preserve-3d" preserveAspectRatio="none">
                 <motion.path 
                   initial={{ pathLength: 0 }}
                   animate={{ pathLength: 1 }}
                   transition={{ duration: 2, ease: "easeOut" }}
                   d="M 0 250 C 100 240, 200 150, 400 50 L 800 20" 
                   fill="none" 
                   stroke="#f97316" 
                   strokeWidth="4"
                   className="drop-shadow-[0_0_8px_rgba(249,115,22,0.6)]"
                 />
                 {/* Go Graph Line */}
                 <motion.path 
                   initial={{ pathLength: 0 }}
                   animate={{ pathLength: 1 }}
                   transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
                   d="M 0 250 L 800 240" 
                   fill="none" 
                   stroke="#22d3ee" 
                   strokeWidth="4"
                   className="drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]"
                 />
               </svg>
            </div>
            
            <div className="flex justify-center space-x-12 mt-10">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 rounded-full bg-orange-500 shadow-[0_0_10px_#f97316]" />
                <span className="text-slate-300 font-medium">Java (OS Threads): Memory spikes heavily</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
                <span className="text-slate-300 font-medium">Golang (Goroutines): Flat memory (~2KB each)</span>
              </div>
            </div>
          </div>
        </div>
      </SlideContainer>
    )
  },
  {
    id: 8,
    notes: "This is the 'Money Slide.' Explain how smaller images lead to direct cost savings in AWS/Azure/GCP.",
    component: () => (
      <SlideContainer>
        <ZenithiveLogo />
        <SlideHeader title="Practical Demo: Pipeline & Delivery" subtitle="The Docker container payload test" />
        <div className="flex-1 grid grid-cols-2 gap-16 pb-12 max-w-5xl mx-auto w-full items-center">
          
          <div className="flex flex-col items-center">
             <div className="w-48 h-64 bg-slate-800 rounded-lg border-2 border-orange-500/50 flex flex-col relative overflow-hidden shadow-[0_10px_40px_-10px_rgba(249,115,22,0.3)]">
                <div className="bg-orange-500/20 py-3 text-center border-b border-orange-500/30">
                  <span className="font-semibold text-orange-400 tracking-wider">JAVA APP</span>
                </div>
                <div className="flex-1 flex flex-col items-center justify-center">
                  <Database className="w-16 h-16 text-orange-400/50 mb-4" />
                  <span className="text-4xl font-bold text-slate-200">450<span className="text-xl text-slate-400">MB</span></span>
                  <span className="text-xs text-slate-500 mt-2 uppercase tracking-widest">Base Image + JRE + App</span>
                </div>
             </div>
          </div>

          <div className="flex flex-col items-center">
             <div className="w-48 h-24 bg-slate-800 rounded-lg border-2 border-cyan-400/50 flex flex-col relative overflow-hidden shadow-[0_10px_40px_-10px_rgba(34,211,238,0.3)] mt-40">
                <div className="bg-cyan-400/20 py-2 text-center border-b border-cyan-400/30">
                  <span className="font-semibold text-cyan-400 tracking-wider text-sm">GO APP</span>
                </div>
                <div className="flex-1 flex items-center justify-center space-x-3">
                  <Container className="w-8 h-8 text-cyan-400/60" />
                  <span className="text-3xl font-bold text-slate-200">15<span className="text-lg text-slate-400">MB</span></span>
                </div>
             </div>
          </div>

          <div className="col-span-2 bg-teal-900/20 border border-teal-500/20 p-6 rounded-xl relative overflow-hidden">
             <div className="absolute top-0 left-0 w-2 h-full bg-teal-500" />
             <h4 className="text-xl font-medium text-teal-300 mb-4 flex items-center"><Zap className="w-5 h-5 mr-2" /> Real-World Impact</h4>
             <ul className="space-y-3">
               <li className="flex items-center text-slate-300"><CheckCircle2 className="w-4 h-4 mr-3 text-teal-400" /> Reduced CI/CD deployment times (Push/Pull speed).</li>
               <li className="flex items-center text-slate-300"><CheckCircle2 className="w-4 h-4 mr-3 text-teal-400" /> Much lower cloud storage and egress bandwidth costs.</li>
               <li className="flex items-center text-slate-300"><CheckCircle2 className="w-4 h-4 mr-3 text-teal-400" /> Millisecond cold-start times in serverless environments (e.g., Cloud Run, Lambda).</li>
             </ul>
          </div>

        </div>
      </SlideContainer>
    )
  },
  {
    id: 9,
    notes: "Reinforce that Go is no longer 'experimental.' It is the backbone of the modern internet.",
    component: () => (
      <SlideContainer>
        <ZenithiveLogo />
        <SlideHeader title="Real Industry Adoption" subtitle="Go became the language powering infrastructure itself." />
        <div className="flex flex-col items-center justify-center w-full max-w-5xl mx-auto flex-1 mt-4">
          <div className="grid grid-cols-3 gap-6 w-full mb-12">
            {[
              { name: "Docker", desc: "Core engine written in Go" },
              { name: "Kubernetes", desc: "The brain of cloud orchestration" },
              { name: "Uber", desc: "1000s of high-throughput services" },
              { name: "Twitch", desc: "Handling massive concurrent chat streams" },
              { name: "Netflix", desc: "Tooling & infrastructure optimization" },
              { name: "Terraform", desc: "The standard for IaC" }
            ].map((company, i) => (
              <div key={i} className="bg-slate-800/30 p-6 rounded-xl border border-slate-700/50 flex flex-col items-center justify-center text-center hover:border-cyan-500/40 transition-colors group">
                <span className="text-2xl font-bold tracking-tight text-slate-200 group-hover:text-cyan-400 transition-colors">{company.name}</span>
                <span className="text-sm text-slate-500 mt-2">{company.desc}</span>
              </div>
            ))}
          </div>
          
          <div className="w-full bg-slate-800/40 p-6 rounded-xl border-l-4 border-cyan-500">
            <div className="flex gap-4">
              <Globe className="w-8 h-8 text-cyan-400 pt-1 shrink-0" />
              <div>
                <h4 className="text-lg font-medium text-slate-200">The Modern Infrastructure Standard</h4>
                <p className="text-slate-400 mt-1">If your company depends on cloud-native deployments, it relies on tools written entirely in Go. Adopting Go means speaking the native language of the cloud.</p>
              </div>
            </div>
          </div>
        </div>
      </SlideContainer>
    )
  },
  {
    id: 10,
    notes: "This builds your credibility as an architect. 'Good engineering is choosing the right tool, not blindly following trends.'",
    component: () => (
      <SlideContainer>
        <ZenithiveLogo />
        <SlideHeader title="The Pragmatic View" subtitle="When NOT to use Go" />
        <div className="flex-1 flex flex-col items-center justify-center pb-16">
          <div className="mb-12">
             <div className="bg-slate-800 p-6 rounded-full inline-block border-2 border-slate-600 shadow-xl">
               <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-300">
                  <path d="M12 2v20 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
               </svg>
             </div>
          </div>
          
          <div className="grid grid-cols-3 gap-8 w-full max-w-5xl">
            {[
              { title: "Legacy Systems", desc: "Don't rewrite what isn't broken. If a Java monolith drives revenue stably, leave it alone." },
              { title: "Niche Libraries", desc: "Java & Python still lead in specialized ecosystems like Deep Learning or complex legacy XML SOAP parsing." },
              { title: "Team Dynamics", desc: "If your engineering org is 100% Java-senior and learning velocity is a risk for a critical deadline." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col p-8 bg-slate-800/20 border border-slate-700/50 rounded-2xl">
                <span className="text-xl font-medium text-orange-400 mb-4">{item.title}</span>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <p className="text-xl italic text-slate-300">"Good engineering is choosing the right tool, not blindly following trends."</p>
          </div>
        </div>
      </SlideContainer>
    )
  },
  {
    id: 11,
    notes: "Introduce Zenithive’s capability. We don’t just talk about Go; we build the systems that run companies.",
    component: () => (
      <SlideContainer>
        <ZenithiveLogo />
        <SlideHeader title="The Zenithive Advantage" subtitle="Backend Excellence & Cloud-Native Engineering" />
        <div className="flex-1 grid grid-cols-2 gap-12 items-center max-w-5xl mx-auto pb-12 w-full">
          
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-700 relative group h-80 bg-slate-800">
            {/* Simulated abstract office / team graphic */}
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-900/40 to-cyan-900/40"></div>
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-400 via-slate-900 to-slate-900"></div>
            <div className="w-full h-full flex items-center justify-center relative z-10 opacity-60">
              <Code className="w-32 h-32 text-cyan-200" />
            </div>
            <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-slate-900 to-transparent">
               <span className="text-slate-200 font-medium tracking-wider">ZENITHIVE ENGINEERING LABS</span>
            </div>
          </div>

          <div className="flex flex-col space-y-8">
            <h3 className="text-3xl font-semibold text-slate-100 mb-2">We build scalable architecture.</h3>
            {[
              { icon: Database, text: "Modernizing Legacy Java monolithic systems into scalable microservices." },
              { icon: Zap, text: "Architecting high-concurrency Go backends that cut infrastructure costs." },
              { icon: Container, text: "End-to-end Cloud-native optimization with Kubernetes and Docker." }
            ].map((item, i) => (
              <div key={i} className="flex items-start">
                <div className="mt-1 mr-4 bg-teal-500/20 p-2 rounded-lg text-teal-400">
                  <item.icon className="w-5 h-5" />
                </div>
                <p className="text-lg text-slate-300 leading-relaxed pt-1">{item.text}</p>
              </div>
            ))}
          </div>

        </div>
      </SlideContainer>
    )
  },
  {
    id: 12,
    notes: "Thank the audience for their 60 minutes. End with: 'Let's build the future of the backend together.'",
    component: () => (
      <SlideContainer className="justify-center">
        <ZenithiveLogo />
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full mb-10" />
          <h1 className="text-5xl font-serif font-bold tracking-tight text-white mb-6">Let's build the future of the backend.</h1>
          <p className="text-xl text-slate-400 mb-16 font-light max-w-2xl">
            Thank you for attending. Build your next scalable system with Zenithive.
          </p>

          <div className="flex gap-12 bg-slate-800/40 p-10 rounded-3xl border border-slate-700/50 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/10 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-teal-500/10 blur-3xl rounded-full pointer-events-none" />
            
            <div className="bg-white p-4 rounded-xl flex flex-col items-center justify-center w-48 h-48 shadow-lg shrink-0 z-10">
              {/* QR Code Placeholder using simple CSS blocks */}
              <div className="w-full h-full bg-slate-100 flex p-2 pt-2 pb-2 pl-2 pr-2 relative overflow-hidden flex-wrap gap-1">
                 {/* This just looks like a QR code structure */}
                 <div className="w-10 h-10 border-4 border-slate-900 absolute top-2 left-2 flex items-center justify-center"><div className="w-4 h-4 bg-slate-900"></div></div>
                 <div className="w-10 h-10 border-4 border-slate-900 absolute top-2 right-2 flex items-center justify-center"><div className="w-4 h-4 bg-slate-900"></div></div>
                 <div className="w-10 h-10 border-4 border-slate-900 absolute bottom-2 left-2 flex items-center justify-center"><div className="w-4 h-4 bg-slate-900"></div></div>
                 <div className="absolute inset-0 m-14 grid grid-cols-4 grid-rows-4 gap-1 opacity-80">
                   {[...Array(16)].map((_, i) => <div key={i} className={`bg-slate-800 ${i%3===0 ? 'opacity-0' : ''}`} />)}
                 </div>
              </div>
            </div>

            <div className="flex flex-col justify-center text-left space-y-4 z-10">
               <div>
                 <h4 className="text-2xl font-semibold text-slate-200">Basit</h4>
                 <p className="text-cyan-400 font-medium">Backend Lead & Specialist</p>
               </div>
               <div className="h-px w-full bg-slate-700 my-2" />
               <ul className="space-y-2 text-slate-300">
                 <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-2 text-teal-400" /> Follow Zenithive for insights</li>
                 <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-2 text-teal-400" /> Hire specialized Golang developers</li>
                 <li className="flex items-center text-teal-300 font-medium mt-4 pt-2">zenithive.com/connect</li>
               </ul>
            </div>
          </div>
        </div>
      </SlideContainer>
    )
  }
];
