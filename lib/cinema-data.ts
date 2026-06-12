// Shared mock data and types for Cinema Iran

export type Page =
  | "login"
  | "home"
  | "movie"
  | "seats"
  | "checkout"
  | "confirmation"
  | "profile"
  | "admin-movies"
  | "admin-analytics"
  | "box-office"

export type Movie = {
  id: string
  title: string
  englishTitle: string
  poster: string
  duration: number // minutes
  genre: string
  ageRating: string
  imdb: number
  synopsis: string
  director: string
  cast: string[]
  releaseDate: string
}

export type Showtime = {
  id: string
  hall: string
  time: string
  date: string
  price: number
  type: string // معمولی / VIP
}

export type SeatStatus = "available" | "selected" | "sold"

// Persian digit helper
export function toFa(input: number | string): string {
  const map = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"]
  return String(input).replace(/\d/g, (d) => map[Number(d)])
}

// Format price in Toman with Persian digits
export function formatPrice(value: number): string {
  return toFa(value.toLocaleString("en-US")) + " تومان"
}

export const movies: Movie[] = [
  {
    id: "m1",
    title: "غروب در کویر",
    englishTitle: "Sunset in the Desert",
    poster: "/posters/poster-1.png",
    duration: 118,
    genre: "درام",
    ageRating: "+۱۲",
    imdb: 8.4,
    synopsis:
      "داستان مردی تنها که در جستجوی معنای زندگی به دل کویر سفر می‌کند و در این مسیر با حقایقی درباره گذشته خود روبه‌رو می‌شود. اثری شاعرانه درباره تنهایی، امید و رستگاری.",
    director: "اصغر کیانی",
    cast: ["پیمان معادی", "ترانه علیدوستی", "نوید محمدزاده"],
    releaseDate: "۱۴۰۳/۰۸/۱۵",
  },
  {
    id: "m2",
    title: "شهر خاموش",
    englishTitle: "Silent City",
    poster: "/posters/poster-2.png",
    duration: 134,
    genre: "علمی-تخیلی",
    ageRating: "+۱۵",
    imdb: 7.9,
    synopsis:
      "در آینده‌ای نزدیک، شهری که توسط هوش مصنوعی اداره می‌شود ناگهان خاموش می‌شود. گروهی از شهروندان باید رازی را کشف کنند که سرنوشت میلیون‌ها نفر به آن بستگی دارد.",
    director: "مانی حقیقی",
    cast: ["بهرام رادان", "هدیه تهرانی", "شهاب حسینی"],
    releaseDate: "۱۴۰۳/۰۸/۲۲",
  },
  {
    id: "m3",
    title: "زیر باران",
    englishTitle: "Under the Rain",
    poster: "/posters/poster-3.png",
    duration: 102,
    genre: "عاشقانه",
    ageRating: "+۱۲",
    imdb: 7.5,
    synopsis:
      "دو غریبه در یک شب بارانی در تهران به هم برمی‌خورند و طی یک شب فراموش‌نشدنی، داستان عشقی شکل می‌گیرد که زندگی هر دو را برای همیشه تغییر می‌دهد.",
    director: "نرگس آبیار",
    cast: ["گلشیفته فراهانی", "امیر جدیدی"],
    releaseDate: "۱۴۰۳/۰۹/۰۱",
  },
  {
    id: "m4",
    title: "آخرین سنگر",
    englishTitle: "The Last Stand",
    poster: "/posters/poster-4.png",
    duration: 145,
    genre: "اکشن",
    ageRating: "+۱۸",
    imdb: 8.1,
    synopsis:
      "روایت حماسی گروهی از سربازان که در آخرین روزهای جنگ، مأموریتی غیرممکن را برای نجات همرزمانشان بر عهده می‌گیرند. فیلمی پرتنش و تأثیرگذار.",
    director: "ابراهیم حاتمی‌کیا",
    cast: ["نوید محمدزاده", "حامد بهداد", "پریناز ایزدیار"],
    releaseDate: "۱۴۰۳/۰۸/۱۰",
  },
  {
    id: "m5",
    title: "رد پای مه",
    englishTitle: "Trace of Fog",
    poster: "/posters/poster-5.png",
    duration: 121,
    genre: "معمایی",
    ageRating: "+۱۵",
    imdb: 8.0,
    synopsis:
      "یک کارآگاه باتجربه در شهری مه‌گرفته به دنبال حل پرونده‌ای پیچیده است که هرچه پیش می‌رود، مرز میان حقیقت و توهم کمرنگ‌تر می‌شود.",
    director: "سعید روستایی",
    cast: ["پیمان معادی", "نوید محمدزاده"],
    releaseDate: "۱۴۰۳/۰۹/۱۰",
  },
  {
    id: "m6",
    title: "تعطیلات خانوادگی",
    englishTitle: "Family Holiday",
    poster: "/posters/poster-6.png",
    duration: 95,
    genre: "کمدی",
    ageRating: "همه سنین",
    imdb: 6.8,
    synopsis:
      "یک خانواده پرماجرا تصمیم می‌گیرند برای اولین بار با هم به سفری جاده‌ای بروند، اما اتفاقات خنده‌دار و غیرمنتظره سفرشان را به ماجراجویی فراموش‌نشدنی تبدیل می‌کند.",
    director: "کمال تبریزی",
    cast: ["رضا عطاران", "بهاره رهنما", "جواد عزتی"],
    releaseDate: "۱۴۰۳/۰۸/۰۵",
  },
  {
    id: "m7",
    title: "تاج و تخت",
    englishTitle: "Throne",
    poster: "/posters/poster-7.png",
    duration: 156,
    genre: "تاریخی",
    ageRating: "+۱۲",
    imdb: 8.6,
    synopsis:
      "روایت باشکوه دوران اوج یک پادشاهی باستانی پارس، پر از توطئه، عشق و نبردهای حماسی برای حفظ تاج و تخت.",
    director: "حسن فتحی",
    cast: ["شهاب حسینی", "ترانه علیدوستی", "حسام منظور"],
    releaseDate: "۱۴۰۳/۰۹/۲۰",
  },
  {
    id: "m8",
    title: "زمزمه‌های شب",
    englishTitle: "Whispers of the Night",
    poster: "/posters/poster-8.png",
    duration: 108,
    genre: "ترسناک",
    ageRating: "+۱۸",
    imdb: 7.2,
    synopsis:
      "خانواده‌ای که به خانه‌ای قدیمی نقل مکان می‌کنند، کم‌کم متوجه حضور نیرویی شیطانی می‌شوند که در تاریکی شب بیدار می‌شود.",
    director: "آیدا پناهنده",
    cast: ["باران کوثری", "صابر ابر"],
    releaseDate: "۱۴۰۳/۱۰/۰۱",
  },
]

export const genres = ["همه", "درام", "اکشن", "عاشقانه", "علمی-تخیلی", "کمدی", "معمایی", "تاریخی", "ترسناک"]
export const cities = ["زاهدان", "تهران", "شیراز", "مشهد", "تبریز", "کرج"]
export const halls = ["سالن ۱ - کوروش", "سالن ۲ - آزادی", "سالن ۳ - ملت", "سالن VIP - پردیس"]

export function getShowtimes(movieId: string): Showtime[] {
  const base = [
    { hall: "سالن ۱ - کوروش", times: ["۱۰:۳۰", "۱۴:۰۰", "۱۷:۳۰"], price: 850000, type: "معمولی" },
    { hall: "سالن ۲ - آزادی", times: ["۱۲:۱۵", "۱۶:۴۵", "۲۰:۰۰"], price: 950000, type: "معمولی" },
    { hall: "سالن VIP - پردیس", times: ["۱۸:۳۰", "۲۱:۴۵"], price: 1650000, type: "VIP" },
  ]
  const result: Showtime[] = []
  base.forEach((b, hi) => {
    b.times.forEach((t, ti) => {
      result.push({
        id: `${movieId}-${hi}-${ti}`,
        hall: b.hall,
        time: t,
        date: "امروز",
        price: b.price,
        type: b.type,
      })
    })
  })
  return result
}

// Deterministic sold seats per showtime so the map is stable
export function getSoldSeats(showtimeId: string): Set<string> {
  const rows = 8
  const cols = 12
  const sold = new Set<string>()
  let seed = 0
  for (let i = 0; i < showtimeId.length; i++) seed += showtimeId.charCodeAt(i)
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const v = (seed * (r + 3) * (c + 7)) % 100
      if (v < 28) sold.add(`${r}-${c}`)
    }
  }
  return sold
}

export const seatRows = 8
export const seatCols = 12

export const ticketHistory = [
  { id: "TRK-882190", movie: "آخرین سنگر", hall: "سالن ۱ - کوروش", date: "۱۴۰۳/۰۸/۱۲", time: "۱۷:۳۰", seats: ["C۴", "C۵"], price: 1700000, status: "active" as const },
  { id: "TRK-771234", movie: "شهر خاموش", hall: "سالن VIP - پردیس", date: "۱۴۰۳/۰۸/۱۸", time: "۲۱:۴۵", seats: ["A۲"], price: 1650000, status: "active" as const },
  { id: "TRK-650981", movie: "زیر باران", hall: "سالن ۲ - آزادی", date: "۱۴۰۳/۰۷/۲۹", time: "۱۶:۴۵", seats: ["E۷", "E۸", "E۹"], price: 2850000, status: "used" as const },
  { id: "TRK-540122", movie: "تعطیلات خانوادگی", hall: "سالن ۳ - ملت", date: "۱۴۰۳/۰۷/۱۵", time: "۱۲:۱۵", seats: ["B۳"], price: 850000, status: "cancelled" as const },
]

export const topMovies = [
  { title: "تاج و تخت", tickets: 12480, revenue: 18720000000 },
  { title: "آخرین سنگر", tickets: 10240, revenue: 15360000000 },
  { title: "شهر خاموش", tickets: 8120, revenue: 11368000000 },
  { title: "غروب در کویر", tickets: 6890, revenue: 8957000000 },
  { title: "رد پای مه", tickets: 5430, revenue: 6516000000 },
]

export const revenueByDay = [
  { day: "شنبه", revenue: 320 },
  { day: "یکشنبه", revenue: 280 },
  { day: "دوشنبه", revenue: 410 },
  { day: "سه‌شنبه", revenue: 380 },
  { day: "چهارشنبه", revenue: 520 },
  { day: "پنجشنبه", revenue: 720 },
  { day: "جمعه", revenue: 890 },
]
