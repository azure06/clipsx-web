"use client";

import { ArrowUpRight, Play, X } from "lucide-react";
import { Dialog } from "radix-ui";
import type { Locale } from "@/i18n/config";

const videoId = "eJ0MY5enVeQ";

export function HomeVideo({ locale }: { locale: Locale }) {
  const ja = locale === "ja";
  const title = ja ? "ClipsX のデモ" : "ClipsX demo";

  return (
    <Dialog.Root>
      <Dialog.Trigger className="cx-watch">
        <Play size={15} fill="currentColor" aria-hidden />
        {ja ? "デモを見る" : "Watch demo"}
        <span>{ja ? "30秒" : "30s"}</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="cx-video-shade" />
        <Dialog.Content className="cx-video" aria-describedby={undefined}>
          <div className="cx-video-bar">
            <Dialog.Title className="sr-only">{title}</Dialog.Title>
            <Dialog.Close aria-label={ja ? "閉じる" : "Close demo"}>
              <X size={20} aria-hidden />
            </Dialog.Close>
            <a href={`https://youtu.be/${videoId}`} target="_blank" rel="noopener noreferrer">
              {ja ? "YouTube で見る" : "Watch on YouTube"}
              <ArrowUpRight size={15} aria-hidden />
            </a>
          </div>
          <iframe
            title={title}
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
