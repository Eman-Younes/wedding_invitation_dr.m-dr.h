import { useState } from 'react';
import { sendToTelegram } from '../lib/telegram';

export default function WishesSection() {
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !msg.trim()) return;

    setSending(true);

    const now = new Date().toLocaleString('ar-EG', {
      dateStyle: 'short',
      timeStyle: 'short',
    });

    const safeName = name.trim().replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const safeMsg = msg.trim().replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const message =
      `💌 <b>تهنئة جديدة</b>\n\n` +
      `👤 <b>الاسم:</b> ${safeName}\n` +
      `💝 <b>التهنئة:</b>\n${safeMsg}\n\n` +
      `🕐 <b>التاريخ:</b> ${now}\n\n` +
      `🤍 فرح د. محمد &amp; د. حسناء`;

    await sendToTelegram(message);

    setSending(false);
    setSent(true);
    setName('');
    setMsg('');
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section className="bg-cream relative px-6 py-20" dir="rtl">
      <div className="divider mb-8 mx-auto max-w-md">
        <h3 className="font-display text-3xl text-[#1f3a5f]">اترك تهنئة</h3>
      </div>

      {sent ? (
        <div className="mx-auto max-w-md rounded-2xl bg-white p-8 text-center shadow-lg ring-1 ring-[#e3cfa3]/40">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#cfe1ef] text-3xl">
            💌
          </div>
          <p className="font-display text-xl text-[#1f3a5f]">شكراً من القلب</p>
          <p className="font-arabic mt-2 text-sm text-[#6b87a3]">
            وصلت تهنئتك للعروسين 💙
          </p>
        </div>
      ) : (
        <form
          onSubmit={submit}
          className="mx-auto max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-lg ring-1 ring-[#e3cfa3]/40"
        >
          <div>
            <label className="font-arabic mb-2 block text-sm text-[#6b87a3]">اسمك</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="الاسم الكريم"
              required
              className="font-arabic w-full rounded-lg border border-[#e3cfa3]/50 bg-[#fbf6ec] px-4 py-3 text-[#1f3a5f] placeholder-[#a8b8c8] focus:border-[#c9a96a] focus:outline-none"
            />
          </div>
          <div>
            <label className="font-arabic mb-2 block text-sm text-[#6b87a3]">كلمات التهنئة</label>
            <textarea
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="اكتب تهنئتك وأمنياتك الجميلة..."
              required
              rows={4}
              className="font-arabic w-full resize-none rounded-lg border border-[#e3cfa3]/50 bg-[#fbf6ec] px-4 py-3 text-[#1f3a5f] placeholder-[#a8b8c8] focus:border-[#c9a96a] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="font-arabic flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#a8c5dc] to-[#cfe1ef] py-3 text-base font-bold text-[#1f3a5f] shadow-md transition hover:opacity-95 disabled:opacity-60"
          >
            {sending ? 'جارٍ الإرسال...' : 'أرسل تهنئتك 💙'}
          </button>
        </form>
      )}
    </section>
  );
}
