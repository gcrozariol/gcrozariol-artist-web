"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { SpotifyIcon } from "./icons";

export type Release = {
  id: string;
  title: string;
  artist: string;
  type?: string;
  artwork: string;
  url: string;
  embedUrl: string;
  roles: string[];
  description?: string;
};

export default function ReleaseGrid({ releases }: { releases: Release[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Release | null>(null);

  const open = (release: Release) => {
    setSelected(release);
    dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
        {releases.map((release) => (
          <li key={release.id}>
            <button
              type="button"
              onClick={() => open(release)}
              aria-haspopup="dialog"
              className="group block w-full cursor-pointer text-left"
            >
              <span className="relative block aspect-square overflow-hidden bg-surface-2">
                <Image
                  src={release.artwork}
                  alt={`Cover art for ${release.title} by ${release.artist}`}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0 group-focus-visible:grayscale-0"
                />
                <span className="absolute inset-x-0 bottom-0 translate-y-full bg-black/80 px-3 py-2 text-[0.65rem] uppercase tracking-[0.25em] text-white transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                  Listen
                </span>
              </span>
              <span className="mt-3 block text-sm uppercase tracking-[0.15em] text-fg">
                {release.title}
              </span>
              <span className="mt-0.5 block text-sm text-fg/60">
                {release.artist}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setSelected(null)}
        onClick={(e) => e.target === dialogRef.current && close()}
        aria-labelledby="release-title"
        className="m-auto max-h-[92vh] w-[min(92vw,56rem)] overflow-y-auto border border-fg/10 bg-surface p-0 text-fg backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        {selected && (
          <div className="grid gap-6 p-5 sm:p-8 md:grid-cols-[16rem_1fr]">
            <div className="relative aspect-square w-full max-w-64 justify-self-center bg-surface-2 md:max-w-none">
              <Image
                src={selected.artwork}
                alt={`Cover art for ${selected.title} by ${selected.artist}`}
                fill
                sizes="256px"
                className="object-cover"
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <p className="text-[0.65rem] uppercase tracking-[0.3em] text-accent">
                {selected.type ?? "Release"}
              </p>
              <h3
                id="release-title"
                className="mt-2 text-2xl uppercase tracking-[0.12em]"
              >
                {selected.title}
              </h3>
              <p className="mt-1 text-fg/60">{selected.artist}</p>
              <dl className="mt-5 text-sm">
                <dt className="text-[0.65rem] uppercase tracking-[0.3em] text-fg/50">
                  Role
                </dt>
                <dd className="mt-1 text-fg/85">{selected.roles.join(", ")}</dd>
              </dl>
              {selected.description && (
                <p className="mt-4 text-sm leading-relaxed text-fg/70">
                  {selected.description}
                </p>
              )}
              <a
                href={selected.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 pt-5 text-[0.7rem] uppercase tracking-[0.25em] text-fg/60 hover:text-fg"
              >
                <SpotifyIcon className="size-4" /> Open in Spotify ↗
              </a>
            </div>
            <iframe
              src={selected.embedUrl}
              title={`${selected.title} by ${selected.artist} on Spotify`}
              loading="lazy"
              allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              className="h-[152px] w-full rounded-xl border-0 md:col-span-2"
            />
          </div>
        )}
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 p-1 text-fg/70 hover:text-fg"
        >
          <X className="size-6" />
        </button>
      </dialog>
    </>
  );
}
