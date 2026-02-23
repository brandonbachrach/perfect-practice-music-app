import BeatIndicator from './components/BeatIndicator/BeatIndicator';
import PlayButton from './components/PlayButton/PlayButton';
import ModeRandomizer from './components/ModeRandomizer/ModeRandomizer';
import TimeSignatureControl from './components/TimeSignatureControl/TimeSignatureControl';
import TempoControl from './components/TempoControl/TempoControl';

import './App.scss';
import { MetronomeContextProvider } from './context/MetronomeContext';

const App = () => {
  return (
    <div className="App">
      <MetronomeContextProvider>
        <PlayButton />
        <ModeRandomizer />
        <TimeSignatureControl />
        <TempoControl />
        <BeatIndicator />
      </MetronomeContextProvider>
    </div>
  )
}

export default App;
