import { useEffect, useRef, useState } from 'react';
import FallingHearts from './components/FallingHearts';
import Countdown from './components/Countdown';
import RSVPSection from './components/RSVPSection';
import WishesSection from './components/WishesSection';

const VIDEO_ID = 'R9EvBfY3g1I';
const MAPS_URL = 'https://maps.app.goo.gl/ZY1TYpfiXYuz5HSv7?g_st=afm';
const VENUE = 'قاعة Solitaire White - المعادي';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLIFrameElement>(null);
  const invitationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (opened) {
      // scroll to invitation after opening
      setTimeout(() => {
        invitationRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  }, [opened]);

  const toggleMute = () => {
    const iframe = audioRef.current;
    if (!iframe) return;
    const newMuted = !muted;
    setMuted(newMuted);
    iframe.contentWindow?.postMessage(
      `{"event":"command","func":"${newMuted ? 'mute' : 'unMute'}","args":""}`,
      '*'
    );
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden" dir="rtl">
      {/* Falling hearts everywhere */}
      <FallingHearts count={opened ? 35 : 25} />

      {!opened ? (
        <CoverScreen onOpen={() => setOpened(true)} />
      ) : (
        <>
          {/* hidden audio iframe */}
          <iframe
            ref={audioRef}
            title="music"
            src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&loop=1&playlist=${VIDEO_ID}&controls=0&enablejsapi=1`}
            allow="autoplay; encrypted-media"
            style={{
              position: 'fixed',
              width: 1,
              height: 1,
              opacity: 0,
              pointerEvents: 'none',
              border: 0,
              bottom: 0,
              left: 0,
            }}
          />

          {/* Mute button */}
          <button
            onClick={toggleMute}
            className="fixed bottom-5 left-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#1f3a5f]/80 text-[#e3cfa3] shadow-lg backdrop-blur transition hover:bg-[#1f3a5f] hover:scale-110"
            aria-label="toggle sound"
          >
            {muted ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 12A4.5 4.5 0 0014 8.04v2.16l2.45 2.45c.03-.21.05-.43.05-.65zM19 12c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.96 8.96 0 0021 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 003.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 8.04v7.91A4.5 4.5 0 0016.5 12zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
            )}
          </button>

          <div ref={invitationRef}>
            <Invitation />
          </div>
        </>
      )}
    </div>
  );
}

function CoverScreen({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="bg-sea relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* stars */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 50 }).map((_, i) => {
          const top = Math.random() * 100;
          const left = Math.random() * 100;
          const size = 1 + Math.random() * 3;
          const delay = Math.random() * 3;
          return (
            <span
              key={i}
              className="twinkle absolute rounded-full bg-white"
              style={{
                top: `${top}%`,
                left: `${left}%`,
                width: `${size}px`,
                height: `${size}px`,
                animationDelay: `${delay}s`,
              }}
            />
          );
        })}
      </div>

      {/* Sparkle icon */}
      <div className="relative z-10 mb-6 text-[#e3cfa3]">
        <svg width="44" height="44" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" />
        </svg>
      </div>

      <h1 className="font-arabic relative z-10 text-3xl text-white sm:text-4xl">
        اضغط لفتح الدعوة
      </h1>
      <p className="relative z-10 mt-2 tracking-[0.4em] text-sm text-[#e3cfa3]">
        TAP TO OPEN
      </p>

      <button
        onClick={onOpen}
        className="pulse-ring relative z-10 mt-10 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#e3cfa3]/60 bg-white/5 text-[#e3cfa3] backdrop-blur transition hover:bg-white/15 hover:scale-105"
        aria-label="فتح الدعوة"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <polyline points="19 12 12 19 5 12" />
        </svg>
      </button>

      <div className="absolute bottom-10 left-0 right-0 z-10">
        <p className="font-script text-3xl text-[#e3cfa3]">
          Mohamed &amp; Hasnaa
        </p>
      </div>
    </div>
  );
}

function Invitation() {
  return (
    <main className="relative">
      {/* Section 1: Bismillah + names over real sea background */}
      <section
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20 text-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(110,135,160,0.25) 0%, rgba(58,107,143,0.15) 45%, rgba(31,58,95,0.35) 100%), url('/images/sea.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="pointer-events-none absolute inset-0">
          {Array.from({ length: 30 }).map((_, i) => {
            const top = Math.random() * 100;
            const left = Math.random() * 100;
            const size = 1 + Math.random() * 2.5;
            return (
              <span
                key={i}
                className="twinkle absolute rounded-full bg-white/80"
                style={{
                  top: `${top}%`,
                  left: `${left}%`,
                  width: `${size}px`,
                  height: `${size}px`,
                  animationDelay: `${Math.random() * 3}s`,
                }}
              />
            );
          })}
        </div>

        <div className="float-up relative z-10">
          <p className="font-arabic text-xl sm:text-2xl text-[#f0e3c4]">
            بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ
          </p>

          <div className="my-8 flex items-center justify-center">
            <span className="h-px w-16 bg-[#c9a96a]/60" />
            <svg className="mx-3" width="22" height="22" viewBox="0 0 24 24" fill="#c9a96a">
              <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" />
            </svg>
            <span className="h-px w-16 bg-[#c9a96a]/60" />
          </div>

          <h2 className="font-display text-5xl sm:text-6xl text-white drop-shadow-lg">
            محمد <span className="text-[#e3cfa3]">&</span> حسناء
          </h2>
          <p className="font-script mt-3 text-4xl sm:text-5xl shimmer-text">
            Mohamed &amp; Hasnaa
          </p>

          <p className="mt-6 tracking-[0.4em] text-sm text-[#e3cfa3]">
            MAY 25, 2026
          </p>
        </div>

        <div className="absolute bottom-8 left-0 right-0 z-10 animate-bounce text-white/70">
          <svg className="mx-auto" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
        </div>
      </section>

      {/* Section 2: Verse */}
      <section className="bg-cream relative px-6 py-20 text-center">
        <div className="divider mb-10">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#1f3a5f"><path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" /></svg>
        </div>

        <p className="font-arabic mx-auto max-w-xl text-xl sm:text-2xl leading-loose text-[#1f3a5f]">
          وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
        </p>
        <p className="mx-auto mt-6 max-w-md italic text-sm sm:text-base leading-relaxed text-[#6b87a3]">
          "And among His signs is that He created for you mates from yourselves, that you may find tranquility in them; and He placed between you affection and mercy."
        </p>
      </section>

      {/* Section 2.5: Bouquet */}
      <section className="bg-cream relative px-6 py-12 text-center">
        <div className="mx-auto max-w-sm">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#eaf3f6] to-[#d8e8ee] p-4 shadow-xl ring-1 ring-[#e3cfa3]/30">
            <div className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#e3cfa3]/50" style={{ margin: '14px' }} />
            <img
              src="/images/bouquet.jpg"
              alt="Wedding bouquet"
              className="mx-auto h-auto w-full rounded-xl object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Keepsake photo */}
        <div className="mx-auto mt-8 max-w-md">
          <div className="relative overflow-hidden rounded-2xl bg-white p-3 shadow-xl ring-1 ring-[#e3cfa3]/40">
            <img
              src="https://i.ibb.co/Mk70X9c0/photo-2026-05-20-21-17-04.jpg"
              alt="ذكرى يوم الفرح"
              className="h-auto w-full rounded-xl object-cover"
              loading="lazy"
            />
          </div>
          <p className="font-arabic mt-3 text-sm text-[#6b87a3]">
            ✦ ذكرى يوم العمر ✦
          </p>
        </div>
      </section>

      {/* Section 3: Invitation */}
      <section className="bg-cream relative px-6 py-16 text-center">
        <div className="divider mb-10">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#1f3a5f"><path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" /></svg>
        </div>

        <h3 className="font-display text-3xl sm:text-4xl text-[#1f3a5f]">يتشرَّفان بدعوتكم</h3>

        <div className="mt-8 space-y-3 font-arabic text-lg text-[#3a5a7e]">
          <p>بكل فرحٍ وسرور</p>
          <p>ندعوكم لمشاركتنا فرحة العمر</p>
          <p>وحضور حفل زفافنا</p>
        </div>

        <p className="mx-auto mt-6 max-w-md italic text-sm leading-relaxed text-[#6b87a3]">
          Together with their families, they request the honour of your presence at the celebration of their marriage.
        </p>

        {/* Date / Time chips */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Chip icon="👔" label="رسمي" />
          <Chip icon="🕗" label="8:00 مساءً" />
          <Chip icon="📅" label="الإثنين 25 مايو 2026" />
        </div>
      </section>

      {/* Section 4: Families */}
      <section className="bg-cream px-6 py-16 text-center">
        <div className="divider mb-10">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#c9a96a"><path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" /></svg>
        </div>

        <h3 className="font-display text-2xl sm:text-3xl text-[#1f3a5f]">بمباركة أهلهما الكرام</h3>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Groom side */}
          <div className="flex flex-col items-center rounded-2xl bg-white/70 p-6 shadow-md ring-1 ring-[#e3cfa3]/40">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#cfe1ef] to-[#a8c5dc] shadow-md">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#1f3a5f" strokeWidth="1.8">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 4-7 8-7s8 3 8 7" />
              </svg>
            </div>
            <p className="mt-4 text-xs tracking-[0.3em] text-[#c9a96a]">قبيلة الجوازي</p>
            <p className="font-display mt-2 text-lg sm:text-xl text-[#1f3a5f] leading-relaxed">
              عائلة المرحوم
              <br />
              المهندس يونس عبدالعليم
            </p>
            <p className="mt-2 text-xs text-[#6b87a3]">عائلة العريس</p>
          </div>

          {/* Bride side */}
          <div className="flex flex-col items-center rounded-2xl bg-white/70 p-6 shadow-md ring-1 ring-[#e3cfa3]/40">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#f4d3d8] to-[#e8b8c0] shadow-md">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#7a3d4a" strokeWidth="1.8">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 4-7 8-7s8 3 8 7" />
              </svg>
            </div>
            <p className="mt-4 text-xs tracking-[0.3em] text-[#c9a96a]">عائلة الحاج رشدي عامر</p>
            <p className="font-display mt-2 text-lg sm:text-xl text-[#1f3a5f] leading-relaxed">
              دكتور خالد رشدي
            </p>
            <p className="mt-2 text-xs text-[#6b87a3]">عائلة العروس</p>
          </div>
        </div>
      </section>

      {/* Section 5: RSVP + Wishes */}
      <RSVPSection />
      <WishesSection />

      {/* Section 6: Countdown */}
      <section className="bg-cream px-6 py-16 text-center">
        <h3 className="font-display text-3xl text-[#1f3a5f]">العدّ التنازلي</h3>
        <p className="mt-2 tracking-[0.4em] text-xs text-[#6b87a3]">COUNTING THE DAYS</p>
        <div className="mt-8">
          <Countdown />
        </div>
      </section>

      {/* Section 7: Venue Hero */}
      <section className="relative h-72 sm:h-96 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'linear-gradient(180deg, rgba(31,58,95,0.45), rgba(31,58,95,0.75)), url(https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80)',
          }}
        />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
          <p className="font-script text-4xl sm:text-5xl text-[#e3cfa3]">Solitaire White</p>
          <p className="font-arabic mt-3 text-xl">قاعة سوليتير وايت</p>
          <p className="mt-2 tracking-[0.35em] text-xs text-white/80">MAADI · CAIRO</p>
        </div>
      </section>

      {/* Section 8: Map */}
      <section className="bg-cream px-6 py-16 text-center">
        <div className="divider mb-8">
          <h3 className="font-display text-2xl sm:text-3xl text-[#1f3a5f]">موقع القاعة</h3>
        </div>

        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="relative mx-auto block max-w-md overflow-hidden rounded-2xl shadow-lg ring-1 ring-[#e3cfa3]/40"
        >
          <iframe
            title="map"
            src="https://www.google.com/maps?q=Solitaire+White+Maadi+Cairo&output=embed"
            className="h-72 w-full"
            loading="lazy"
          />
          <span className="absolute top-3 right-3 rounded-md bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#1f3a5f] shadow">
            Open in Maps ↗
          </span>
        </a>

        <p className="font-arabic mt-4 text-base text-[#3a5a7e]">{VENUE}</p>
      </section>

      {/* Section 9: Closing */}
      <section className="bg-sea relative overflow-hidden px-6 py-20 text-center text-white">
        <div className="pointer-events-none absolute inset-0">
          {Array.from({ length: 25 }).map((_, i) => {
            const top = Math.random() * 100;
            const left = Math.random() * 100;
            const size = 1 + Math.random() * 2.5;
            return (
              <span
                key={i}
                className="twinkle absolute rounded-full bg-white/80"
                style={{
                  top: `${top}%`,
                  left: `${left}%`,
                  width: `${size}px`,
                  height: `${size}px`,
                  animationDelay: `${Math.random() * 3}s`,
                }}
              />
            );
          })}
        </div>

        <div className="relative z-10">
          <div className="mb-6 flex items-center justify-center text-[#e3cfa3]">
            <span className="h-px w-12 bg-[#c9a96a]/60" />
            <svg className="mx-3" width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21s-7.5-4.6-9.5-9.4C1 7.7 3.5 4 7.2 4c2 0 3.6 1 4.8 2.6C13.2 5 14.8 4 16.8 4 20.5 4 23 7.7 21.5 11.6 19.5 16.4 12 21 12 21z" />
            </svg>
            <span className="h-px w-12 bg-[#c9a96a]/60" />
          </div>

          <h3 className="font-display text-3xl sm:text-4xl leading-relaxed text-white">
            بانتظاركم لمشاركة فرحتنا
          </h3>

          <div className="my-8">
            <p className="font-display text-4xl sm:text-5xl text-white">
              د. محمد <span className="text-[#e3cfa3]">&</span> د. حسناء
            </p>
            <p className="font-script mt-4 text-4xl sm:text-5xl shimmer-text">
              Dr. Mohamed &amp; Dr. Hasnaa
            </p>
          </div>

          <div className="mt-8 inline-flex flex-col items-center rounded-2xl border border-[#e3cfa3]/40 bg-white/5 px-8 py-4 backdrop-blur">
            <p className="font-arabic text-lg text-[#e3cfa3]">الإثنين 25 مايو 2026</p>
            <p className="mt-1 tracking-[0.35em] text-xs text-white/80">MONDAY · MAY 25, 2026</p>
            <p className="font-arabic mt-2 text-sm text-white/90">قاعة Solitaire White - المعادي</p>
          </div>

          <p className="mt-10 font-script text-2xl text-[#e3cfa3]">
            Save the Date
          </p>
        </div>
      </section>

      <footer className="bg-[#142a44] py-5 text-center text-xs text-[#9fb8d1]">
        صُنعت بكل حب ❤︎ Mohamed &amp; Hasnaa · 2026
      </footer>
    </main>
  );
}

function Chip({ icon, label }: { icon: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-[#1f3a5f] shadow ring-1 ring-[#e3cfa3]/40">
      <span>{icon}</span>
      <span className="font-arabic">{label}</span>
    </span>
  );
}
