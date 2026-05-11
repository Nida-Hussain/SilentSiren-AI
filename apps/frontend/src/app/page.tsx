import { AudioMonitor } from '@/components/AudioMonitor';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-slate-950 text-white">
      <div className="z-10 max-w-5xl w-full flex flex-col items-center gap-12">
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
            SILENTSIREN AI
          </h1>
          <p className="text-slate-400 text-lg max-w-md mx-auto">
            Intelligent Emergency Response System. 
            Passive protection, active safety.
          </p>
        </div>

        <AudioMonitor />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mt-12">
          {[
            { title: 'Passive Listening', desc: 'Real-time audio monitoring with local buffering.' },
            { title: 'AI Reasoning', desc: 'Gemini-powered multimodal threat assessment.' },
            { title: 'Emergency Dispatch', desc: 'Automated alerts to trusted contacts.' },
          ].map((feature, i) => (
            <div key={i} className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800/50">
              <h3 className="font-bold text-slate-200 mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
