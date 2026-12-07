import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import type { TemplateKey, ThemeSettings } from '@/types/wedding';
import { isDarkTheme } from '@/utils/themes';
import { useLanguage } from '@/context/LanguageContext';

interface MusicPlayerProps {
  audioUrl: string;
  trackTitle?: string;
  volume?: number;
  loop?: boolean;
  shouldAutoStartAfterGesture: boolean;
  slug: string;
  templateKey: TemplateKey;
  theme: ThemeSettings;
}

export function MusicPlayer({
  audioUrl,
  trackTitle,
  volume = 0.6,
  loop = true,
  shouldAutoStartAfterGesture,
  slug,
  templateKey,
  theme,
}: MusicPlayerProps) {
  const { t } = useLanguage();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const dark = isDarkTheme(theme, templateKey);
  const sessionPrefKey = `wedding_music_pref_${slug}`;
  const displayTitle = trackTitle || t.invitation.defaultMusicTitle;

  useEffect(() => {
    setLoadFailed(false);
    const audio = new Audio();
    audio.src = audioUrl;
    audio.loop = loop;
    audio.volume = Math.min(1, Math.max(0, volume));
    audio.preload = 'metadata';

    const handleEnded = () => {
      if (!loop) setIsPlaying(false);
    };
    const handleError = () => {
      setLoadFailed(true);
      setIsPlaying(false);
    };

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audioRef.current = null;
    };
  }, [audioUrl, loop, volume]);

  useEffect(() => {
    if (!shouldAutoStartAfterGesture || !audioRef.current || loadFailed) return;

    const savedPref = sessionStorage.getItem(sessionPrefKey);
    if (savedPref === 'paused') {
      return;
    }

    audioRef.current
      .play()
      .then(() => {
        setIsPlaying(true);
        sessionStorage.setItem(sessionPrefKey, 'playing');
      })
      .catch(() => {
        setIsPlaying(false);
      });
  }, [shouldAutoStartAfterGesture, loadFailed, sessionPrefKey]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || loadFailed) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      sessionStorage.setItem(sessionPrefKey, 'paused');
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
        sessionStorage.setItem(sessionPrefKey, 'playing');
      } catch {
        setLoadFailed(true);
      }
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  if (!audioUrl || loadFailed) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.4 }}
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full border px-3 py-2 shadow-xl backdrop-blur-md"
      style={{
        backgroundColor: dark ? 'rgba(29, 20, 25, 0.9)' : 'rgba(255, 255, 255, 0.92)',
        borderColor: `${theme.primaryColor}55`,
        color: theme.textColor,
      }}
    >
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? t.invitation.paused : t.invitation.nowPlaying}
        className="flex h-8 w-8 items-center justify-center rounded-full transition-transform hover:scale-105 cursor-pointer"
        style={{
          backgroundColor: theme.primaryColor,
          color: dark ? '#120d10' : '#ffffff',
        }}
      >
        {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
      </button>

      <div className="hidden sm:flex flex-col pr-1 max-w-[140px]">
        <span className="truncate text-[11px] font-semibold leading-tight">{displayTitle}</span>
        <span className="text-[10px] opacity-65 leading-tight">
          {isPlaying ? t.invitation.nowPlaying : t.invitation.paused}
        </span>
      </div>

      <div className="flex items-end gap-0.5 h-4 px-1" aria-hidden="true">
        {[0, 1, 2].map((bar) => (
          <motion.span
            key={bar}
            animate={
              isPlaying && !isMuted
                ? { height: ['25%', '95%', '40%', '85%', '25%'] }
                : { height: '25%' }
            }
            transition={{
              duration: 0.9 + bar * 0.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-0.5 rounded-full"
            style={{ backgroundColor: theme.primaryColor }}
          />
        ))}
        {!isPlaying && <Music className="h-3.5 w-3.5 opacity-60 ml-0.5 sm:hidden" />}
      </div>

      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
        className="flex h-7 w-7 items-center justify-center rounded-full opacity-75 hover:opacity-100 transition-opacity cursor-pointer"
      >
        {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>
    </motion.div>
  );
}
