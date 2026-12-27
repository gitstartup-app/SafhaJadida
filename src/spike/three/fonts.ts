const ARABIC_RANGE =
  "U+0600-06FF, U+0750-077F, U+0870-08FF, U+200C-200E, U+FB50-FDFF, U+FE70-FEFF";
const LATIN_RANGE =
  "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215";

interface SpikeFontFace {
  family: string;
  url: string;
  weight: string;
  unicodeRange: string;
}

const SPIKE_FONTS: SpikeFontFace[] = [
  {
    family: "IBM Plex Sans Arabic",
    url: "/spike/fonts/ibm-plex-sans-arabic-400-arabic.woff2",
    weight: "400",
    unicodeRange: ARABIC_RANGE,
  },
  {
    family: "IBM Plex Sans Arabic",
    url: "/spike/fonts/ibm-plex-sans-arabic-400-latin.woff2",
    weight: "400",
    unicodeRange: LATIN_RANGE,
  },
  {
    family: "IBM Plex Sans Arabic",
    url: "/spike/fonts/ibm-plex-sans-arabic-600-arabic.woff2",
    weight: "600",
    unicodeRange: ARABIC_RANGE,
  },
  {
    family: "IBM Plex Sans Arabic",
    url: "/spike/fonts/ibm-plex-sans-arabic-600-latin.woff2",
    weight: "600",
    unicodeRange: LATIN_RANGE,
  },
  {
    family: "Amiri",
    url: "/spike/fonts/amiri-400-arabic.woff2",
    weight: "400",
    unicodeRange: ARABIC_RANGE,
  },
  {
    family: "Amiri",
    url: "/spike/fonts/amiri-700-arabic.woff2",
    weight: "700",
    unicodeRange: ARABIC_RANGE,
  },
  {
    family: "Public Sans",
    url: "/spike/fonts/public-sans-400-latin.woff2",
    weight: "400",
    unicodeRange: LATIN_RANGE,
  },
  {
    family: "Public Sans",
    url: "/spike/fonts/public-sans-400-latin-ext.woff2",
    weight: "400",
    unicodeRange: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF",
  },
];

let fontsPromise: Promise<void> | null = null;

export function loadSpikeFonts(): Promise<void> {
  if (!fontsPromise) {
    fontsPromise = registerSpikeFonts();
  }
  return fontsPromise;
}

async function registerSpikeFonts(): Promise<void> {
  const loaded = await Promise.all(
    SPIKE_FONTS.map(async (face) => {
      const font = new FontFace(face.family, `url(${face.url})`, {
        weight: face.weight,
        style: "normal",
        display: "swap",
        unicodeRange: face.unicodeRange,
      });
      const ready = await font.load();
      document.fonts.add(ready);
      return ready;
    }),
  );

  await Promise.all([
    document.fonts.load('400 32px "IBM Plex Sans Arabic"', "صفحة جديدة، هل الرسوم واضحة؟"),
    document.fonts.load('600 32px "IBM Plex Sans Arabic"', "جامعة النور"),
    document.fonts.load("700 36px Amiri", "برامج أكاديمية معتمدة"),
    document.fonts.load('400 24px "Public Sans"', "Safha Jadida"),
    document.fonts.load('400 24px "IBM Plex Sans Arabic"', "Safha Jadida — صفحة جديدة"),
  ]);

  if (loaded.length !== SPIKE_FONTS.length) {
    throw new Error("Spike Arabic fonts failed to register.");
  }
}

export const FONT_AR_SANS = '"IBM Plex Sans Arabic", Tahoma, Arial, sans-serif';
export const FONT_AR_DISPLAY = 'Amiri, "IBM Plex Sans Arabic", serif';
export const FONT_EN_SANS = '"Public Sans", "IBM Plex Sans Arabic", sans-serif';
