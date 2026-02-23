import { useContext } from 'react';

import BeatIndicatorCell from './BeatIndicatorCell';
import { MetronomeContext } from '../../context/MetronomeContext';

import './BeatIndicator.scss';

const BeatIndicator = () => {
  const { timeSigNumerator, currentBeatIdx } = useContext(MetronomeContext);
  const cells = Array(Number(timeSigNumerator)).fill(0).map((_, i) => (
    <BeatIndicatorCell
      key={i}
      currentBeatIdx={currentBeatIdx}
      cellIndex={i}
    />
  ));

  return (
    <div id="beat_indicator_container">
      {cells}
    </div>
  )
}

export default BeatIndicator