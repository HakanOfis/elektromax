import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Volume2 } from "lucide-react";

import { cta } from "@/components/cta";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { reel } from "@/content/media";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const KEY = "elektromax.video.popup.v1";
// Zelfde sleutel als OfferDialog: wie de video al kreeg, krijgt niet ook nog de offertepopup.
const OFFER_KEY = "elektromax.offer.popup.v2";

// Videopopup bij het openen van de startpagina, één keer per sessie.
export default function VideoDialog() {
  const { ui, x } = useI18n();
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) return;
    const t = window.setTimeout(() => {
      setOpen(true);
      try {
        window.sessionStorage.setItem(KEY, "1");
        window.sessionStorage.setItem(OFFER_KEY, "1");
      } catch {
        // negeren
      }
    }, 600);
    return () => window.clearTimeout(t);
  }, []);

  // Browsers laten alleen gedempt automatisch afspelen toe.
  const attach = (video) => {
    ref.current = video;
    if (!video || video.dataset.started) return;
    video.dataset.started = "1";
    video.muted = true;
    video.play().catch(() => {});
  };

  const soundOn = () => {
    const video = ref.current;
    video.muted = false;
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[calc(100svh-1rem)] w-auto max-w-[calc(100%-1rem)] flex-col items-center gap-3 overflow-y-auto rounded-3xl bg-ink p-3 text-white sm:max-w-none md:flex-row md:gap-8 md:p-6"
      >
        <div className="relative aspect-[9/16] h-[min(62svh,40rem)] shrink-0 overflow-hidden rounded-2xl bg-black md:order-2 md:h-[min(82svh,44rem)]">
          <video
            ref={attach}
            className="h-full w-full object-contain"
            src={`${reel}.mp4`}
            poster={`${reel}-poster.webp`}
            playsInline
            controls
            onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
          />
          {muted ? (
            <button type="button" onClick={soundOn} className={cn(cta(), "absolute top-3 left-3 h-10 px-4")}>
              <Volume2 /> {x.videoSound}
            </button>
          ) : null}
        </div>

        <div className="flex w-full flex-col items-center gap-1 md:order-1 md:w-72 md:items-start md:gap-4">
          <DialogTitle className="sr-only font-heading text-3xl leading-tight font-extrabold text-white md:not-sr-only">
            {x.videoTitle}
          </DialogTitle>
          <Link to={ui.routes.contact} className={cn(cta({ size: "lg" }), "h-auto min-h-13 py-3 text-center whitespace-normal uppercase")}>
            {x.heroCta} <ArrowRight className="transition group-hover:translate-x-1" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-full px-6 py-2 text-sm font-semibold text-white/75 underline underline-offset-4 outline-none hover:text-white focus-visible:ring-3 focus-visible:ring-volt"
          >
            {x.videoSkip}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
