import { ChangeEvent, useContext, useCallback } from 'react'
import { MetronomeContext } from '../../context/MetronomeContext';

import './TimeSignatureControl.scss';

const TimeSignatureControl = () => {
  const {
    timeSigNumerator,
    setTimeSigNumerator,
    timeSigDenominator,
    setTimeSigDenominator,
  } = useContext(MetronomeContext);

  const handleSetTimeSigNumerator = useCallback((newTimeSignature: string) => {
    setTimeSigNumerator(Number(newTimeSignature));
  }, [setTimeSigNumerator]);

  const handleSetTimeSigDenominator = useCallback((newTimeSignature: string) => {
    setTimeSigDenominator(Number(newTimeSignature));
  }, [setTimeSigDenominator]);

  const handleChangeNumerator = (e: ChangeEvent) => {
    const { value } = e.target as HTMLInputElement;
    if (Number(value) < 1 || Number(value) > 16) return;
    handleSetTimeSigNumerator(value);
  }

  const handleChangeDenominator = (e: ChangeEvent) => {
    const { value } = e.target as HTMLInputElement;
    if (
      (Number(value) < 2 || Number(value) > 16)
      && Number(value) % 2 !== 0
    ) return;
    handleSetTimeSigDenominator(value);
  }

  return (
    <>
      <div className="time-signature"> 
        <input 
          className="time-signature__numerator"
          type="number"
          value={timeSigNumerator}
          onChange={handleChangeNumerator}
          step="1"
          min="1"
          max="16"
        />
        <span>/</span>
        <input
          className="time-signature__denominator"
          type="number"
          value={timeSigDenominator}
          onChange={handleChangeDenominator}
          step="2"
          min="2"
          max="16"
        />
      </div>
    </>
  )
}

export default TimeSignatureControl;