export type ChatMessage = {
  sender: string;
  message: string;
  sentAt: Date;
};

function to24Hour(period: string | undefined, hourText: string, minuteText: string) {
  let hour = Number(hourText);
  if (period === "오후" && hour < 12) hour += 12;
  if (period === "오전" && hour === 12) hour = 0;
  return { hour, minute: Number(minuteText) };
}

export function parseKakaoChat(text: string): ChatMessage[] {
  const messages: ChatMessage[] = [];
  let currentDate: Date | null = null;

  for (const rawLine of text.replace(/^\uFEFF/, "").split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;

    const dateHeading = line.match(/(\d{4})년\s*(\d{1,2})월\s*(\d{1,2})일/);
    if (dateHeading) {
      currentDate = new Date(Number(dateHeading[1]), Number(dateHeading[2]) - 1, Number(dateHeading[3]));
      continue;
    }

    const mobile = line.match(/^\[([^\]]+)]\s*\[(오전|오후)\s*(\d{1,2}):(\d{2})]\s*(.+)$/);
    if (mobile) {
      if (!currentDate) continue;
      const { hour, minute } = to24Hour(mobile[2], mobile[3], mobile[4]);
      const sentAt = new Date(currentDate);
      sentAt.setHours(hour, minute, 0, 0);
      messages.push({ sender: mobile[1].trim(), message: mobile[5].trim(), sentAt });
      continue;
    }

    const desktop = line.match(/^(\d{4})[-.](\d{1,2})[-.](\d{1,2})\s+(\d{1,2}):(\d{2})(?::\d{2})?,\s*([^:]+)\s*:\s*(.+)$/);
    if (desktop) {
      messages.push({
        sender: desktop[6].trim(),
        message: desktop[7].trim(),
        sentAt: new Date(
          Number(desktop[1]),
          Number(desktop[2]) - 1,
          Number(desktop[3]),
          Number(desktop[4]),
          Number(desktop[5]),
        ),
      });
    }
  }

  return messages.sort((a, b) => a.sentAt.getTime() - b.sentAt.getTime());
}
