import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Disc } from 'lucide-react';
import { AUDIO_TRACK } from '../data/archiveData';

export const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.volume = 0.5;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <>
      <audio ref={audioRef} src={AUDIO_TRACK.url} loop preload="none" />

      <div className="fixed bottom-5 right-5 z-40 pointer-events-auto">
        <div className="flex items-center gap-2.5 p-2 pl-3 rounded-full bg-[#053765]/95 backdrop-blur-md border border-[#B58A3C]/65 shadow-xl text-[#EDE8E2]">
          <div
            className={`w-8 h-8 rounded-full bg-[#B58A3C] flex items-center justify-center ${
              isPlaying ? 'animate-spin' : ''
            }`}
            style={{ animationDuration: '8s' }}
          >
            <Disc className="w-4 h-4 text-[#053765]" />
          </div>

          <div className="hidden sm:flex items-center gap-2.5 pr-1">
            <div className="flex flex-col">
              <span className="font-mileast text-xs font-bold text-[#EDE8E2] leading-tight">
                {AUDIO_TRACK.title}
              </span>
              <span className="font-cormorant-sc text-[9px] tracking-[0.18em] uppercase text-[#B58A3C] font-bold">
                {AUDIO_TRACK.subtitle}
              </span>
            </div>
            {isPlaying && !isMuted && (
              <div className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
                {[0, 0.18, 0.36, 0.12].map((d, i) => (
                  <span
                    key={i}
                    className="eq-bar w-[2.5px] h-full rounded-full bg-[#B58A3C]"
                    style={{ animationDelay: `${d}s` }}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1 pl-1 border-l border-[#EDE8E2]/15">
            <button
              type="button"
              onClick={togglePlay}
              className="p-1.5 rounded-full text-[#EDE8E2] hover:text-[#B58A3C] transition-colors cursor-pointer"
              title={isPlaying ? 'Jeda Audio' : 'Putar Audio Arsip'}
              aria-label={isPlaying ? 'Jeda audio' : 'Putar audio'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              className="p-1.5 rounded-full text-[#EDE8E2]/75 hover:text-[#B58A3C] transition-colors cursor-pointer"
              title={isMuted ? 'Bunyikan' : 'Bisukan'}
              aria-label={isMuted ? 'Bunyikan audio' : 'Bisukan audio'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
export default AudioPlayer;
