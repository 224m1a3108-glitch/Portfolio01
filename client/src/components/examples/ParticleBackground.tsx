import ParticleBackground from '../ParticleBackground';

export default function ParticleBackgroundExample() {
  return (
    <div className="h-screen bg-background relative overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10 flex items-center justify-center h-full">
        <h1 className="text-4xl font-bold text-foreground">Particle Background Demo</h1>
      </div>
    </div>
  );
}