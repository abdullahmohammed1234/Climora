import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, 
  Waves, 
  Wind, 
  Play, 
  MapPin, 
  CheckCircle2, 
  AlertCircle,
  ArrowRight,
  ShieldAlert,
  Users
} from 'lucide-react';
import { cn } from '../lib/utils';

interface DrillStep {
  id: number;
  text: string;
  choices: {
    id: string;
    text: string;
    score: number;
    feedback: string;
    critical?: boolean;
  }[];
}

interface Scenario {
  id: string;
  title: string;
  type: 'fire' | 'flood' | 'storm';
  icon: any;
  description: string;
  steps: DrillStep[];
}

const SCENARIOS: Scenario[] = [
  {
    id: 'flood-evac',
    title: 'Flash Flood Rapid Evacuation',
    type: 'flood',
    icon: Waves,
    description: 'A sudden crest in Sector 4 is threatening your immediate location. You have 5 minutes to act.',
    steps: [
      {
        id: 1,
        text: 'The emergency alert sounds. Flash flood warning active. What is your first priority?',
        choices: [
          { id: 'a', text: 'Grab valuables and electronics', score: 20, feedback: 'Time is too short for non-essentials.' },
          { id: 'b', text: 'Secure the Go-Bag and check family members', score: 100, feedback: 'Correct. Safety first.' },
          { id: 'c', text: 'Move furniture to the second floor', score: 40, feedback: 'This wastes critical evacuation time.' }
        ]
      },
      {
        id: 2,
        text: 'You encounter 10 inches of flowing water on the main street. What do you do?',
        choices: [
          { id: 'a', text: 'Walk through it carefully using a stick', score: 10, feedback: '6 inches of water can knock you down. Dangerous.', critical: true },
          { id: 'b', text: 'Drive across it quickly', score: 0, feedback: 'Never drive into flood water. Vehicles are death traps.', critical: true },
          { id: 'c', text: 'Find an alternate route to higher ground', score: 100, feedback: 'Correct. Moving water is a lethal hazard.' }
        ]
      }
    ]
  },
  {
    id: 'wildfire-prep',
    title: 'Wildfire Encirclement Response',
    type: 'fire',
    icon: Flame,
    description: 'Smoke is visible from the north ridge. Embers are starting to fall. Readiness protocol required.',
    steps: [
      {
        id: 1,
        text: 'Ember attack imminent. How do you protect your perimeter?',
        choices: [
          { id: 'a', text: 'Leave garden hoses running on the roof', score: 50, feedback: 'Can reduce water pressure for firefighters.' },
          { id: 'b', text: 'Seal attic vents and close all windows', score: 100, feedback: 'Correct. Prevents embers from entering the structure.' },
          { id: 'c', text: 'Clear dry brush from the yard now', score: 20, feedback: 'Too late if smoke is already visible. Evacuate.' }
        ]
      }
    ]
  }
];

export default function Drills() {
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const handleChoice = (choice: any) => {
    setScore(prev => prev + choice.score);
    setFeedback(choice.feedback);
    setHistory(prev => [...prev, choice.text]);
  };

  const nextStep = () => {
    setFeedback(null);
    if (activeScenario && currentStepIndex < activeScenario.steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const reset = () => {
    setActiveScenario(null);
    setCurrentStepIndex(0);
    setScore(0);
    setFeedback(null);
    setIsFinished(false);
    setHistory([]);
  };

  const currentStep = activeScenario?.steps[currentStepIndex];

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase mb-2">Tactical_Drills</h1>
        <p className="text-white/40 text-xs font-mono tracking-widest uppercase italic">Simulating Chaos / Refining Resilience</p>
      </div>

      {!activeScenario ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SCENARIOS.map((scenario) => (
            <motion.div
              key={scenario.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#0D1929] border border-white/5 rounded-2xl p-8 cursor-pointer hover:border-[#00F0FF]/30 transition-all group overflow-hidden relative"
              onClick={() => setActiveScenario(scenario)}
            >
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <scenario.icon className="w-24 h-24 text-[#00F0FF]" />
              </div>

              <div className="bg-white/5 w-12 h-12 rounded-xl flex items-center justify-center mb-6 border border-white/10">
                <scenario.icon className="w-6 h-6 text-[#00F0FF]" />
              </div>

              <h3 className="text-xl font-black text-white uppercase italic tracking-tighter mb-2">{scenario.title}</h3>
              <p className="text-white/40 text-sm mb-8 leading-relaxed">{scenario.description}</p>
              
              <div className="flex items-center gap-2 text-[#00F0FF] text-[10px] font-black uppercase tracking-widest group-hover:gap-4 transition-all">
                Initiate Protocol
                <Play className="w-3.5 h-3.5 fill-current" />
              </div>
            </motion.div>
          ))}
        </div>
      ) : isFinished ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#0D1929] border border-[#00F0FF]/30 rounded-3xl p-12 text-center shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[#00F0FF]/5 animate-pulse"></div>
          <div className="relative z-10">
            <div className="w-20 h-20 bg-[#00F0FF]/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-[#00F0FF]/30">
              <CheckCircle2 className="w-10 h-10 text-[#00F0FF]" />
            </div>
            
            <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter mb-2">Drill_Complete</h2>
            <p className="text-white/40 uppercase font-mono text-[10px] tracking-[0.3em] mb-12">Analysis Synchronized</p>
            
            <div className="grid grid-cols-2 gap-6 mb-12">
              <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                <div className="text-4xl font-black text-[#00F0FF] italic tracking-tighter mb-1">
                  {Math.round((score / (activeScenario.steps.length * 100)) * 100)}%
                </div>
                <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Survial Readiness</div>
              </div>
              <div className="bg-white/5 rounded-2xl p-6 border border-white/5 text-center">
                <div className="flex justify-center gap-1 mb-2">
                  {[1,2,3,4,5].map(i => (
                    <div key={i} className={cn("w-1.5 h-6 rounded-full", i <= 4 ? "bg-[#00F0FF]" : "bg-white/10")} />
                  ))}
                </div>
                <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Efficiency Rating</div>
              </div>
            </div>

            <button
              onClick={reset}
              className="px-12 py-4 bg-[#00F0FF] text-[#05070A] rounded-2xl font-black uppercase text-sm tracking-widest hover:scale-105 transition-all shadow-[0_0_30px_rgba(0,240,255,0.4)]"
            >
              Master Return
            </button>
          </div>
        </motion.div>
      ) : (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
             <div className="flex items-center gap-4">
                <div className="w-2 h-8 bg-[#00F0FF] rounded-full shadow-[0_0_10px_#00F0FF]"></div>
                <div>
                   <h4 className="text-sm font-black text-white uppercase tracking-tighter">Current Step</h4>
                   <p className="text-[9px] font-mono text-white/40 uppercase">Sector: {activeScenario.title.split(' ')[0]}</p>
                </div>
             </div>
             <div className="text-[10px] font-mono text-white/40">
                NODE_{currentStepIndex + 1} / {activeScenario.steps.length}
             </div>
          </div>

          <div className="bg-[#0D1929] border border-white/10 rounded-3xl p-10 shadow-2xl relative overflow-hidden min-h-[400px] flex flex-col">
            <div className="flex-1">
               <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter leading-tight mb-12">
                  {currentStep?.text}
               </h2>

               <div className="grid grid-cols-1 gap-4">
                  {currentStep?.choices.map((choice) => (
                    <button
                      key={choice.id}
                      onClick={() => !feedback && handleChoice(choice)}
                      disabled={!!feedback}
                      className={cn(
                        "text-left p-6 rounded-2xl border transition-all relative group flex items-center justify-between",
                        feedback 
                          ? feedback === choice.feedback 
                            ? "bg-[#00F0FF]/20 border-[#00F0FF] text-white" 
                            : "bg-white/5 border-white/5 text-white/20"
                          : "bg-white/5 border-white/5 hover:border-[#00F0FF]/50 text-white/60 hover:text-white"
                      )}
                    >
                      <span className="text-sm font-bold tracking-tight pr-4">{choice.text}</span>
                      {!feedback && <ArrowRight className="w-5 h-5 text-white/20 group-hover:text-[#00F0FF] transition-colors" />}
                      {feedback === choice.feedback && <CheckCircle2 className="w-5 h-5 text-[#00F0FF]" />}
                    </button>
                  ))}
               </div>
            </div>

            <AnimatePresence>
               {feedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6"
                  >
                    <div className="flex items-center gap-4 text-left">
                       <div className="bg-[#00F0FF]/10 p-3 rounded-xl">
                          <AlertCircle className="w-5 h-5 text-[#00F0FF]" />
                       </div>
                       <p className="text-xs font-bold text-white leading-relaxed italic pr-6 max-w-lg">
                          "{feedback}"
                       </p>
                    </div>
                    <button
                      onClick={nextStep}
                      className="whitespace-nowrap px-8 py-3 bg-[#00F0FF] text-[#05070A] rounded-xl font-black uppercase text-[10px] tracking-[0.2em] hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,240,255,0.2)]"
                    >
                      Next Phase
                    </button>
                  </motion.div>
               )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}
