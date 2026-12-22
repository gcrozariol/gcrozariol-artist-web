"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";

export type DrumVideo = {
  id: number;
  videoId: string;
  url: string;
  title: string;
  artist: string;
  collaboration?: string;
  cover: string;
};

export default function DrumVideos({ videos }: { videos: DrumVideo[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<DrumVideo | null>(null);

  const open = (video: DrumVideo) => {
    setSelected(video);
    dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();

  return (
    <>
      <ul className="grid gap-x-6 gap-y-10 md:grid-cols-6">
        {videos.map((video, i) => {
          const wide = i >= 3;
          const label = `${video.title} — ${video.artist}`;
          return (
            <li key={video.id} className={wide ? "md:col-span-3" : "md:col-span-2"}>
              <button
                type="button"
                onClick={() => open(video)}
                aria-haspopup="dialog"
                aria-label={`Play ${label}`}
                className="group relative block aspect-video w-full cursor-pointer overflow-hidden bg-surface-2"
              >
                <Image
                  src={video.cover}
                  alt={`Drum cover of ${video.title} by ${video.artist}`}
                  fill
                  sizes={wide ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-black/40 text-white backdrop-blur transition-colors group-hover:border-accent group-hover:bg-accent">
                  <Play className="ml-1 size-6" fill="currentColor" />
                </span>
              </button>
              <div className="mt-3 flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="text-base uppercase tracking-[0.2em] text-fg">
                    {video.title}
                  </h3>
                  <p className="mt-1 text-sm text-fg/60">
                    {video.artist}
                    {video.collaboration && ` · ${video.collaboration}`}
                  </p>
                </div>
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-[0.65rem] uppercase tracking-[0.25em] text-fg/60 hover:text-fg"
                >
                  YouTube<span className="sr-only"> — {label}</span> ↗
                </a>
              </div>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setSelected(null)}
        onClick={(e) => e.target === dialogRef.current && close()}
        aria-label={selected ? `${selected.title} — ${selected.artist}` : "Video player"}
        className="m-auto w-[min(94vw,64rem,calc((100dvh-9rem)*16/9))] overflow-visible border border-white/10 bg-black p-0 text-white backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      >
        {selected && (
          <>
            <div className="aspect-video w-full">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${selected.videoId}?autoplay=1&rel=0`}
                title={`${selected.title} — ${selected.artist} (drum cover)`}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen"
                className="size-full border-0"
              />
            </div>
            <div className="px-5 py-4">
              <p className="uppercase tracking-[0.2em]">{selected.title}</p>
              <p className="mt-1 text-sm text-white/60">
                {selected.artist}
                {selected.collaboration && ` · ${selected.collaboration}`}
              </p>
            </div>
          </>
        )}
        <button
          type="button"
          onClick={close}
          aria-label="Close video"
          className="absolute -top-11 right-0 p-1 text-white/80 hover:text-white"
        >
          <X className="size-7" />
        </button>
      </dialog>
    </>
  );
}
