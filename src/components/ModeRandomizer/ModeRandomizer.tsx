import { useState, useEffect, useContext } from 'react';
import { MetronomeContext } from '../../context/MetronomeContext';

import './ModeRandomizer.scss';

const modes = [
    'Ionian',
    'Dorian',
    'Phrygian',
    'Lydian',
    'Mixolydian',
    'Aeolian',
    'Locrian',
];

const ModeRandomizer = () => {
    const { bpm, timeSigNumerator, isPlaying } = useContext(MetronomeContext);
    const singleMeasure = (60000 / bpm) * timeSigNumerator;
    const [currentMode, setCurrentMode] = useState(modes[0]);
    const [randomizerActive, setRandomizerActive] = useState(false);
    const [measuresPerChange, setMeasuresPerChange] = useState(1);
    const changeInterval = Math.floor(measuresPerChange * (singleMeasure || 2000));

    const handleUpdateMeasuresPerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = parseInt(e.target.value, 10);
        if (!isNaN(newValue) && newValue > 0) {
            setMeasuresPerChange(newValue);
        }
    };

    const handleChangeMode = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setCurrentMode(e.target.value);
    };

    useEffect(() => {
        if (isPlaying && randomizerActive) {
            setInterval(() => {
                const newMode = modes[Math.floor(Math.random() * modes.length)];
                setCurrentMode(newMode);
            }, changeInterval);
        }
        if (!isPlaying || !randomizerActive) {
            clearInterval(changeInterval);
        }
        return () => clearInterval(changeInterval);
      }, [changeInterval, isPlaying, randomizerActive, singleMeasure]);

    const options = modes.map((mode) => (
        <option key={mode} value={mode}>
            {mode}
        </option>
    ));
    return (
        <div id="mode_randomizer">
            <h1 style={{fontSize: '60px', textAlign: 'center', color: '#fff',}}>
                <select value={currentMode} onChange={handleChangeMode}>
                    {options}
                </select>
                <span> mode</span>
            </h1>
            <input type="checkbox" checked={randomizerActive} onChange={() => setRandomizerActive(!randomizerActive)} />
            <span style={{color: '#fff', marginLeft: '10px'}}>Randomize mode every
                <input type="number" value={measuresPerChange} onChange={handleUpdateMeasuresPerChange} style={{width: '60px', margin: '0 10px'}} />
            measure(s)</span>
        </div>
    );
}

export default ModeRandomizer;