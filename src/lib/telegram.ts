const TG_TOKEN = '8777654347:AAGrL74ALxeAQUit9cld1EeRAjn1w62_zA4';
const TG_CHAT_IDS = ['2042145621', '952067320'];

export async function sendToTelegram(message: string): Promise<boolean> {
  let allOk = true;

  await Promise.all(
    TG_CHAT_IDS.map(async (chatId) => {
      try {
        const res = await fetch(
          `https://api.telegram.org/bot${TG_TOKEN}/sendMessage`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              chat_id: chatId,
              text: message,
              parse_mode: 'HTML',
            }),
          }
        );
        if (!res.ok) allOk = false;
      } catch (err) {
        console.error(`Telegram send error to ${chatId}:`, err);
        allOk = false;
      }
    })
  );

  return allOk;
}
