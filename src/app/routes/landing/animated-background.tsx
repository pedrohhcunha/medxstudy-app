export const AnimatedBackground = () => {
  return (
    <>
      {/* Animated Background Layer */}
      <div className='fixed inset-0 -z-50 overflow-hidden'>
        {/* Base gradient */}
        <div className='absolute inset-0 bg-linear-to-br from-background via-card to-background' />

        {/* Floating orbs with blur */}
        <div className='absolute top-0 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[120px] animate-float-slow' />
        <div className='absolute top-1/3 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-[100px] animate-float-medium' />
        <div className='absolute bottom-1/4 left-1/3 w-72 h-72 bg-primary-lighter/20 rounded-full blur-[90px] animate-float-fast' />

        {/* Gradient orbs */}
        <div className='absolute top-1/2 right-1/3 w-64 h-64 bg-linear-to-br from-primary/20 to-transparent rounded-full blur-3xl animate-pulse-slow' />
        <div className='absolute bottom-1/3 right-1/4 w-56 h-56 bg-linear-to-tl from-secondary/15 to-transparent rounded-full blur-2xl animate-pulse-slower' />

        {/* Radial gradient vignette */}
        <div className='absolute inset-0 bg-gradient-radial from-transparent via-transparent to-background/80' />
      </div>

      {/* Custom CSS animations */}
      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -30px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes float-medium {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-40px, 40px) scale(1.2); }
        }
        @keyframes float-fast {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -40px) scale(1.15); }
          50% { transform: translate(-30px, -20px) scale(0.85); }
          75% { transform: translate(40px, 30px) scale(1.1); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.1); }
        }
        @keyframes pulse-slower {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.15); }
        }
        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(80px, 80px); }
        }
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg) translateX(100px) rotate(0deg); }
          to { transform: rotate(360deg) translateX(100px) rotate(-360deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotate(0deg) translateX(-80px) rotate(0deg); }
          to { transform: rotate(-360deg) translateX(-80px) rotate(360deg); }
        }
        @keyframes spin-slow-delayed {
          from { transform: rotate(0deg) translateX(100px) rotate(0deg); }
          to { transform: rotate(360deg) translateX(100px) rotate(-360deg); }
        }
        .animate-float-slow { animation: float-slow 20s ease-in-out infinite; }
        .animate-float-medium { animation: float-medium 15s ease-in-out infinite; }
        .animate-float-fast { animation: float-fast 12s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 8s ease-in-out infinite; }
        .animate-pulse-slower { animation: pulse-slower 10s ease-in-out infinite; }
        .animate-gradient-x { animation: gradient-x 3s ease infinite; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-spin-reverse { animation: spin-reverse 15s linear infinite; }
        .animate-spin-slow-delayed { animation: spin-slow-delayed 25s linear infinite; animation-delay: 1s; }
        .text-shadow-glow { text-shadow: 0 0 40px rgba(27, 100, 211, 0.3); }
      `}</style>
    </>
  );
};
