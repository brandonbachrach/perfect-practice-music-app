import { ChangeEvent, useContext, useState } from 'react'

import { MetronomeContext } from '../../context/MetronomeContext';

import './TempoControl.scss';

const TempoControl = () => {
  const { bpm, setBpm } = useContext(MetronomeContext);
  const [tempBpm, setTempBpm] = useState(bpm);

  const minBpm = 1;
  const maxBpm = 300;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setBpm(Number(value));
    setTempBpm(Number(value));
  }

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    if (!value.match(/^\d*$/)) return;
    setTempBpm(Number(value));
  }

  const handleOnBlur = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    if (Number(value) < minBpm || Number(value) > maxBpm) {
      setTempBpm(bpm);
      return;
    }
    handleChange(e);
  }

  return (
    <>
      <div className="tempo-control"> 
        <input type="range" value={bpm} onChange={handleChange} min={minBpm} max={maxBpm} className="tempo-control__input__bpm--slider" />
        <input type="text" value={tempBpm} onChange={handleInputChange} onBlur={handleOnBlur} className="tempo-control__input__bpm--number" />
        BPM
      </div>
    </>
  )
}

export default TempoControl;