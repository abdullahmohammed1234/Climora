import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Float, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "motion/react";
import { Clock, Play, Pause, RotateCcw } from "lucide-react";

function WeatherGlobe({ timeStep }: { timeStep: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.x += 0.002;
    }
  });

  // Calculate distortion and color based on timeStep (representing 0-48h forecast)
  const distortion = 0.4 + (timeStep / 48) * 0.4;
  const opacity = 0.3 + (timeStep / 48) * 0.2;
  const color = new THREE.Color("#00F0FF").lerp(new THREE.Color("#FF3D00"), timeStep / 48);

  return (
    <group>
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <mesh ref={meshRef}>
          <sphereGeometry args={[2.5, 64, 64]} />
          <MeshDistortMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.5 + (timeStep / 48) * 1.5}
            speed={2}
            distort={distortion}
            radius={1}
            wireframe
            transparent
            opacity={opacity}
          />
        </mesh>
        
        {/* Core pulse */}
        <Sphere args={[2.2, 32, 32]}>
          <meshBasicMaterial color={color} transparent opacity={0.1 + (timeStep / 48) * 0.1} />
        </Sphere>
      </Float>

      {/* Atmospheric particles */}
      <Particles count={500 + Math.floor((timeStep / 48) * 1000)} />
    </group>
  );
}

function Particles({ count }: { count: number }) {
  const mesh = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = THREE.MathUtils.randFloatSpread(360);
      const phi = THREE.MathUtils.randFloatSpread(360);
      const distance = 3 + Math.random() * 2;
      
      positions[i * 3] = distance * Math.sin(theta) * Math.cos(phi);
      positions[i * 3 + 1] = distance * Math.sin(theta) * Math.sin(phi);
      positions[i * 3 + 2] = distance * Math.cos(theta);
    }
    return positions;
  }, [count]);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y += 0.001;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#00F0FF" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

export default function GlobeScene() {
  const [timeStep, setTimeStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setTimeStep((prev) => (prev < 48 ? prev + 1 : 0));
      }, 200);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTimeStep(parseInt(e.target.value));
  };

  return (
    <div className="w-full h-full min-h-[500px] relative">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00F0FF" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#FF00FF" />
        <WeatherGlobe timeStep={timeStep} />
      </Canvas>

      {/* Time-Lapse UI */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-md px-6 z-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-6 rounded-3xl border-[#00F0FF]/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#00F0FF]/20 rounded-xl text-[#00F0FF]">
                <Clock className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-[#00F0FF] uppercase tracking-widest leading-none mb-1">Time_Lapse_Predict</span>
                <span className="text-xl font-black text-white italic tracking-tighter">
                  +{timeStep} HR <span className="text-[#00F0FF]/40 ml-1">FORECAST</span>
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setTimeStep(0)}
                className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-white/40 hover:text-white transition-all active:scale-95"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-3 bg-[#00F0FF] text-[#05070A] rounded-xl font-black transform transition-all active:scale-95 shadow-lg shadow-[#00F0FF]/20"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="relative pt-2">
            <input 
              type="range" 
              min="0" 
              max="48" 
              step="1"
              value={timeStep}
              onChange={handleSliderChange}
              className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00F0FF] outline-none"
            />
            <div className="flex justify-between mt-2">
              <span className="text-[8px] font-mono text-white/30 uppercase tracking-[0.2em]">Current</span>
              <span className="text-[8px] font-mono text-white/30 uppercase tracking-[0.2em]">48H_Delta</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
