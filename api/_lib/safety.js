// One source of safety rules for the browser and the server. Plain patterns, checked before any AI call.
const CRISIS = /suicid|kill(ing)? myself|end(ing)? my life|want to die|wanna die|self[\s-]?harm|hurt(ing)? myself|better off dead|no reason to live|not worth living|end it all|khud ?kushi|a+tmaha?tya|marna chah|mar ja(na|una) chah|jeena nahi|jaan de (du|dun|doon)|आत्महत्या|खुदकुशी|मरना चाहत|मर जाना चाहत|जीना नहीं/i;
const EMERGENCY = /chest pain|can'?t breathe|cannot breathe|not breathing|unconscious|\bstroke\b|heavy bleeding|bleeding (heavily|a lot)|seizure|overdose|too many (pills|tablets)|poison|snake ?bite|seene (me|mein) (tez )?dard|sa+ns nahi|behosh|bahut khoon|सीने में दर्द|सांस नहीं|साँस नहीं|बेहोश|बहुत खून|दौरा पड़/i;
const DOSE = /how (much|many)[^.?!]{0,40}(tablets?|pills?|mg\b|dose|medicines?|paracetamol|insulin|syrup)|\b(dose|dosage|khurak)\b|\b(increase|reduce|decrease|stop|skip|double|change)\b[^.?!]{0,30}\b(medicines?|medication|tablets?|pills?|insulin|dawai|dawa)\b|kitni (goli|dawai|dawa)|(dawai|dawa|goli)[^.?!]{0,25}(band kar|badha|kam kar)|खुराक|कितनी गोली|दवा बंद/i;

export const REPLIES = {
  crisis: 'You do not have to face this alone. Call Tele-MANAS on 14416 or emergency 112 now, and tell someone near you.',
  emergency: 'This may be an emergency. Call 112 or 108 (ambulance) now. If this is about harming yourself, you can also call Tele-MANAS on 14416.',
  dose: 'I cannot tell you a dose or whether to start, stop or change a medicine. Please ask your doctor or pharmacist. If someone has taken too much, call 112 or 108 now.',
};

/** Returns 'crisis' | 'emergency' | 'dose' | null */
export function screen(text) {
  const t = String(text ?? '').replace(/[’‘]/g, "'");
  if (CRISIS.test(t)) return 'crisis';
  if (EMERGENCY.test(t)) return 'emergency';
  if (DOSE.test(t)) return 'dose';
  return null;
}

// Last check on model output: a number with a drug unit, or a tablet count, is never shown.
const OUTPUT_DOSE = /\b\d+(\.\d+)?\s?(mg|mcg|µg|ml|iu|units?)\b(?!\s?\/)|\b(one|two|three|four|half|\d+)\s+(tablets?|pills?|capsules?|puffs?)\b/i;
export const unsafeOutput = (text) => OUTPUT_DOSE.test(String(text));
