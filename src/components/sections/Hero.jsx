import { useState, useRef } from "react";

const CAL = "https://calendly.com/tinonyazika/strategic-call-w-tino?month=2026-10";

const DRIVE_FILE_ID = "1PrnF4sEuQCDj_LCDRcuJeOaFsnyTzU9C";

// Direct link (works under ~25MB; auto-falls back if it fails)
const DRIVE_VIDEO_URL = `https://drive.google.com/uc?export=view&id=${DRIVE_FILE_ID}`;

// Fallback: Drive preview iframe (plays any size, but shows Drive's play button)
const DRIVE_EMBED = `https://drive.google.com/file/d/${DRIVE_FILE_ID}/preview`;

const ext = { target: "_blank", rel: "noopener noreferrer" };
const btn =
  "inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold tracking-wide transition-colors";

export default function Hero() {
  const [playing, setPlaying] = useState(false);
  const [fallback, setFallback] = useState(false); // switch to iframe if direct link fails
  const videoRef = useRef(null);

  const handlePlay = () => {
    setPlaying(true);
    setTimeout(() => {
      videoRef.current?.play().catch(() => {
        // Direct link failed → auto fallback
        setFallback(true);
      });
    }, 50);
  };

  return (
    <section className="bg-secondary px-6 pb-20 pt-8 text-secondary-foreground">
      <div className="mx-auto max-w-6xl">
        <span className="text-lg font-bold tracking-[0.3em] text-primary">
          TINO
        </span>
      </div>

      <div className="mx-auto mt-14 max-w-5xl text-center">
        <h1 className="text-4xl font-normal md:text-6xl">
          Work with me to turn your
          <br />
          social media into a consistent source of{" "}
          <em className="text-primary">attention, authority &amp; leads.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-[620px] text-lg italic text-secondary-foreground/80">
          Organic social media management for local businesses and personal
          brands that want to become the go-to in their niche.
        </p>
      </div>

      {/* Video area */}
      <div className="mx-auto mt-12 max-w-6xl overflow-hidden rounded-[12px] border border-secondary-foreground/15">
        <div className="relative aspect-video">
          {!playing ? (
            <button
              type="button"
              onClick={handlePlay}
              className="absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center bg-secondary-foreground/5"
              aria-label="Play video"
            >
              <img
                src="/TINO NYAZIKA.png"
                alt="Video thumbnail"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-primary text-3xl text-primary-foreground shadow-lg">
                ▶
              </span>
            </button>
          ) : fallback ? (
            // Fallback: Drive iframe (shows Drive play button, but always plays)
            <iframe
              src={`${DRIVE_EMBED}?autoplay=1`}
              title="Watch the Video"
              className="absolute inset-0 h-full w-full"
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          ) : (
            // Direct link: custom play button, no Drive UI (only <25MB works)
            <video
              ref={videoRef}
              src={DRIVE_VIDEO_URL}
              controls
              autoPlay
              muted
              playsInline
              className="absolute inset-0 h-full w-full"
              onError={() => setFallback(true)}
            />
          )}
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center gap-3">
        <a
          href={CAL}
          {...ext}
          className={`${btn} bg-primary text-primary-foreground hover:bg-primary/85`}
        >
          Book a call
        </a>
        <p className="text-xs tracking-wide text-secondary-foreground/60">
          Free 30-min strategy call · No commitment
        </p>
      </div>
    </section>
  );
}









// const CAL = "https://calendly.com/tinonyazika/strategic-call-w-tino?month=2026-10";


// // const DRIVE_FILE_ID = "https://drive.google.com/file/d/1PrnF4sEuQCDj_LCDRcuJeOaFsnyTzU9C/view";
// const DRIVE_FILE_ID = "1PrnF4sEuQCDj_LCDRcuJeOaFsnyTzU9C";
// const DRIVE_EMBED = `https://drive.google.com/file/d/${DRIVE_FILE_ID}/preview`;


// const LOOM = "https://www.loom.com/share/2bde08e064e444d79cfe3b0498447a8a";
// const LOOM_EMBED = "https://www.loom.com/embed/2bde08e064e444d79cfe3b0498447a8a";

// const ext = { target: "_blank", rel: "noopener noreferrer" };
// const btn =
//   "inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold tracking-wide transition-colors";

// export default function Hero() {
//   return (
//     <section className="bg-secondary px-6 pb-20 pt-8 text-secondary-foreground">
//       <div className="mx-auto max-w-6xl">
//         <span className="text-lg font-bold tracking-[0.3em] text-primary">
//           TINO
//         </span>
//       </div>

//       <div className="mx-auto mt-14 max-w-5xl text-center">
//         <h1 className="text-4xl font-normal md:text-6xl">
//           Work with me to turn your
//           <br />
//           social media into a consistent source of{" "}
//           <em className="text-primary">attention, authority &amp; leads.</em>
//         </h1>
//         <p className="mx-auto mt-6 max-w-[620px] text-lg italic text-secondary-foreground/80">
//           Organic social media management for local businesses and personal
//           brands that want to become the go-to in their niche.
//         </p>
//       </div>

//       <div className="mx-auto mt-12 max-w-6xl overflow-hidden rounded-[12px] border border-secondary-foreground/15">
//         <div className="relative aspect-video">
//           <iframe
//             src={DRIVE_EMBED}
//             // src={LOOM_EMBED}
//             title="Watch the Video"
//             className="absolute inset-0 h-full w-full cursor-pointer"
//             allowFullScreen
//             loading="lazy"
//           />
//         </div>
//       </div>

//       {/* <div className="mt-10 flex flex-wrap justify-center gap-4">
//         <a
//           href={CAL}
//           {...ext}
//           className={`${btn} bg-primary text-primary-foreground hover:bg-primary/85`}
//         >
//           Book a call
//         </a>
//         <a
//           href={LOOM}
//           {...ext}
//           className={`${btn} border border-primary text-primary hover:bg-primary/10`}
//         >
//           Watch the Loom
//         </a>
//       </div> */}

//       <div className="mt-8 flex flex-col items-center gap-4">
//         <a
//           href={CAL}
//           {...ext}
//           className={`${btn} bg-primary text-primary-foreground hover:bg-primary/85`}
//         >
//           Book a call
//         </a>
//         <p className="text-xs tracking-wide text-secondary-foreground/60">
//           Free 30-min strategy call · No commitment
//         </p>
//       </div>

//     </section>
//   );
// }