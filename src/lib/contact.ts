export const WHATSAPP_NUMBER = "237652262823"; // sans le + ni les espaces
export const EMAIL = "kbadesignsprints@gmail.com";
export const PHONES = ["+237 652 262 823", "+237 692 958 481"];
export const CITY = "Yaoundé, Cameroun";

export function whatsappLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function mailtoLink(subject: string, body: string) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}