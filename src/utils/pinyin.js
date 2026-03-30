// Normalize pinyin for comparison (remove tones, spaces, punctuation)
export const norm = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s/g, '')
    .replace(/[。，、；：？！""''（）·\-]/g, '')
    .toLowerCase();

// Speak Chinese text using Web Speech API
export const speak = (hanzi, rate = 0.82) => {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(hanzi);
  u.lang = 'zh-CN';
  u.rate = rate;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
};

// Shuffle array (Fisher-Yates)
export const shuffle = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

// Get/set from localStorage with JSON
export const storage = {
  get(key, fallback = null) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  },
};

// Pinyin tone data for learning page
export const INITIALS = [
  'b','p','m','f','d','t','n','l','g','k','h',
  'j','q','x','zh','ch','sh','r','z','c','s'
];

export const FINALS = [
  'a','o','e','i','u','ü',
  'ai','ei','ao','ou',
  'an','en','ang','eng','ong',
  'ia','ie','iao','iu','ian','in','iang','ing','iong',
  'ua','uo','uai','ui','uan','un','uang',
  'üe','üan','ün',
  'er'
];

export const TONES = [
  { mark: 'ˉ', name: 'Thanh 1 (阴平)', desc: 'Cao đều – giữ giọng cao suốt', example: 'mā', meaning: 'Mẹ (妈)' },
  { mark: 'ˊ', name: 'Thanh 2 (阳平)', desc: 'Lên – giọng đi từ trung lên cao', example: 'má', meaning: 'Gai tê (麻)' },
  { mark: 'ˇ', name: 'Thanh 3 (上声)', desc: 'Xuống rồi lên – giọng hạ thấp rồi nâng lên', example: 'mǎ', meaning: 'Ngựa (马)' },
  { mark: 'ˋ', name: 'Thanh 4 (去声)', desc: 'Xuống – giọng đi từ cao xuống thấp mạnh', example: 'mà', meaning: 'Mắng (骂)' },
  { mark: '·', name: 'Thanh nhẹ (轻声)', desc: 'Nhẹ, ngắn – phát âm nhẹ và ngắn', example: 'ma', meaning: 'Trợ từ (吗)' },
];

// Valid pinyin combinations (initial + final)
export const PINYIN_COMBOS = {
  b: ['a','o','i','u','ai','ei','ao','an','en','ang','eng','ia','ie','iao','ian','in','iang','ing'],
  p: ['a','o','i','u','ai','ei','ao','ou','an','en','ang','eng','ia','ie','iao','ian','in','iang','ing'],
  m: ['a','o','e','i','u','ai','ei','ao','ou','an','en','ang','eng','ia','ie','iao','iu','ian','in','iang','ing'],
  f: ['a','o','u','ei','ou','an','en','ang','eng'],
  d: ['a','e','i','u','ai','ei','ao','ou','an','en','ang','eng','ia','ie','iao','iu','ian','ing','ong','uo','ui','uan','un'],
  t: ['a','e','i','u','ai','ao','ou','an','ang','eng','ia','ie','iao','ian','ing','ong','uo','ui','uan','un'],
  n: ['a','e','i','u','ü','ai','ei','ao','ou','an','en','ang','eng','ia','ie','iao','iu','ian','in','iang','ing','ong','uo','uan','un','üe'],
  l: ['a','e','i','u','ü','ai','ei','ao','ou','an','ang','eng','ia','ie','iao','iu','ian','in','iang','ing','ong','uo','uan','un','üe'],
  g: ['a','e','u','ai','ei','ao','ou','an','en','ang','eng','ong','ua','uo','uai','ui','uan','un','uang'],
  k: ['a','e','u','ai','ao','ou','an','en','ang','eng','ong','ua','uo','uai','ui','uan','un','uang'],
  h: ['a','e','u','ai','ei','ao','ou','an','en','ang','eng','ong','ua','uo','uai','ui','uan','un','uang'],
  j: ['i','u','ia','ie','iao','iu','ian','in','iang','ing','iong','ü','üe','üan','ün'],
  q: ['i','u','ia','ie','iao','iu','ian','in','iang','ing','iong','ü','üe','üan','ün'],
  x: ['i','u','ia','ie','iao','iu','ian','in','iang','ing','iong','ü','üe','üan','ün'],
  zh: ['a','e','i','u','ai','ei','ao','ou','an','en','ang','eng','ong','ua','uo','uai','ui','uan','un','uang'],
  ch: ['a','e','i','u','ai','ao','ou','an','en','ang','eng','ong','ua','uo','uai','ui','uan','un','uang'],
  sh: ['a','e','i','u','ai','ei','ao','ou','an','en','ang','eng','ua','uo','uai','ui','uan','un','uang'],
  r: ['e','i','u','ao','ou','an','en','ang','eng','ong','ua','uo','ui','uan','un'],
  z: ['a','e','i','u','ai','ei','ao','ou','an','en','ang','eng','ong','ua','uo','ui','uan','un'],
  c: ['a','e','i','u','ai','ao','ou','an','en','ang','eng','ong','ua','uo','ui','uan','un'],
  s: ['a','e','i','u','ai','ao','ou','an','en','ang','eng','ong','ua','uo','ui','uan','un'],
};

// Initial pronunciation guide (Vietnamese)
export const INITIAL_GUIDE = {
  b: 'Giống "p" tiếng Việt (không bật hơi)',
  p: 'Giống "ph" tiếng Việt (bật hơi mạnh)',
  m: 'Giống "m" tiếng Việt',
  f: 'Giống "ph" nhẹ, răng trên chạm môi dưới',
  d: 'Giống "t" tiếng Việt (không bật hơi)',
  t: 'Giống "th" tiếng Việt (bật hơi mạnh)',
  n: 'Giống "n" tiếng Việt',
  l: 'Giống "l" tiếng Việt',
  g: 'Giống "c/k" tiếng Việt (không bật hơi)',
  k: 'Giống "kh" tiếng Việt (bật hơi mạnh)',
  h: 'Giống "h" tiếng Việt nhưng mạnh hơn',
  j: 'Giống "ch" tiếng Việt (không bật hơi)',
  q: 'Giống "ch" bật hơi, lưỡi cong lên',
  x: 'Giống "x" tiếng Việt, hơi giống "s"',
  zh: 'Giống "tr" tiếng Việt (cuộn lưỡi, không bật hơi)',
  ch: 'Giống "tr" bật hơi (cuộn lưỡi)',
  sh: 'Giống "s" cuộn lưỡi',
  r: 'Giống "r" tiếng Việt nhưng nhẹ hơn',
  z: 'Giống "ch" tiếng Việt nhẹ (đầu lưỡi)',
  c: 'Giống "x" bật hơi (đầu lưỡi)',
  s: 'Giống "x" tiếng Việt',
};
