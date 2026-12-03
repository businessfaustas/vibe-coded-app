import { useAudioPlayer } from 'expo-audio';
import { useEffect } from 'react';
import { MUSIC_TRACKS } from '../data/music';
import { dayIndex } from '../data/coach';
import { useAppStore } from '../store/useAppStore';

function Track({ source, playing }: { source: number; playing: boolean }) {
  const player = useAudioPlayer(source);
  useEffect(() => {
    player.loop = true;
    player.volume = 0.35;
  }, [player]);
  useEffect(() => {
    if (playing) player.play();
    else player.pause();
  }, [playing, player]);
  return null;
}

/** Background music for a session. Renders nothing until tracks are registered in data/music.ts. */
export function MusicPlayer({ playing }: { playing: boolean }) {
  const on = useAppStore((s) => s.musicOn);
  if (!on || MUSIC_TRACKS.length === 0) return null;
  return <Track source={MUSIC_TRACKS[dayIndex() % MUSIC_TRACKS.length]} playing={playing} />;
}
