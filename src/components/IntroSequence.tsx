import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const fullText = `// ==========================================
// ITEMTR.COM INITIALIZATION SEQUENCE PROTOCOL
// KERNEL V.9.2.4 | NEURAL NETWORK ACTIVATED
// ==========================================

import { 
  CoreSystem, 
  SecurityMatrix, 
  DataLink,
  NeuralEngine 
} from '@itemtr/core-systems';

import { 
  WebArchitect, 
  MobileForge, 
  AIIntegrator 
} from '@itemtr/digital-weapons';

// Allocating memory blocks...
// [====================================] 100%
console.log("Memory allocation: SUCCESS (4096 TB available)");

const initializeMatrix = async () => {
  console.log("Establishing secure connection to ItemTR mainframe...");
  
  const firewall = new SecurityMatrix({
    encryption: 'AES-256-GCM',
    layer: 'Quantum-Deflection',
  });
  
  await firewall.buildDefenses();
  console.log("Firewall STATUS: IMPENETRABLE");

  const core = new CoreSystem({
    threads: "Unlimited",
    bandwidth: "Exabyte/s",
    mode: "Market Domination"
  });

  return core.boot();
};

const compileDigitalEmpire = async () => {
  console.log("Compiling Web Architect modules...");
  const web = new WebArchitect();
  await web.injectHyperSpeed();
  await web.optimizeSEO('MAXIMUM_VISIBILITY');

  console.log("Compiling Mobile Forge subsystems...");
  const mobile = new MobileForge();
  await mobile.compileIOS();
  await mobile.compileAndroid();
  
  console.log("Activating Neural AI Integrations...");
  const ai = new AIIntegrator({
    model: 'ItemTR-Cognitive-v5',
    learningRate: 0.001,
  });
  
  ai.trainModel(getAllMarketData());
  
  console.log("System architectures fully integrated.");
};

// > Executing core initialization...
// > Parsing 1,334,921 lines of code...
// > Bypassing generic templates...
// > Generating bespoke solutions...
// > Synchronizing sub-routines...

const launchProtocol = async () => {
  try {
    const matrix = await initializeMatrix();
    if (matrix.status === 'ONLINE') {
      await compileDigitalEmpire();
      console.log("ITEMTR.COM IS NOW LIVE.");
      console.log("Awaiting user command...");
      return true;
    }
  } catch (error) {
    console.error("FATAL ERROR: Inadequate competitors detected.");
    process.exit(1);
  }
};

launchProtocol();

// > System is ready. 
// > Connecting to client terminal...`;

export default function IntroSequence({ onComplete }: { onComplete: () => void }) {
  const [text, setText] = useState('');
  const [showButton, setShowButton] = useState(false);
  const [phase, setPhase] = useState<'awaiting' | 'typing' | 'welcome'>('awaiting');
  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const finishTyping = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (audioRef.current) audioRef.current.pause();
    setPhase('welcome');
    setTimeout(onComplete, 4000);
  };

  const startIntro = () => {
    // 1. YouTube Müzik Kontrolü
    const ytIframe = document.getElementById('yt-player') as HTMLIFrameElement;
    if (ytIframe && ytIframe.contentWindow) {
      // YouTube'a "Oynat" ve "Sesi Aç" komutu gönderiyoruz
      ytIframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: "unMute", args: [] }), "*");
      ytIframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: "playVideo", args: [] }), "*");
    }

    // 2. Klavye Sesi Aktivasyonu
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        audioRef.current?.pause();
        audioRef.current!.currentTime = 0;
      }).catch(e => console.log("Ses aktivasyon bekliyor..."));
    }

    setPhase('typing');
  };

  useEffect(() => {
    if (phase !== 'typing') return;

    let i = 0;
    const targetDurationMs = 50000; 
    const charsPerTick = 3;
    const tickMs = Math.floor((targetDurationMs / fullText.length) * charsPerTick);

    timerRef.current = setInterval(() => {
      setText(fullText.slice(0, i));

      // Karakter yazıldıkça seri klavye sesi
      if (audioRef.current && i % (charsPerTick * 2) === 0) {
        audioRef.current.currentTime = 0;
        audioRef.current.volume = 0.2;
        audioRef.current.play().catch(() => {});
      }

      if (containerRef.current) {
        containerRef.current.scrollTop = containerRef.current.scrollHeight;
      }

      i += charsPerTick; 
      if (i > fullText.length) {
        setText(fullText);
        finishTyping();
      }
    }, tickMs);

    const buttonTimer = setTimeout(() => {
      setShowButton(true);
    }, 15000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      clearTimeout(buttonTimer);
    };
  }, [phase]);

  const syntaxHighlight = (str: string) => {
    return str
      .replace(/\/\/.*/g, '<span class="text-green-600/80">$&</span>')
      .replace(/import|from|const|async|return|await|new|try|catch|if|export|default/g, '<span class="text-pink-500 font-semibold">$&</span>')
      .replace(/console\.(log|error)/g, '<span class="text-blue-400">$&</span>')
      .replace(/CoreSystem|SecurityMatrix|NeuralEngine|WebArchitect|MobileForge|AIIntegrator/g, '<span class="text-purple-400 font-bold">$&</span>')
      .replace(/".*?"|'.*?'/g, '<span class="text-yellow-300">$&</span>')
      .replace(/> .+/g, '<span class="text-emerald-400 font-bold">$&</span>');
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[99999] bg-[#0a0a0a] text-green-500 font-mono p-6 md:p-16 flex flex-col justify-center overflow-hidden items-center"
    >
      {/* YouTube Arka Plan Müziği */}
      <iframe 
        id="yt-player"
        src="https://www.youtube.com/embed/hsy8dTnmwQc?enablejsapi=1&autoplay=0&controls=0&loop=1&playlist=hsy8dTnmwQc" 
        allow="autoplay" 
        className="absolute w-px h-px opacity-0 pointer-events-none"
      />

      {/* Klavye Sesi (SFX) */}
      <audio 
        ref={audioRef} 
        src="https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3" 
        preload="auto"
      />

      {phase === 'awaiting' && (
        <button 
          onClick={startIntro}
          className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-[#0a0a0a] z-50 text-green-500 font-bold hover:bg-green-500/5 transition-colors cursor-pointer"
        >
          <span className="animate-pulse mb-4 text-xl tracking-widest uppercase">[ SİSTEMİ BAŞLAT ]</span>
          <span className="text-sm opacity-60 tracking-widest uppercase">Bağlantı ve Ses İçin Ekrana Tıklayın</span>
        </button>
      )}

      {phase === 'typing' && (
        <>
          <button 
            onClick={finishTyping}
            className="absolute top-6 right-6 text-green-500/50 hover:text-green-400 text-xs tracking-wider z-10 transition-colors uppercase"
          >
            [ ATLA ]
          </button>

          <div 
            ref={containerRef}
            className="max-w-4xl w-full mx-auto relative h-[80vh] overflow-hidden"
            style={{ WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
          >
            <pre className="text-xs sm:text-sm md:text-base whitespace-pre-wrap leading-relaxed outline-none pb-32">
              <code dangerouslySetInnerHTML={{ __html: syntaxHighlight(text) }} className="break-all sm:break-normal" />
              {text.length < fullText.length && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="inline-block w-2 sm:w-3 h-3 sm:h-4 md:h-5 bg-green-500 align-middle ml-1"
                />
              )}
            </pre>
          </div>

          <AnimatePresence>
            {showButton && (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={finishTyping}
                className="absolute bottom-12 right-12 px-8 py-4 bg-[#0a0a0a] border-2 border-green-500 text-green-500 font-bold tracking-[0.2em] uppercase transition-all duration-300 hover:bg-green-500 hover:text-black hover:shadow-[0_0_20px_rgba(34,197,94,0.6)] group"
              >
                SİZİ TANIMAK İSTİYORUM
              </motion.button>
            )}
          </AnimatePresence>
        </>
      )}

      {phase === 'welcome' && (
        <motion.div
          initial={{ scale: 0.1, opacity: 0 }}
          animate={{ scale: [0.1, 1, 1, 50], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 4, times: [0, 0.2, 0.7, 1], ease: 'easeInOut' }}
          className="text-green-500 font-bold uppercase tracking-widest text-3xl md:text-6xl text-center absolute whitespace-nowrap flex items-center justify-center inset-0 pointer-events-none"
        >
          ARAMIZA HOŞGELDİN
        </motion.div>
      )}
    </motion.div>
  );
}