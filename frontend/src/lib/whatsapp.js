import { CONTACT, DEFAULT_WA_MESSAGE } from "@/content/site";

export const waLink = (message = DEFAULT_WA_MESSAGE) => {
  const num = (CONTACT.whatsappNumber || "").replace(/\D/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
};

export const buildBookingMessage = (f, challenges) => {
  const lines = [
    DEFAULT_WA_MESSAGE,
    "",
    `Name: ${f.name}`,
    `Contact: ${f.contact}`,
    `Session type: ${f.sessionType || "Not sure yet"}`,
    `Mode: ${f.mode}`,
  ];
  if (f.date) lines.push(`Preferred date: ${new Date(f.date + "T00:00:00").toDateString()}`);
  if (f.time) lines.push(`Preferred time: ${f.time}`);
  if (challenges.length) lines.push(`What I'm experiencing: ${challenges.join(" | ")}`);
  if (f.notes) lines.push(`Notes: ${f.notes}`);
  return lines.join("\n");
};
