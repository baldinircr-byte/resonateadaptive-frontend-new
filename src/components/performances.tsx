"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import { useState } from "react";

import styles from "./performances.module.css";

const recordings = [
  {
    id: "2BTTI5wrk24",
    cover: "/images/pages/riccardo-bite-switch.webp",
    label: "Featured performance",
    title: "Riccardo at the piano",
  },
  {
    id: "0_toaPEhtDY",
    cover: "/images/pages/riccardo-winspear-eso.webp",
    label: "In concert with",
    title: "Edmonton Symphony",
  },
];

function Player({ initialIndex }: { initialIndex: number }) {
  const [index, setIndex] = useState(initialIndex);
  const video = recordings[index];
  const nextIndex = (index + 1) % recordings.length;

  return (
    <Dialog.Content className={styles.player}>
      <header className={styles.playerHeader}>
        <div>
          <Dialog.Description className={styles.label}>Riccardo Baldini · Piano</Dialog.Description>
          <Dialog.Title aria-live="polite">{video.title}</Dialog.Title>
        </div>
        <Dialog.Close aria-label="Close video" className={styles.close}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path d="M5 5l14 14M5 19 19 5" />
          </svg>
        </Dialog.Close>
      </header>
      <iframe
        key={video.id}
        title={`${video.title} — Riccardo Baldini on YouTube`}
        src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1&rel=0`}
        allow="autoplay; encrypted-media; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
      <footer className={styles.controls}>
        <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener">
          Watch on YouTube <span aria-hidden="true">↗</span>
        </a>
        <button type="button" onClick={() => setIndex(nextIndex)}>
          Switch to {recordings[nextIndex].title} <span aria-hidden="true">→</span>
        </button>
      </footer>
    </Dialog.Content>
  );
}

export function Performances() {
  return (
    <section id="performances" className={`section sectionDark ${styles.performances}`} aria-labelledby="performances-title">
      <div className={`shell ${styles.inner}`}>
        <div className={styles.intro}>
          <div>
            <p className={`eyebrow ${styles.kicker}`}>
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <path d="M2 10v4M6 6v12M10 2v20M14 7v10M18 5v14M22 10v4" />
              </svg>
              In performance
            </p>
            <h2 id="performances-title">Hear what’s possible.</h2>
          </div>
          <p className={styles.listening}>
            Listen for the notes that linger after Riccardo Baldini lifts his hands from the keys.
            He controls the damper pedal with Resonate’s bite switch.
          </p>
        </div>
        <div className={styles.recordings}>
          {recordings.map((video, index) => (
            <Dialog.Root key={video.id}>
              <Dialog.Trigger className={styles.recording} aria-label={`Play ${video.title}`}>
                <Image
                  src={video.cover}
                  alt=""
                  fill
                  sizes={index === 0 ? "(max-width: 720px) 100vw, (max-width: 1168px) 65vw, 721px" : "(max-width: 720px) 100vw, 375px"}
                />
                <span className={styles.caption}>
                  <span className={styles.play}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6.8 4.85c0-1.03 1.12-1.66 2-1.15l12 7.15a1.33 1.33 0 0 1 0 2.3l-12 7.15c-.88.51-2-.12-2-1.15Z" />
                    </svg>
                  </span>
                  <span className={styles.details}>
                    <span className={styles.label}>{video.label}</span>
                    <span className={styles.name}>{video.title}</span>
                  </span>
                </span>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className={styles.overlay} />
                <Player initialIndex={index} />
              </Dialog.Portal>
            </Dialog.Root>
          ))}
        </div>
      </div>
    </section>
  );
}
