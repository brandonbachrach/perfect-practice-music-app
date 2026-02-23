type Props = {
  currentBeatIdx: number;
  cellIndex: number;
}

const BeatIndicatorCell = (props: Props) => {
  const isActive = props.currentBeatIdx === props.cellIndex;
  return (
    <li className={`beat-indicator-cell ${isActive ? 'active' : ''}`}></li>
  )
}

export default BeatIndicatorCell