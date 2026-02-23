import { useContext, useCallback } from 'react'
import IconButton from '@mui/material/IconButton';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import PauseCircleIcon from '@mui/icons-material/PauseCircle';
import { audioContext, MetronomeContext } from '../../context/MetronomeContext';

const PlayButton = () => {
  const { setIsPlaying, isPlaying } = useContext(MetronomeContext);
  const togglePlaying = useCallback(() => {
    audioContext.resume();
    setIsPlaying(!isPlaying);
  }, [isPlaying, setIsPlaying]);

  return (
    <IconButton onClick={togglePlaying} color='primary'>
        {
          isPlaying ? 
          <PauseCircleIcon /> 
          : <PlayCircleIcon />
        }
    </IconButton>
  )
}

export default PlayButton;