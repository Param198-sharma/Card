"use client";

import React, { useEffect, useRef, useState } from "react";
import { Music, Pause, Play, SkipForward, Volume2, VolumeX } from "lucide-react";
import { weddingConfig } from "@/config/wedding";

const TRACK_STORAGE_KEY = "wedding_music_track_index";

export function MusicPlayer({ autoStart = false }: { autoStart?: boolean }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasRotatedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);

  const tracks = weddingConfig.music.tracks;
  const enabled = weddingConfig.music.enabled && tracks.length > 0;
  const currentTrack = tracks[trackIndex] ?? tracks[0];

  useEffect(() => {
    if (tracks.length === 0 || hasRotatedRef.current) return;
    hasRotatedRef.current = true;
    try {
      const saved = window.localStorage.getItem(TRACK_STORAGE_KEY);
      if (saved === null) {
        window.localStorage.setItem(TRACK_STORAGE_KEY, "0");
        setTrackIndex(0);
      } else {
        const nextIdx = (Number(saved) + 1) % tracks.length;
        window.localStorage.setItem(TRACK_STORAGE_KEY, String(nextIdx));
        setTrackIndex(nextIdx);
      }
    } catch {
      setTrackIndex(0);
    }
  }, [tracks.length]);

  useEffect(() => {
    if (!autoStart || !enabled || !audioRef.current) return;
    const audio = audioRef.current;
    const targetStart = currentTrack?.startTime ?? 0;
    if (audio.currentTime < targetStart) {
      audio.currentTime = targetStart;
    }
    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, [autoStart, enabled, currentTrack]);

  const seekToPopularLine = () => {
    const audio = audioRef.current;
    if (!audio || !currentTrack?.startTime) return;
    if (audio.currentTime < currentTrack.startTime) {
      audio.currentTime = currentTrack.startTime;
    }
  };

  const togglePlay = async () => {
    if (!enabled || !audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        seekToPopularLine();
        await audioRef.current.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    if (!enabled || !audioRef.current) return;
    audioRef.current.muted = !muted;
    setMuted(!muted);
  };

  const nextTrack = () => {
    if (!enabled || tracks.length <= 1) return;
    const nextIdx = (trackIndex + 1) % tracks.length;
    setTrackIndex(nextIdx);
    try {
      window.localStorage.setItem(TRACK_STORAGE_KEY, String(nextIdx));
    } catch {
      // ignore storage errors
    }
    if (playing && audioRef.current) {
      setTimeout(() => {
        const audio = audioRef.current;
        if (!audio) return;
        const targetStart = tracks[nextIdx]?.startTime ?? 0;
        audio.currentTime = targetStart;
        audio.play().catch(() => setPlaying(false));
      }, 60);
    }
  };

  return (
    <div className="fixed bottom-5 left-5 z-40">
      {enabled && currentTrack && (
        <audio
          ref={audioRef}
          src={currentTrack.src}
          loop
          preload="metadata"
          onLoadedMetadata={seekToPopularLine}
        />
      )}

      <div
        className="flex items-center gap-2 bg-[#FFFDF8]/95 backdrop-blur-sm border border-[#D9C6A5] px-3.5 py-2 shadow-md"
        title={currentTrack?.title}
      >
        <Music className="w-3.5 h-3.5 text-[#71816A]" />
        <span className="text-[11px] tracking-[0.12em] uppercase text-[#344333] max-w-[140px] truncate">
          {enabled ? currentTrack?.title : "Music Off"}
        </span>

        <button
          type="button"
          onClick={togglePlay}
          disabled={!enabled}
          aria-label={playing ? "Pause music" : "Play music"}
          className="p-1 text-[#344333] hover:text-[#71816A] disabled:opacity-40 cursor-pointer"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>

        {enabled && tracks.length > 1 && (
          <button
            type="button"
            onClick={nextTrack}
            aria-label="Next song"
            className="p-1 text-[#344333] hover:text-[#71816A] cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        )}

        {enabled && (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute music" : "Mute music"}
            className="p-1 text-[#344333] hover:text-[#71816A] cursor-pointer"
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>
    </div>
  );
}
