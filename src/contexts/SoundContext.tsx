import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface AmbientEngine {
  context: AudioContext;
  master: GainNode;
}

interface SoundContextValue {
  soundOn: boolean;
  toggleSound: () => void;
  supported: boolean;
}

const SoundContext = createContext<SoundContextValue | null>(null);

function createAmbientEngine(): AmbientEngine {
  const AudioContextConstructor = window.AudioContext;
  const context = new AudioContextConstructor();

  const master = context.createGain();
  master.gain.value = 0;
  master.connect(context.destination);

  const filter = context.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 420;
  filter.Q.value = 0.6;
  filter.connect(master);

  const notes = [
    { frequency: 55, type: "sine" as OscillatorType, gain: 0.1, detune: -5 },
    { frequency: 82.41, type: "sine" as OscillatorType, gain: 0.05, detune: 7 },
    { frequency: 110, type: "triangle" as OscillatorType, gain: 0.025, detune: 2 },
    { frequency: 164.81, type: "sine" as OscillatorType, gain: 0.012, detune: -4 },
  ];

  notes.forEach(({ frequency, type, gain, detune }) => {
    const oscillator = context.createOscillator();
    const voice = context.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;
    oscillator.detune.value = detune;
    voice.gain.value = gain;

    oscillator.connect(voice);
    voice.connect(filter);
    oscillator.start();
  });

  const lfo = context.createOscillator();
  const lfoGain = context.createGain();
  lfo.frequency.value = 0.055;
  lfoGain.gain.value = 130;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start();

  const noiseBuffer = context.createBuffer(1, context.sampleRate * 3, context.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let index = 0; index < data.length; index += 1) {
    data[index] = (Math.random() * 2 - 1) * 0.35;
  }

  const noise = context.createBufferSource();
  const noiseFilter = context.createBiquadFilter();
  const noiseGain = context.createGain();
  noise.buffer = noiseBuffer;
  noise.loop = true;
  noiseFilter.type = "bandpass";
  noiseFilter.frequency.value = 700;
  noiseFilter.Q.value = 0.4;
  noiseGain.gain.value = 0.025;
  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(master);
  noise.start();

  return { context, master };
}

export function SoundProvider({ children }: { children: ReactNode }) {
  const engineRef = useRef<AmbientEngine | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "AudioContext" in window);
    return () => {
      const engine = engineRef.current;
      if (engine) {
        void engine.context.close();
        engineRef.current = null;
      }
    };
  }, []);

  const toggleSound = useCallback(() => {
    if (!supported) return;

    if (!engineRef.current) {
      engineRef.current = createAmbientEngine();
    }

    const engine = engineRef.current;
    if (!engine) return;

    if (soundOn) {
      engine.master.gain.cancelScheduledValues(engine.context.currentTime);
      engine.master.gain.setTargetAtTime(0, engine.context.currentTime, 0.3);
      setSoundOn(false);
      return;
    }

    void engine.context.resume();
    engine.master.gain.cancelScheduledValues(engine.context.currentTime);
    engine.master.gain.setTargetAtTime(0.09, engine.context.currentTime, 0.7);
    setSoundOn(true);
  }, [soundOn, supported]);

  const value = useMemo(
    () => ({ soundOn, toggleSound, supported }),
    [soundOn, supported, toggleSound],
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) throw new Error("useSound must be used inside SoundProvider");
  return context;
}
