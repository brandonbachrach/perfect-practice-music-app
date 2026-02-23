import React, {
  createContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import clickStrong from "../assets/audio/clickStrong.wav";
import clickWeak from "../assets/audio/clickWeak.wav";
import { workerUrlBlob } from "../utils/MetronomeWorker";
import IosHelper from '../components/IosHelper';

const setIsPlayingDefault: (isPlaying: boolean) => void = () => {};
const setIsBpmDefault: (bpm: number) => void = () => {};

interface IMetronomeContext {
  bpm: number,
  setBpm: (bpm: number) => void,
  currentBeatIdx: number,
  isPlaying: boolean,
  setIsPlaying: (isPlaying: boolean) => void,
  timeSigNumerator: number,
  setTimeSigNumerator: (timeSigNumerator: number) => void,
  timeSigDenominator: number,
  setTimeSigDenominator: (timeSigDenominator: number) => void,
}

export const MetronomeContext = createContext<IMetronomeContext>({
  bpm: 120,
  setBpm: setIsBpmDefault,
  currentBeatIdx: 4,
  isPlaying: false,
  setIsPlaying: setIsPlayingDefault,
  timeSigNumerator: 4,
  setTimeSigNumerator: () => {},
  timeSigDenominator: 4,
  setTimeSigDenominator: () => {},
});

export const audioContext = new AudioContext();
const lowerGainTarget = audioContext.createGain();
lowerGainTarget.gain.value = 0.5;
lowerGainTarget.connect(audioContext.destination);

function createAudioBuffer(src: string) {
  let audioBuffer: AudioBuffer | null = null;
  fetch(src)
    .then((response) => response.arrayBuffer())
    .then((arrayBuffer) => audioContext.decodeAudioData(arrayBuffer))
    .then((buffer) => (audioBuffer = buffer));
  return {
    play(delay: number) {
      const bufferSource = audioContext.createBufferSource();
      bufferSource.buffer = audioBuffer;
      const target = audioContext.destination;
      bufferSource.connect(target);
      bufferSource.start(audioContext.currentTime + delay / 1000);
    },
  };
}

const sound1 = createAudioBuffer(clickStrong);
const sound2 = createAudioBuffer(clickWeak);

const soundWorker = new Worker(workerUrlBlob);

type MetronomeContextProviderProps = {
  children: React.ReactNode;
};

function clamp(min: number, max: number, value: number) {
  return Math.min(Math.max(value, min), max);
}

const commitToPlayDelay = 120;

export function MetronomeContextProvider({
  children,
}: MetronomeContextProviderProps) {
  const [bpm, setBpm] = useState(120);
  const [lastBeatTimestamp, setLastBeatTimestamp] =
    useState<number | null>(null);
  const [currentBeatIdx, setCurrentBeatIdx] =
    useState(0);
  const isPlaying = lastBeatTimestamp !== null;

  // placeholder
  const [timeSigNumerator, setTimeSigNumerator] = useState(4);
  const [timeSigDenominator, setTimeSigDenominator] = useState(4);

  const playSound = useCallback(
    (beatIndex: number, playedAt: number) => {
      const delay = Math.max(playedAt + commitToPlayDelay - Date.now(), 0);
      if (beatIndex === 0) 
        sound1.play(delay);
      else 
        sound2.play(delay);
      
      setCurrentBeatIdx(beatIndex);
      setLastBeatTimestamp(playedAt);
    },
    [],
  );

  useEffect(() => {
    const soundCallback = (m: MessageEvent<[number, number]>) => 
      playSound(...m.data);
    soundWorker.addEventListener("message", soundCallback);
    return () =>
      soundWorker.removeEventListener("message", soundCallback);
  }, [playSound]);

  useEffect(() => {
    if (isPlaying) {
      const msPerBeat = (60000 / bpm) * timeSigNumerator/timeSigDenominator;
      const nextSoundAt = msPerBeat + lastBeatTimestamp;
      const timeUntilSound = Math.max(nextSoundAt - Date.now(), 0);

      let nextBeatIndex = currentBeatIdx;
      if (nextBeatIndex >= timeSigNumerator - 1) {
        nextBeatIndex = 0;
      } else {
        nextBeatIndex += 1;
      }
      soundWorker.postMessage({
        time: timeUntilSound,
        params: [nextBeatIndex, Date.now() + timeUntilSound],
      });
      return () => {
        return soundWorker.postMessage({});
      };
    }
  }, [bpm, isPlaying, lastBeatTimestamp, timeSigNumerator, currentBeatIdx, timeSigDenominator]);

  const handleToggleIsPlaying = useCallback((isPlaying: boolean) => {
    if (isPlaying) {
      setCurrentBeatIdx(4);
      setLastBeatTimestamp(0);
    } else {
      setCurrentBeatIdx(0);
      setLastBeatTimestamp(null);
    }
  }, []);

  const handleSetBpm = useCallback((bpm: number) => {
    setBpm(clamp(1, 300, bpm));
  }, []);

  return (
    <MetronomeContext.Provider
      value={{
        bpm,
        setBpm: handleSetBpm,
        currentBeatIdx,
        isPlaying,
        setIsPlaying: handleToggleIsPlaying,
        timeSigNumerator,
        setTimeSigNumerator,
        timeSigDenominator,
        setTimeSigDenominator,
      }}
    >
      <IosHelper />
      {children}
    </MetronomeContext.Provider>
  );
}