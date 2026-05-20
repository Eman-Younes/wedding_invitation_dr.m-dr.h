import { useState } from 'react';
import { sendToTelegram } from '../lib/telegram';

export default function RSVPSection() {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no' | null>(null);
  const [guests, setGuests] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !attending) return;

    setSending(true);

    const now = new Date().toLocaleString('ar-EG', {
      dateStyle: 'short',
      timeStyle: 'short',
    });

    const message =
      attending === 'yes'
        ? `🎉 <b>تأكيد حضور جديد</b>\n\n` +
          `👤 <b>الاسم:</b> ${name}\n` +
          `✅ <b>الحضور:</b> نعم، سيحضر\n` +
          `👥 <b>عدد الأشخاص:</b> ${guests}\n` +
          `🕐 <b>التاريخ:</b> ${now}\n\n` +
          `💙 فرح د. محمد &amp; د. حسناء`
        : `🙏 <b>اعتذار عن الحضور</b>\n\n` +
          `👤 <b>الاسم:</b> ${name}\n` +
          `❌ <b>الحضور:</b> آسف، لن يتمكن\n` +
          `🕐 <b>التاريخ:</b> ${now}\n\n` +
          `💙 فرح د. محمد &amp; د. حسناء`;

    await sendToTelegram(message);

    setSending(false);
    setSubmitted(true);
  };

  return (
    <section
      className="relative overflow-hidden px-6 py-20 text-white"
      style={{
        background:
          'linear-gradient(180deg, #1f3a5f 0%, #2c5278 60%, #1f3a5f 100%)',
      }}
      dir="rtl"
    >
      <div className="relative z-10 mx-auto max-w-md text-center">
        <h3 className="font-display text-4xl text-white">تأكيد الحضور</h3>
        <p className="mt-2 tracking-[0.45em] text-xs text-[#e3cfa3]">R S V P</p>

        {submitted ? (
          <div className="mt-10 rounded-2xl bg-white/10 p-8 backdrop-blur ring-1 ring-[#e3cfa3]/30">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#e3cfa3]/20 text-3xl">
              💝
            </div>
            <p className="font-display text-xl text-white">شكراً لك، {name}</p>
            <p className="font-arabic mt-2 text-sm text-white/80">
              {attending === 'yes'
                ? 'بانتظارك لمشاركتنا فرحتنا 🤍'
                : 'سنفتقدك في يومنا الكبير 🤍'}
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5 rounded-2xl bg-white/10 p-6 backdrop-blur ring-1 ring-[#e3cfa3]/30 text-right"
          >
            <div>
              <label className="font-arabic mb-2 block text-sm text-[#e3cfa3]">الاسم</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="اسمك الكريم"
                required
                className="font-arabic w-full rounded-lg border border-[#e3cfa3]/30 bg-white/5 px-4 py-3 text-white placeholder-white/40 focus:border-[#e3cfa3] focus:outline-none"
              />
            </div>

            <div>
              <label className="font-arabic mb-2 block text-sm text-[#e3cfa3]">هل ستحضر؟</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAttending('yes')}
                  className={`font-arabic rounded-lg px-3 py-3 text-sm transition ${
                    attending === 'yes'
                      ? 'bg-[#c9a96a] text-[#1f3a5f] font-bold shadow-lg'
                      : 'bg-white/5 text-white hover:bg-white/10 border border-[#e3cfa3]/30'
                  }`}
                >
                  💐 نعم، سأحضر
                </button>
                <button
                  type="button"
                  onClick={() => setAttending('no')}
                  className={`font-arabic rounded-lg px-3 py-3 text-sm transition ${
                    attending === 'no'
                      ? 'bg-white/30 text-white font-bold'
                      : 'bg-white/5 text-white hover:bg-white/10 border border-[#e3cfa3]/30'
                  }`}
                >
                  آسف، لن أتمكن
                </button>
              </div>
            </div>

            {attending === 'yes' && (
              <div>
                <label className="font-arabic mb-2 block text-sm text-[#e3cfa3]">عدد الحضور</label>
                <div className="flex justify-end gap-2" dir="ltr">
                  {[1, 2, 3, 4, '+'].map((n, i) => {
                    const val = n === '+' ? 5 : (n as number);
                    const active = guests === val;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setGuests(val)}
                        className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold transition ${
                          active
                            ? 'bg-[#c9a96a] text-[#1f3a5f] shadow-lg scale-110'
                            : 'bg-white/5 text-white border border-[#e3cfa3]/30 hover:bg-white/10'
                        }`}
                      >
                        {n}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={!name.trim() || !attending || sending}
              className="font-arabic w-full rounded-lg bg-gradient-to-r from-[#c9a96a] to-[#e3cfa3] py-3 text-base font-bold text-[#1f3a5f] shadow-lg transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {sending ? 'جارٍ الإرسال...' : 'تأكيد الحضور'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
