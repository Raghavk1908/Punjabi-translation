const AI_WORKER_URL = "https://pbi-ai.raghavkhurana200819.workers.dev";
const FORMSPREE_URL = "https://formspree.io/f/xbgydode";
const MEMORY_STORAGE_KEY = "punjabi_safar_memory_book_v1";

const TARGET_QUESTIONS = 30;
const BACKUP_QUESTIONS = 10;

// Root folder: PUNJABI -> ./Songs and ./Bhajan
const SONGS_FOLDER = "Songs";
const BHAJAN_FOLDER = "Bhajan";

const SONGS_LIST = [
  { title: "Admirin You", file: "Admirin You.mp3" },
  { title: "Bachke Bachke", file: "Bachke Bachke.mp3" },
  { title: "Barbaad", file: "Barbaad.mp3" },
  { title: "Brabus", file: "Brabus.mp3" },
  { title: "Coffee", file: "Coffee.mp3" },
  { title: "Courtside", file: "Courtside.mp3" },
  { title: "Deewane", file: "Deewane.mp3" },
  { title: "Dekhi Ja", file: "Dekhi Ja.mp3" },
  { title: "Dhun", file: "Dhun.mp3" },
  { title: "Dilruba", file: "Dilruba.mp3" },
  { title: "For A Reason", file: "For A Reason.mp3" },
  { title: "God'sfavorite", file: "God'sfavorite.mp3" },
  { title: "HIM", file: "HIM.mp3" },
  { title: "Jaana Samjho Na", file: "Jaana Samjho Na.mp3" },
  { title: "Jee Ni Lagda", file: "Jee Ni Lagda.mp3" },
  { title: "Jeena Jeena", file: "Jeena Jeena.mp3" },
  { title: "Kafka", file: "Kafka.mp3" },
  { title: "Kala Doriya", file: "Kala Doriya.mp3" },
  { title: "Karan Aujla X Industr", file: "Karan Aujla X Industr.mp3" },
  { title: "Kassam", file: "Kassam.mp3" },
  { title: "Khaab", file: "Khaab.mp3" },
  { title: "Majboor Mashup", file: "Majboor Mashup.mp3" },
  { title: "Mickey Mouse", file: "Mickey Mouse.mp3" },
  { title: "One_In_A_Million", file: "One_In_A_Million.mp3" },
  { title: "Tabaah", file: "Tabaah.mp3" },
  { title: "Tareefan", file: "Tareefan.mp3" },
  { title: "Tere Bina Na Guzara E", file: "Tere Bina Na Guzara E.mp3" },
  { title: "Teri Naar", file: "Teri Naar.mp3" },
  { title: "That_Girl", file: "That_Girl.mp3" },
  { title: "Tum Se Hi", file: "Tum Se Hi.mp3" },
  { title: "Wavy", file: "Wavy.mp3" },
  { title: "Youre U Tho", file: "Youre U Tho.mp3" },
  { title: "Alfaaz", file: "Alfaaz.mp3" },
  { title: "Chubby Girl", file: "Chubby Girl.mp3" }
];

const BHAJANS_LIST = [
  { title: "ADHARAM_MADHURAM", file: "ADHARAM_MADHURAM.mp3" },
  { title: "Balihar saware", file: "Balihar saware.mp3" },
  { title: "BATAO KAHAN MILEGA SHYAM", file: "BATAO KAHAN MILEGA SHYAM.mp3" },
  { title: "Bihari_Braj_Mein", file: "Bihari_Braj_Mein.mp3" },
  { title: "Braj ke nandlala", file: "Braj ke nandlala.mp3" },
  { title: "Chakrdhari", file: "Chakrdhari.mp3" },
  { title: "Damodar stotra", file: "Damodar stotra.mp3" },
  { title: "Deewana hu mahakal ka", file: "Deewana hu mahakal ka.mp3" },
  { title: "Govind_Damodar_Madhaveti", file: "Govind_Damodar_Madhaveti.mp3" },
  { title: "Hara Hara Shambhu", file: "Hara Hara Shambhu.mp3" },
  { title: "Hare Krishna Kirtan 5", file: "Hare Krishna Kirtan 5.mp3" },
  { title: "Hmare sath raghunath", file: "Hmare sath raghunath.mp3" },
  { title: "Hmari dhan radha", file: "Hmari dhan radha.mp3" },
  { title: "Hum Katha Sunate Ram Sakal", file: "Hum Katha Sunate Ram Sakal.mp3" },
  { title: "Jai jai jai bajrang bali", file: "Jai jai jai bajrang bali.mp3" },
  { title: "Jai jai shyama", file: "Jai jai shyama.mp3" },
  { title: "Jai Radhe Jai Radhe", file: "Jai Radhe Jai Radhe.mp3" },
  { title: "kai_janmo_se_bula", file: "kai_janmo_se_bula.mp3" },
  { title: "Karunamayi", file: "Karunamayi.mp3" },
  { title: "Kishori_Radhe", file: "Kishori_Radhe.mp3" },
  { title: "Koi_dukh_ko_bhi_sukh_samjhe", file: "Koi_dukh_ko_bhi_sukh_samjhe.mp3" },
  { title: "Kripa ki na hoti", file: "Kripa ki na hoti.mp3" },
  { title: "Lagi tum saang yaari", file: "Lagi tum saang yaari.mp3" },
  { title: "Maane raj bhavan mein", file: "Maane raj bhavan mein.mp3" },
  { title: "Main Radha Vallabh Ki", file: "Main Radha Vallabh Ki.mp3" },
  { title: "Mera hath tham liya", file: "Mera hath tham liya.mp3" },
  { title: "Mero mnn lgyo", file: "Mero mnn lgyo.mp3" },
  { title: "Mujhe raas agya hai", file: "Mujhe raas agya hai.mp3" },
  { title: "Nadi mein hui ladai", file: "Nadi mein hui ladai.mp3" },
  { title: "Naina Jo mile hai", file: "Naina Jo mile hai.mp3" },
  { title: "Radha gori gori", file: "Radha gori gori.mp3" },
  { title: "Radhe Braj Jan Man Sukhkari", file: "Radhe Braj Jan Man Sukhkari.mp3" },
  { title: "Radhe sarkar", file: "Radhe sarkar.mp3" },
  { title: "Runhara stotram", file: "Runhara stotram.mp3" },
  { title: "Samay_Samjhayega", file: "Samay_Samjhayega.mp3" },
  { title: "Shri hari stotram", file: "Shri hari stotram.mp3" },
  { title: "Shri Ram Janki", file: "Shri Ram Janki.mp3" },
  { title: "Shri_man_narayan_narayan", file: "Shri_man_narayan_narayan.mp3" },
  { title: "Shriman_Narayan_Narayan_Nara", file: "Shriman_Narayan_Narayan_Nara.mp3" },
  { title: "Tere naina", file: "Tere naina.mp3" },
  { title: "Teri Sharan", file: "Teri Sharan.mp3" },
  { title: "Tujhse Preet Lagi", file: "Tujhse Preet Lagi.mp3" },
  { title: "Tum prem ho", file: "Tum prem ho.mp3" },
  { title: "Vrindavan-Ke-Banke-Bihari", file: "Vrindavan-Ke-Banke-Bihari.mp3" },
  { title: "Vrindavan", file: "Vrindavan.mp3" },
  { title: "Ye dekho shyam", file: "Ye dekho shyam.mp3" }
];

const SPECIAL_COMPLIMENTS = [
  "Tumhari dressing sense bilkul model-level lagti hai—har look mein effortlessly grace dikhti hai.",
  "Tumhari ek alag hi 'apni pari' wali vibe hai jo aas-paas ka mahol hi halka kar deti hai.",
  "Itni sweethearted aur karunamayi ho ki har kisi ke liye dil mein soft corner apne aap ban jaata hai.",
  "Zameen se judi hui aur bilkul grounded—yeh baat tumhe sabse khaas banati hai.",
  "Ekdum cutiepie energy aur innocent smile—khud bhi samajhti ho ya sirf sabko impress karti ho?",
  "Tumhara style aur confidence dono itne balanced hain ki simple outfit bhi standout lagta hai.",
  "Dil ki saaf aur sabki parwah karne wali karunamayi nature tumhari asli pehchan hai.",
  "Kabhi kabhi lagta hai tum apni chhoti si duniya ki sabse pyaari pari ho.",
  "Model jaisi poise aur badi pyaari si muskaan—combo ekdum unbeatable hai.",
  "Har chhoti baat mein jo sweetness aur care dikhti hai, woh sach mein dil jeet leti hai.",
  "Grounded reh kar bhi itni bright vibe carry karna har kisi ke bas ki baat nahi.",
  "Tumhari dressing aur carry karne ka andaaz dono hi super classy hain.",
  "Sweethearted bhi, smart bhi, aur full cutiepie bhi—ek saath itni qualities kam hi milti hain.",
  "Karunamayi dil aur shant samajh tumhari sabse sundar taqat hai.",
  "Chahe simple ho ya festive look, 'apni pari' wali charm hamesha saath rehti hai."
];

const MIND_DIVERT_QUESTIONS = [
  "Agar abhi ek ghante ka free time mile toh sabse pehle kya karogi?",
  "Tumhara aaj ka sabse achha ya sukoon dene wala moment kaunsa tha?",
  "Jab thoda stress ya overthinking ho toh tumhe sabse zyada kya calm karta hai?",
  "Aaj ka favourite song ya bhajan kaunsa chal raha hai dil mein?",
  "Koi ek baat jo tum bina kisi filter ke share karna chaho?"
];

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildUniquePool(seeds, levelNum) {
  const requiredTotal = TARGET_QUESTIONS + BACKUP_QUESTIONS;
  const uniqueSeeds = seeds.slice(0, requiredTotal);
  const pool = uniqueSeeds.map((s, idx) => ({
    id: `L${levelNum}-Q${idx + 1}`,
    tag: `LEVEL ${levelNum} • ${s.topic}`,
    question: s.q,
    hint: s.hint,
    options: [...s.options],
    answer: s.a
  }));
  return shuffleArray(pool);
}

const LEVEL_SEEDS = {
  1: [
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'I am going to college today.'", hint: "Main ajj college ja riha/rahi haan.", options: ["ਮੈਂ ਅੱਜ ਕਾਲਜ ਜਾ ਰਿਹਾ ਹਾਂ।", "ਮੈਂ ਕੱਲ੍ਹ ਘਰ ਗਿਆ ਸੀ।", "ਅਸੀਂ ਬਾਜ਼ਾਰ ਜਾ ਰਹੇ ਹਾਂ।", "ਉਹ ਕਿਤਾਬ ਪੜ੍ਹ ਰਿਹਾ ਹੈ।"], a: "ਮੈਂ ਅੱਜ ਕਾਲਜ ਜਾ ਰਿਹਾ ਹਾਂ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਸੱਚ ਹਮੇਸ਼ਾ ਜਿੱਤਦਾ ਹੈ।'", hint: "Truth always wins.", options: ["Truth always wins", "Time never stops", "Rain falls heavily", "Friends help us"], a: "Truth always wins" },
    { topic: "AGGETAR (PREFIX)", q: "'ਵੈਰ' shabd de aage 'ਨਿਰ-' aggetar laa ke ki banega?", hint: "Nirvair", options: ["ਨਿਰਵੈਰ", "ਬੇਵੈਰ", "ਅਵੈਰ", "ਕੁਵੈਰ"], a: "ਨਿਰਵੈਰ" },
    { topic: "MUHAVRE", q: "'ਅੱਖਾਂ ਦਾ ਤਾਰਾ ਹੋਣਾ' muhavre da arth ki hai?", hint: "Bahut pyara hona", options: ["Bahut pyara hona", "Gussa aana", "Bhool jana", "So jana"], a: "Bahut pyara hona" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'Please drink some water.'", hint: "Kirpa karke thoda paani pi lo.", options: ["ਕਿਰਪਾ ਕਰਕੇ ਥੋੜ੍ਹਾ ਪਾਣੀ ਪੀ ਲਓ।", "ਕਿਰਪਾ ਕਰਕੇ ਦਰਵਾਜ਼ਾ ਖੋਲ੍ਹੋ।", "ਅੱਜ ਬਹੁਤ ਗਰਮੀ ਹੈ।", "ਮੈਂ ਖਾਣਾ ਖਾ ਲਿਆ ਹੈ।"], a: "ਕਿਰਪਾ ਕਰਕੇ ਥੋੜ੍ਹਾ ਪਾਣੀ ਪੀ ਲਓ" },
    { topic: "AGGETAR (PREFIX)", q: "'ਗਿਆਨ' shabd de aage 'ਅ-' aggetar laa ke naya shabd daso.", hint: "Agian", options: ["ਅਗਿਆਨ", "ਸੁਗਿਆਨ", "ਗਿਆਨੀ", "ਵਿਗਿਆਨ"], a: "ਅਗਿਆਨ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਮੈਂ ਕਿਤਾਬ ਪੜ੍ਹ ਰਿਹਾ ਹਾਂ।'", hint: "I am reading a book.", options: ["I am reading a book", "I am writing a letter", "I am sleeping now", "I am cooking food"], a: "I am reading a book" },
    { topic: "MUHAVRE", q: "'ਈਦ ਦਾ ਚੰਨ ਹੋਣਾ' muhavre da ki matlab hai?", hint: "Bahut time baad dikhna", options: ["Bahut time baad dikhna", "Roz milna", "Naraz hona", "Hasna"], a: "Bahut time baad dikhna" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'Good morning, how are you?'", hint: "Sat Sri Akal, tussi kiven ho?", options: ["ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ, ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ?", "ਸ਼ੁੱਭ ਰਾਤ, ਫਿਰ ਮਿਲਾਂਗੇ।", "ਮੈਨੂੰ ਭੁੱਖ ਲੱਗੀ ਹੈ।", "ਦਰਵਾਜ਼ਾ ਬੰਦ ਕਰੋ।"], a: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ, ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ" },
    { topic: "AGGETAR (PREFIX)", q: "'ਸਹਾਰਾ' de aage 'ਬੇ-' aggetar laa ke ki banega?", hint: "Besahara", options: ["ਬੇਸਹਾਰਾ", "ਸੁਸਹਾਰਾ", "ਅਸਹਾਰਾ", "ਕੁਸਹਾਰਾ"], a: "ਬੇਸਹਾਰਾ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਅੱਜ ਮੌਸਮ ਬਹੁਤ ਸੁਹਾਵਣਾ ਹੈ।'", hint: "The weather is very pleasant today.", options: ["The weather is very pleasant today", "It is raining heavily", "The road is blocked", "My phone is off"], a: "The weather is very pleasant today" },
    { topic: "MUHAVRE", q: "'ਕੰਨ ਭਰਨਾ' muhavre da arth chuno.", hint: "Chugli karna ya galat bharna", options: ["Chugli karna ya galat bharna", "Dhyan naal sunna", "Gaana gaana", "Aaram karna"], a: "Chugli karna ya galat bharna" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'She is smiling happily.'", hint: "Oh khushi naal muskura rahi hai.", options: ["ਉਹ ਖੁਸ਼ੀ ਨਾਲ ਮੁਸਕੁਰਾ ਰਹੀ ਹੈ।", "ਉਹ ਗੁੱਸੇ ਵਿੱਚ ਹੈ।", "ਉਹ ਸੌਂ ਰਹੀ ਹੈ।", "ਉਹ ਬਾਹਰ ਗਈ ਹੈ।"], a: "ਉਹ ਖੁਸ਼ੀ ਨਾਲ ਮੁਸਕੁਰਾ ਰਹੀ ਹੈ" },
    { topic: "AGGETAR (PREFIX)", q: "'ਫ਼ਾਇਦਾ' de aage 'ਬੇ-' aggetar lagaun te ki banega?", hint: "Befaida", options: ["ਬੇਫ਼ਾਇਦਾ", "ਸੁਫ਼ਾਇਦਾ", "ਅਫ਼ਾਇਦਾ", "ਨਿਰਫ਼ਾਇਦਾ"], a: "ਬੇਫ਼ਾਇਦਾ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਅਸੀਂ ਸ਼ਾਮ ਨੂੰ ਸੈਰ ਕਰਦੇ ਹਾਂ।'", hint: "We take a walk in the evening.", options: ["We take a walk in the evening", "We study at midnight", "We travel by train", "We buy new shoes"], a: "We take a walk in the evening" },
    { topic: "MUHAVRE", q: "'ਘਿਓ ਦੇ ਦੀਵੇ ਬਾਲਣਾ' da matlab daso.", hint: "Bahut khushi manana", options: ["Bahut khushi manana", "Paise kharch na karna", "Darr lagna", "Jhagda karna"], a: "Bahut khushi manana" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'Please open the window.'", hint: "Kirpa karke khidki khol do.", options: ["ਕਿਰਪਾ ਕਰਕੇ ਖਿੜਕੀ ਖੋਲ੍ਹ ਦਿਓ।", "ਕਿਰਪਾ ਕਰਕੇ ਬੱਤੀ ਬੁਝਾ ਦਿਓ।", "ਕਿਰਪਾ ਕਰਕੇ ਬੈਠ ਜਾਓ।", "ਕਿਰਪਾ ਕਰਕੇ ਉਡੀਕ ਕਰੋ।"], a: "ਕਿਰਪਾ ਕਰਕੇ ਖਿੜਕੀ ਖੋਲ੍ਹ ਦਿਓ" },
    { topic: "AGGETAR (PREFIX)", q: "'ਕਸੂਰ' de aage 'ਬੇ-' aggetar laa ke ki banega?", hint: "Bekasoor", options: ["ਬੇਕਸੂਰ", "ਕੁਸੂਰਵਾਰ", "ਸੁਕਸੂਰ", "ਅਕਸੂਰ"], a: "ਬੇਕਸੂਰ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਮੈਂ ਚਾਹ ਪੀ ਰਿਹਾ ਹਾਂ।'", hint: "I am drinking tea.", options: ["I am drinking tea", "I am eating rice", "I am driving a car", "I am opening the door"], a: "I am drinking tea" },
    { topic: "MUHAVRE", q: "'ਦੰਦ ਖੱਟੇ ਕਰਨਾ' muhavre da arth ki hai?", hint: "Hara dena", options: ["Hara dena", "Dant saaf karna", "Mithai khana", "Chup rehna"], a: "Hara dena" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'We are listening to music.'", hint: "Assi sangeet sun rahe haan.", options: ["ਅਸੀਂ ਸੰਗੀਤ ਸੁਣ ਰਹੇ ਹਾਂ।", "ਅਸੀਂ ਫ਼ਿਲਮ ਦੇਖ ਰਹੇ ਹਾਂ।", "ਅਸੀਂ ਚਿੱਠੀ ਲਿਖ ਰਹੇ ਹਾਂ।", "ਅਸੀਂ ਖੇਡ ਰਹੇ ਹਾਂ।"], a: "ਅਸੀਂ ਸੰਗੀਤ ਸੁਣ ਰਹੇ ਹਾਂ" },
    { topic: "AGGETAR (PREFIX)", q: "'ਸਮਝ' de aage 'ਨਾ-' aggetar laa ke ki banega?", hint: "Nasamajh", options: ["ਨਾਸਮਝ", "ਸਮਝਦਾਰ", "ਸੁਸਮਝ", "ਅਸਮਝ"], a: "ਨਾਸਮਝ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਉਹ ਘਰ ਜਾ ਰਿਹਾ ਹੈ।'", hint: "He is going home.", options: ["He is going home", "He is coming here", "He is singing a song", "He is reading a map"], a: "He is going home" },
    { topic: "MUHAVRE", q: "'ਲਾਲ ਪੀਲਾ ਹੋਣਾ' da ki matlab hai?", hint: "Bahut gussa aana", options: ["Bahut gussa aana", "Rang badalna", "Sharmauna", "Thak jana"], a: "Bahut gussa aana" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'Thank you very much.'", hint: "Tuhada bahut-bahut dhannwad.", options: ["ਤੁਹਾਡਾ ਬਹੁਤ-ਬਹੁਤ ਧੰਨਵਾਦ।", "ਤੁਹਾਡਾ ਨਾਮ ਕੀ ਹੈ?", "ਤੁਸੀਂ ਕਿੱਥੇ ਰਹਿੰਦੇ ਹੋ?", "ਕਿਰਪਾ ਕਰਕੇ ਅੰਦਰ ਆਓ।"], a: "ਤੁਹਾਡਾ ਬਹੁਤ-ਬਹੁਤ ਧੰਨਵਾਦ" },
    { topic: "AGGETAR (PREFIX)", q: "'ਮੌਕਾ' de aage 'ਬੇ-' aggetar laa ke ki banega?", hint: "Bemauka", options: ["ਬੇਮੌਕਾ", "ਸੁਮੌਕਾ", "ਅਮੌਕਾ", "ਕੁਮੌਕਾ"], a: "ਬੇਮੌਕਾ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਮੈਂ ਆਪਣਾ ਕੰਮ ਪੂਰਾ ਕਰ ਲਿਆ ਹੈ।'", hint: "I have completed my work.", options: ["I have completed my work", "I have lost my bag", "I am starting my class", "I am washing my hands"], a: "I have completed my work" },
    { topic: "MUHAVRE", q: "'ਹੱਥ ਪੈਰ ਫੁੱਲਣਾ' muhavre da arth daso.", hint: "Ghabra jana", options: ["Ghabra jana", "Daudna", "Khush hona", "Nachna"], a: "Ghabra jana" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'Keep smiling always.'", hint: "Hamesha muskuraunde raho.", options: ["ਹਮੇਸ਼ਾ ਮੁਸਕੁਰਾਉਂਦੇ ਰਹੋ।", "ਹਮੇਸ਼ਾ ਚੁੱਪ ਰਹੋ।", "ਹਮੇਸ਼ਾ ਜਾਗਦੇ ਰਹੋ।", "ਹਮੇਸ਼ਾ ਤਿਆਰ ਰਹੋ।"], a: "ਹਮੇਸ਼ਾ ਮੁਸਕੁਰਾਉਂਦੇ ਰਹੋ" },
    { topic: "AGGETAR (PREFIX)", q: "'ਇਨਸਾਫ਼' de aage 'ਬੇ-' aggetar laa ke ki banega?", hint: "Beinsafi", options: ["ਬੇਇਨਸਾਫ਼ੀ", "ਸੁਇਨਸਾਫ਼", "ਇਨਸਾਫ਼ਪਸੰਦ", "ਅਇਨਸਾਫ਼"], a: "ਬੇਇਨਸਾਫ਼ੀ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਪਾਣੀ ਬਹੁਤ ਠੰਢਾ ਹੈ।'", hint: "The water is very cold.", options: ["The water is very cold", "The tea is very hot", "The sky is cloudy", "The room is small"], a: "The water is very cold" },
    { topic: "MUHAVRE", q: "'ਚਾਰ ਚੰਨ ਲਾਉਣਾ' da ki matlab hai?", hint: "Shaan ya khubsurti vadhauna", options: ["Shaan ya khubsurti vadhauna", "Paise bachana", "Darr bhagauna", "Galat bolna"], a: "Shaan ya khubsurti vadhauna" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'Sit down comfortably.'", hint: "Aaram naal baith jaao.", options: ["ਆਰਾਮ ਨਾਲ ਬੈਠ ਜਾਓ।", "ਛੇਤੀ ਖੜ੍ਹੇ ਹੋ ਜਾਓ।", "ਬਾਹਰ ਚਲੇ ਜਾਓ।", "ਪਿੱਛੇ ਮੁੜੋ।"], a: "ਆਰਾਮ ਨਾਲ ਬੈਠ ਜਾਓ" },
    { topic: "AGGETAR (PREFIX)", q: "'ਅਸਰ' de aage 'ਬੇ-' aggetar laa ke ki banega?", hint: "Beasar", options: ["ਬੇਅਸਰ", "ਸੁਅਸਰ", "ਅਸਰਦਾਰ", "ਕੁਅਸਰ"], a: "ਬੇਅਸਰ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਅਸੀਂ ਦੋਸਤ ਹਾਂ।'", hint: "We are friends.", options: ["We are friends", "We are late", "We are hungry", "We are tired"], a: "We are friends" },
    { topic: "MUHAVRE", q: "'ਅੱਖਾਂ ਵਿੱਚ ਰੜਕਣਾ' muhavre da arth ki hai?", hint: "Bura lagna ya chubhna", options: ["Bura lagna ya chubhna", "Bahut pyara lagna", "Neend aana", "Safai karna"], a: "Bura lagna ya chubhna" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'Don't worry at all.'", hint: "Bilkul fikar na karo.", options: ["ਬਿਲਕੁਲ ਫ਼ਿਕਰ ਨਾ ਕਰੋ।", "ਬਹੁਤ ਜਲਦੀ ਕਰੋ।", "ਅੰਦਰ ਨਾ ਜਾਓ।", "ਸ਼ੋਰ ਨਾ ਪਾਓ।"], a: "ਬਿਲਕੁਲ ਫ਼ਿਕਰ ਨਾ ਕਰੋ" },
    { topic: "AGGETAR (PREFIX)", q: "'ਸਬਰ' de aage 'ਬੇ-' aggetar laa ke ki banega?", hint: "Besabar", options: ["ਬੇਸਬਰ", "ਸਬੂਤ", "ਸੁਸਬਰ", "ਅਸਬਰ"], a: "ਬੇਸਬਰ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਤੁਸੀਂ ਬਹੁਤ ਚੰਗੇ ਹੋ।'", hint: "You are very nice.", options: ["You are very nice", "You are very far", "You are very busy", "You are very quiet"], a: "You are very nice" },
    { topic: "MUHAVRE", q: "'ਗੱਲਾਂ ਵਿੱਚ ਲਾਉਣਾ' da arth chuno.", hint: "Baatan vich uljhauna ya behlauna", options: ["Baatan vich uljhauna ya behlauna", "Gussa karna", "Bhool jana", "Rona"], a: "Baatan vich uljhauna ya behlauna" }
  ],

  2: [
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'Patience brings peace of mind.'", hint: "Sabr naal mann nu shanti mildi hai.", options: ["ਸਬਰ ਨਾਲ ਮਨ ਨੂੰ ਸ਼ਾਂਤੀ ਮਿਲਦੀ ਹੈ।", "ਗੁੱਸੇ ਨਾਲ ਕੰਮ ਵਿਗੜਦਾ ਹੈ।", "ਸਵੇਰੇ ਜਲਦੀ ਉੱਠਣਾ ਚਾਹੀਦਾ ਹੈ।", "ਸਫ਼ਰ ਲੰਬਾ ਹੈ।"], a: "ਸਬਰ ਨਾਲ ਮਨ ਨੂੰ ਸ਼ਾਂਤੀ ਮਿਲਦੀ ਹੈ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਮਿਹਨਤ ਕਦੇ ਬੇਕਾਰ ਨਹੀਂ ਜਾਂਦੀ।'", hint: "Hard work never goes in vain.", options: ["Hard work never goes in vain", "Silence is a good answer", "Winter comes every year", "We love music"], a: "Hard work never goes in vain" },
    { topic: "MUHAVRE", q: "'ਨੌਂ ਦੋ ਗਿਆਰਾਂ ਹੋਣਾ' da ki matlab hunda hai?", hint: "Bhaj jana", options: ["Bhaj jana", "Bahut khush hona", "Aaram karna", "Jhooth bolna"], a: "Bhaj jana" },
    { topic: "AGGETAR (PREFIX)", q: "'ਡਰ' de aage 'ਨਿਰ-' aggetar lagaun te ki banega?", hint: "Nirdar", options: ["ਨਿਰਡਰ", "ਡਰਪੋਕ", "ਬੇਡਰ", "ਅਡਰ"], a: "ਨਿਰਡਰ" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'Take a deep breath and relax.'", hint: "Ik gehra saans lo te aaram karo.", options: ["ਇੱਕ ਡੂੰਘਾ ਸਾਹ ਲਓ ਤੇ ਆਰਾਮ ਕਰੋ।", "ਤੇਜ਼-ਤੇਜ਼ ਦੌੜੋ।", "ਕਿਤਾਬ ਬੰਦ ਕਰ ਦਿਓ।", "ਕੱਲ੍ਹ ਮਿਲਦੇ ਹਾਂ।"], a: "ਇੱਕ ਡੂੰਘਾ ਸਾਹ ਲਓ ਤੇ ਆਰਾਮ ਕਰੋ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਸੱਚ ਬੋਲਣਾ ਸਭ ਤੋਂ ਚੰਗਾ ਹੈ।'", hint: "Speaking the truth is best.", options: ["Speaking the truth is best", "Running fast is easy", "Sleeping late is healthy", "Forgetting is simple"], a: "Speaking the truth is best" },
    { topic: "MUHAVRE", q: "'ਉਂਗਲਾਂ 'ਤੇ ਨਚਾਉਣਾ' muhavre da arth ki hai?", hint: "Apne ishaare te chalauna", options: ["Apne ishaare te chalauna", "Nachna sikhana", "Ginti karna", "Chup karwana"], a: "Apne ishaare te chalauna" },
    { topic: "AGGETAR (PREFIX)", q: "'ਦੋਸ਼' de aage 'ਨਿਰ-' aggetar laa ke ki banega?", hint: "Nirdosh", options: ["ਨਿਰਦੋਸ਼", "ਦੋਸ਼ੀ", "ਬੇਦੋਸ਼", "ਕੁਦੋਸ਼"], a: "ਨਿਰਦੋਸ਼" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'Success comes with practice.'", hint: "Abhyaas naal safalta mildi hai.", options: ["ਅਭਿਆਸ ਨਾਲ ਸਫ਼ਲਤਾ ਮਿਲਦੀ ਹੈ।", "ਅਭਿਆਸ ਨਾਲ ਨੁਕਸਾਨ ਹੁੰਦਾ ਹੈ।", "ਅਭਿਆਸ ਜ਼ਰੂਰੀ ਨਹੀਂ ਹੈ।", "ਅਭਿਆਸ ਮੁਸ਼ਕਿਲ ਹੈ।"], a: "ਅਭਿਆਸ ਨਾਲ ਸਫ਼ਲਤਾ ਮਿਲਦੀ ਹੈ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਸਮਾਂ ਕੀਮਤੀ ਹੁੰਦਾ ਹੈ।'", hint: "Time is precious.", options: ["Time is precious", "Time is slow", "Time is loud", "Time is heavy"], a: "Time is precious" },
    { topic: "MUHAVRE", q: "'ਅੱਖਾਂ ਮੀਟ ਲੈਣਾ' da ki matlab hai?", hint: "Ankh band karna ya nazarandaz karna", options: ["Ankh band karna ya nazarandaz karna", "Bahut hasna", "Daudna", "Likhna"], a: "Ankh band karna ya nazarandaz karna" },
    { topic: "AGGETAR (PREFIX)", q: "'ਮੁੱਲ' de aage 'ਅ-' aggetar laa ke ki banega?", hint: "Anmul", options: ["ਅਣਮੁੱਲ", "ਸੁਮੁੱਲ", "ਮੁੱਲਵਾਨ", "ਬੇਮੁੱਲ"], a: "ਅਣਮੁੱਲ" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'Listen carefully before answering.'", hint: "Jawab den ton pehlan dhyan naal suno.", options: ["ਜਵਾਬ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਧਿਆਨ ਨਾਲ ਸੁਣੋ।", "ਬਿਨਾਂ ਸੁਣੇ ਬੋਲ ਦਿਓ।", "ਕਿਤਾਬ ਚੁੱਕ ਲਓ।", "ਦਰਵਾਜ਼ਾ ਬੰਦ ਕਰੋ।"], a: "ਜਵਾਬ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਧਿਆਨ ਨਾਲ ਸੁਣੋ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਪਿਆਰ ਨਾਲ ਹਰ ਗੱਲ ਬਣਦੀ ਹੈ।'", hint: "Everything works out with love.", options: ["Everything works out with love", "Anger solves every problem", "Noise brings peace", "Haste makes waste"], a: "Everything works out with love" },
    { topic: "MUHAVRE", q: "'ਸਿਰ ਚੁੱਕਣਾ' muhavre da arth daso.", hint: "Himmat ya aawaz uthauna", options: ["Himmat ya aawaz uthauna", "So jana", "Bhool jana", "Rona"], a: "Himmat ya aawaz uthauna" },
    { topic: "AGGETAR (PREFIX)", q: "'ਪੜ੍ਹ' de aage 'ਅ-' aggetar laa ke ki banega?", hint: "Anpadh", options: ["ਅਨਪੜ੍ਹ", "ਪੜ੍ਹਿਆ", "ਸੁਪੜ੍ਹ", "ਬੇਪੜ੍ਹ"], a: "ਅਨਪੜ੍ਹ" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'Kindness costs nothing.'", hint: "Daya da koi mull nahi lagda.", options: ["ਦਇਆ ਦਾ ਕੋਈ ਮੁੱਲ ਨਹੀਂ ਲੱਗਦਾ।", "ਦਇਆ ਬਹੁਤ ਮਹਿੰਗੀ ਹੈ।", "ਦਇਆ ਬੇਕਾਰ ਹੈ।", "ਦਇਆ ਮੁਸ਼ਕਿਲ ਹੈ।"], a: "ਦਇਆ ਦਾ ਕੋਈ ਮੁੱਲ ਨਹੀਂ ਲੱਗਦਾ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਚੰਗੀ ਸੰਗਤ ਚੰਗੇ ਗੁਣ ਦਿੰਦੀ ਹੈ।'", hint: "Good company gives good qualities.", options: ["Good company gives good qualities", "Bad weather brings rain", "Long walks cause pain", "Loud music wakes neighbors"], a: "Good company gives good qualities" },
    { topic: "MUHAVRE", q: "'ਪੱਲੇ ਬੰਨ੍ਹਣਾ' da ki matlab hai?", hint: "Pakk tarah yaad rakhna", options: ["Pakk tarah yaad rakhna", "Kuch sutta marna", "Bistar lagana", "Chhod dena"], a: "Pakk tarah yaad rakhna" },
    { topic: "AGGETAR (PREFIX)", q: "'ਹੋਸ਼' de aage 'ਬੇ-' aggetar laa ke ki banega?", hint: "Behosh", options: ["ਬੇਹੋਸ਼", "ਹੋਸ਼ਮੰਦ", "ਸੁਹੋਸ਼", "ਅਹੋਸ਼"], a: "ਬੇਹੋਸ਼" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'Believe in yourself.'", hint: "Apne aap te vishwas rakho.", options: ["ਆਪਣੇ ਆਪ 'ਤੇ ਵਿਸ਼ਵਾਸ ਰੱਖੋ।", "ਕਿਸੇ 'ਤੇ ਵਿਸ਼ਵਾਸ ਨਾ ਕਰੋ।", "ਹਾਰ ਮੰਨ ਲਓ।", "ਪਿੱਛੇ ਹਟ ਜਾਓ।"], a: "ਆਪਣੇ ਆਪ 'ਤੇ ਵਿਸ਼ਵਾਸ ਰੱਖੋ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਸਬਰ ਦਾ ਫਲ ਮਿੱਠਾ ਹੁੰਦਾ ਹੈ।'", hint: "The fruit of patience is sweet.", options: ["The fruit of patience is sweet", "The fruit of anger is sweet", "The fruit of haste is sweet", "The fruit of fear is sweet"], a: "The fruit of patience is sweet" },
    { topic: "MUHAVRE", q: "'ਮੂੰਹ ਲਟਕਾਉਣਾ' muhavre da arth ki hai?", hint: "Udaas ya naraz dikhna", options: ["Udaas ya naraz dikhna", "Bahut khush hona", "Gana gaana", "Daudna"], a: "Udaas ya naraz dikhna" },
    { topic: "AGGETAR (PREFIX)", q: "'ਕਦਰ' de aage 'ਬੇ-' aggetar laa ke ki banega?", hint: "Bekadar", options: ["ਬੇਕਦਰ", "ਕਦਰਦਾਨ", "ਸੁਕਦਰ", "ਅਕਦਰ"], a: "ਬੇਕਦਰ" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'Every day is a new start.'", hint: "Har din ik nayi shuruat hundi hai.", options: ["ਹਰ ਦਿਨ ਇੱਕ ਨਵੀਂ ਸ਼ੁਰੂਆਤ ਹੁੰਦੀ ਹੈ।", "ਹਰ ਦਿਨ ਇੱਕੋ ਜਿਹਾ ਹੁੰਦਾ ਹੈ।", "ਕੋਈ ਨਵਾਂ ਦਿਨ ਨਹੀਂ ਹੁੰਦਾ।", "ਦਿਨ ਖ਼ਤਮ ਹੋ ਜਾਂਦਾ ਹੈ।"], a: "ਹਰ ਦਿਨ ਇੱਕ ਨਵੀਂ ਸ਼ੁਰੂਆਤ ਹੁੰਦੀ ਹੈ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਮਦਦ ਕਰਨਾ ਨੇਕ ਕੰਮ ਹੈ।'", hint: "Helping is a noble deed.", options: ["Helping is a noble deed", "Arguing is a noble deed", "Ignoring is a noble deed", "Hiding is a noble deed"], a: "Helping is a noble deed" },
    { topic: "MUHAVRE", q: "'ਅੱਖਾਂ ਖੁੱਲ੍ਹਣਾ' da ki matlab hai?", hint: "Asliyat samajh aana", options: ["Asliyat samajh aana", "So ke uthna", "Rona", "Bhool jana"], a: "Asliyat samajh aana" },
    { topic: "AGGETAR (PREFIX)", q: "'ਕਾਨੂੰਨ' de aage 'ਗ਼ੈਰ-' aggetar laa ke ki banega?", hint: "Gairkanooni", options: ["ਗ਼ੈਰਕਾਨੂੰਨੀ", "ਕਾਨੂੰਨੀ", "ਸੁਕਾਨੂੰਨੀ", "ਬੇਕਾਨੂੰਨੀ"], a: "ਗ਼ੈਰਕਾਨੂੰਨੀ" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'Stay calm in tough times.'", hint: "Aukhe vele vich shant raho.", options: ["ਔਖੇ ਵੇਲੇ ਵਿੱਚ ਸ਼ਾਂਤ ਰਹੋ।", "ਔਖੇ ਵੇਲੇ ਵਿੱਚ ਘਬਰਾ ਜਾਓ।", "ਔਖੇ ਵੇਲੇ ਵਿੱਚ ਭੱਜ ਜਾਓ।", "ਔਖੇ ਵੇਲੇ ਵਿੱਚ ਸੌਂ ਜਾਓ।"], a: "ਔਖੇ ਵੇਲੇ ਵਿੱਚ ਸ਼ਾਂਤ ਰਹੋ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਖੁਸ਼ੀ ਵੰਡਣ ਨਾਲ ਵਧਦੀ ਹੈ।'", hint: "Happiness grows by sharing.", options: ["Happiness grows by sharing", "Happiness ends by sharing", "Happiness hides by sharing", "Happiness fades by sharing"], a: "Happiness grows by sharing" },
    { topic: "MUHAVRE", q: "'ਦਿਲ ਜਿੱਤਣਾ' muhavre da arth daso.", hint: "Pyar ya vishwas naal man moh lena", options: ["Pyar ya vishwas naal man moh lena", "Ladai karna", "Darr bhagauna", "Bhool jana"], a: "Pyar ya vishwas naal man moh lena" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'Read good books daily.'", hint: "Roz changiyan kitaban padho.", options: ["ਰੋਜ਼ ਚੰਗੀਆਂ ਕਿਤਾਬਾਂ ਪੜ੍ਹੋ।", "ਰੋਜ਼ ਝੂਠ ਬੋਲੋ।", "ਰੋਜ਼ ਲੜਾਈ ਕਰੋ।", "ਰੋਜ਼ ਦੇਰ ਨਾਲ ਉੱਠੋ।"], a: "ਰੋਜ਼ ਚੰਗੀਆਂ ਕਿਤਾਬਾਂ ਪੜ੍ਹੋ" },
    { topic: "AGGETAR (PREFIX)", q: "'ਸਹਿਮਤ' de aage 'ਅ-' aggetar laa ke ki banega?", hint: "Asehmat", options: ["ਅਸਹਿਮਤ", "ਸਹਿਮਤ", "ਸੁਸਹਿਮਤ", "ਬੇਸਹਿਮਤ"], a: "ਅਸਹਿਮਤ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਸੱਚਾਈ ਕਦੇ ਛੁਪਦੀ ਨਹੀਂ।'", hint: "Truth never stays hidden.", options: ["Truth never stays hidden", "Truth always stays hidden", "Truth never matters", "Truth is always loud"], a: "Truth never stays hidden" },
    { topic: "MUHAVRE", q: "'ਹੱਥ ਵੰਡਾਉਣਾ' da ki matlab hai?", hint: "Kamm vich madad karna", options: ["Kamm vich madad karna", "Hath dhona", "Chhod jana", "Gussa karna"], a: "Kamm vich madad karna" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'Speak softly and politely.'", hint: "Naram te tameez naal bolo.", options: ["ਨਰਮ ਅਤੇ ਤਮੀਜ਼ ਨਾਲ ਬੋਲੋ।", "ਜ਼ੋਰ-ਜ਼ੋਰ ਨਾਲ ਚੀਕੋ।", "ਬਿਲਕੁਲ ਨਾ ਬੋਲੋ।", "ਗੁੱਸੇ ਵਿੱਚ ਬੋਲੋ।"], a: "ਨਰਮ ਅਤੇ ਤਮੀਜ਼ ਨਾਲ ਬੋਲੋ" },
    { topic: "AGGETAR (PREFIX)", q: "'ਆਸ' de aage 'ਨਾ-' aggetar laa ke ki banega?", hint: "Naaas", options: ["ਨਾਆਸ", "ਆਸਵੰਦ", "ਸੁਆਸ", "ਬੇਆਸ"], a: "ਨਾਆਸ" },
    { topic: "PUNJABI → ENG SENTENCE", q: "Translate into English: 'ਮਿਹਨਤ ਰੰਗ ਲਿਆਉਂਦੀ ਹੈ।'", hint: "Hard work pays off.", options: ["Hard work pays off", "Hard work brings loss", "Hard work is useless", "Hard work stops growth"], a: "Hard work pays off" },
    { topic: "MUHAVRE", q: "'ਅੱਖਾਂ ਦਾ ਪਾਣੀ ਮਰ ਜਾਣਾ' da arth ki hai?", hint: "Sharam khatam ho jana", options: ["Sharam khatam ho jana", "Rona aana", "Paani peena", "Khush hona"], a: "Sharam khatam ho jana" },
    { topic: "ENG → PUNJABI SENTENCE", q: "Translate into Punjabi: 'We respect our elders.'", hint: "Assi apne vaddeyan da satkar karde haan.", options: ["ਅਸੀਂ ਆਪਣੇ ਵੱਡਿਆਂ ਦਾ ਸਤਿਕਾਰ ਕਰਦੇ ਹਾਂ।", "ਅਸੀਂ ਕਿਸੇ ਦਾ ਸਤਿਕਾਰ ਨਹੀਂ ਕਰਦੇ।", "ਅਸੀਂ ਘਰ ਨਹੀਂ ਜਾਂਦੇ।", "ਅਸੀਂ ਪੜ੍ਹਾਈ ਨਹੀਂ ਕਰਦੇ।"], a: "ਅਸੀਂ ਆਪਣੇ ਵੱਡਿਆਂ ਦਾ ਸਤਿਕਾਰ ਕਰਦੇ ਹਾਂ" }
  ],

  3: [
    { topic: "KBC • MUHAVRE", q: "'ਅਸਮਾਨ ਸਿਰ 'ਤੇ ਚੁੱਕਣਾ' muhavre da sahi arth chuno.", hint: "Bahut shor pauna ya zidd karna", options: ["Bahut shor pauna ya zidd karna", "Chupchaap baith jana", "Neend aana", "Safar karna"], a: "Bahut shor pauna ya zidd karna" },
    { topic: "KBC • ENG → PUNJABI", q: "Translate into Punjabi: 'Every cloud has a silver lining.'", hint: "Har mushkil de pichhe ummeed di kiran hundi hai.", options: ["ਹਰ ਮੁਸ਼ਕਿਲ ਦੇ ਪਿੱਛੇ ਉਮੀਦ ਦੀ ਕਿਰਨ ਹੁੰਦੀ ਹੈ।", "ਅੱਜ ਮੀਂਹ ਪੈਣ ਵਾਲਾ ਹੈ।", "ਰਾਤ ਬਹੁਤ ਹਨੇਰੀ ਹੈ।", "ਸਮਾਂ ਤੇਜ਼ੀ ਨਾਲ ਲੰਘਦਾ ਹੈ।"], a: "ਹਰ ਮੁਸ਼ਕਿਲ ਦੇ ਪਿੱਛੇ ਉਮੀਦ ਦੀ ਕਿਰਨ ਹੁੰਦੀ ਹੈ" },
    { topic: "KBC • PUNJABI → ENG", q: "Translate into English: 'ਜਿੱਥੇ ਚਾਹ ਉੱਥੇ ਰਾਹ।'", hint: "Where there is a will, there is a way.", options: ["Where there is a will, there is a way", "Practice makes a man perfect", "Honesty is the best policy", "Knowledge is power"], a: "Where there is a will, there is a way" },
    { topic: "KBC • MUHAVRE", q: "'ਹੱਥ ਮਲਣਾ' muhavre da ki matlab hai?", hint: "Pachhtana", options: ["Pachhtana", "Jeet hasil karna", "Dawat dena", "Muskurana"], a: "Pachhtana" },
    { topic: "KBC • AGGETAR", q: "'ਸੰਭਵ' de aage 'ਅ-' aggetar laa ke ki banega?", hint: "Asambhav", options: ["ਅਸੰਭਵ", "ਸੁਸੰਭਵ", "ਬੇਸੰਭਵ", "ਕੁਸੰਭਵ"], a: "ਅਸੰਭਵ" },
    { topic: "KBC • ENG → PUNJABI", q: "Translate into Punjabi: 'Actions speak louder than words.'", hint: "Kamm bolan naalon zyada asar karda hai.", options: ["ਕੰਮ ਬੋਲਣ ਨਾਲੋਂ ਵੱਧ ਅਸਰ ਕਰਦਾ ਹੈ।", "ਸ਼ਬਦ ਸਭ ਕੁਝ ਹਨ।", "ਬੋਲਣਾ ਬੰਦ ਕਰ ਦਿਓ।", "ਕੰਮ ਕਦੇ ਨਾ ਕਰੋ।"], a: "ਕੰਮ ਬੋਲਣ ਨਾਲੋਂ ਵੱਧ ਅਸਰ ਕਰਦਾ ਹੈ" },
    { topic: "KBC • PUNJABI → ENG", q: "Translate into English: 'ਆਪਣੀ ਕਦਰ ਆਪ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ।'", hint: "One should value oneself.", options: ["One should value oneself", "One should blame others", "One should stay silent", "One should travel far"], a: "One should value oneself" },
    { topic: "KBC • MUHAVRE", q: "'ਖੂਨ ਪਸੀਨਾ ਇੱਕ ਕਰਨਾ' da ki matlab hai?", hint: "Bahut sakht mehnat karna", options: ["Bahut sakht mehnat karna", "Paise udaana", "So jana", "Jhagda karna"], a: "Bahut sakht mehnat karna" },
    { topic: "KBC • AGGETAR", q: "'ਸੰਤੁਸ਼ਟ' de aage 'ਅ-' aggetar laa ke ki banega?", hint: "Asantusht", options: ["ਅਸੰਤੁਸ਼ਟ", "ਸੰਤੁਸ਼ਟੀ", "ਸੁਸੰਤੁਸ਼ਟ", "ਬੇਸੰਤੁਸ਼ਟ"], a: "ਅਸੰਤੁਸ਼ਟ" },
    { topic: "KBC • ENG → PUNJABI", q: "Translate into Punjabi: 'Gratitude changes perspective.'", hint: "Shukrana karan naal nazariya badal jaanda hai.", options: ["ਸ਼ੁਕਰਾਨਾ ਕਰਨ ਨਾਲ ਨਜ਼ਰੀਆ ਬਦਲ ਜਾਂਦਾ ਹੈ।", "ਸ਼ੁਕਰਾਨਾ ਕਰਨ ਨਾਲ ਨੁਕਸਾਨ ਹੁੰਦਾ ਹੈ।", "ਨਜ਼ਰੀਆ ਕਦੇ ਨਹੀਂ ਬਦਲਦਾ।", "ਸ਼ੁਕਰਾਨਾ ਜ਼ਰੂਰੀ ਨਹੀਂ।"], a: "ਸ਼ੁਕਰਾਨਾ ਕਰਨ ਨਾਲ ਨਜ਼ਰੀਆ ਬਦਲ ਜਾਂਦਾ ਹੈ" },
    { topic: "KBC • PUNJABI → ENG", q: "Translate into English: 'ਸੱਚੇ ਮਿੱਤਰ ਮੁਸ਼ਕਿਲ ਵਿੱਚ ਕੰਮ ਆਉਂਦੇ ਹਨ।'", hint: "True friends help in trouble.", options: ["True friends help in trouble", "False friends stay forever", "Friends never meet", "Friends always argue"], a: "True friends help in trouble" },
    { topic: "KBC • MUHAVRE", q: "'ਅੱਖਾਂ ਵਿੱਚ ਧੂੜ ਪਾਉਣਾ' muhavre da arth ki hai?", hint: "Dhokha dena", options: ["Dhokha dena", "Safai karna", "Pyar karna", "Hasna"], a: "Dhokha dena" },
    { topic: "KBC • AGGETAR", q: "'ਮਨ' de aage 'ਬੇ-' aggetar laa ke ki banega?", hint: "Beman", options: ["ਬੇਮਨ", "ਮਨਮੋਹਕ", "ਸੁਮਨ", "ਅਮਨ"], a: "ਬੇਮਨ" },
    { topic: "KBC • ENG → PUNJABI", q: "Translate into Punjabi: 'Consistency beats intensity.'", hint: "Lagaatar mehnat vadh natija dindi hai.", options: ["ਲਗਾਤਾਰ ਮਿਹਨਤ ਵੱਧ ਨਤੀਜਾ ਦਿੰਦੀ ਹੈ।", "ਇੱਕ ਦਿਨ ਦੀ ਮਿਹਨਤ ਕਾਫ਼ੀ ਹੈ।", "ਮਿਹਨਤ ਤੋਂ ਬਿਨਾਂ ਜਿੱਤ ਮਿਲਦੀ ਹੈ।", "ਲਗਾਤਾਰ ਕੰਮ ਨਾ ਕਰੋ।"], a: "ਲਗਾਤਾਰ ਮਿਹਨਤ ਵੱਧ ਨਤੀਜਾ ਦਿੰਦੀ ਹੈ" },
    { topic: "KBC • PUNJABI → ENG", q: "Translate into English: 'ਗਿਆਨ ਸਭ ਤੋਂ ਵੱਡੀ ਦੌਲਤ ਹੈ।'", hint: "Knowledge is the greatest wealth.", options: ["Knowledge is the greatest wealth", "Gold is the only wealth", "Wealth is temporary", "Books are heavy"], a: "Knowledge is the greatest wealth" },
    { topic: "KBC • MUHAVRE", q: "'ਕੰਨ 'ਤੇ ਜੂੰ ਨਾ ਸਰਕਣਾ' da ki matlab hai?", hint: "Koi asar na hona", options: ["Koi asar na hona", "Bahut gussa aana", "Bhaj jana", "Rona"], a: "Koi asar na hona" },
    { topic: "KBC • AGGETAR", q: "'ਇੱਜ਼ਤ' de aage 'ਬੇ-' aggetar laa ke ki banega?", hint: "Beizzati", options: ["ਬੇਇੱਜ਼ਤੀ", "ਇੱਜ਼ਤਦਾਰ", "ਸੁਇੱਜ਼ਤ", "ਅਇੱਜ਼ਤ"], a: "ਬੇਇੱਜ਼ਤੀ" },
    { topic: "KBC • ENG → PUNJABI", q: "Translate into Punjabi: 'Peace begins with a smile.'", hint: "Shanti ik muskaan naal shuru hundi hai.", options: ["ਸ਼ਾਂਤੀ ਇੱਕ ਮੁਸਕਾਨ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ।", "ਸ਼ਾਂਤੀ ਸ਼ੋਰ ਨਾਲ ਆਉਂਦੀ ਹੈ।", "ਮੁਸਕਾਨ ਜ਼ਰੂਰੀ ਨਹੀਂ ਹੈ।", "ਸ਼ਾਂਤੀ ਮੁਸ਼ਕਿਲ ਹੈ।"], a: "ਸ਼ਾਂਤੀ ਇੱਕ ਮੁਸਕਾਨ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ" },
    { topic: "KBC • PUNJABI → ENG", q: "Translate into English: 'ਆਪਣੇ ਆਪ ਨੂੰ ਪਛਾਣੋ।'", hint: "Know yourself.", options: ["Know yourself", "Forget yourself", "Hide yourself", "Blame yourself"], a: "Know yourself" },
    { topic: "KBC • MUHAVRE", q: "'ਹਵਾ ਨਾਲ ਗੱਲਾਂ ਕਰਨਾ' muhavre da arth daso.", hint: "Bahut tez bhagna ya chalna", options: ["Bahut tez bhagna ya chalna", "Hawa vich udna", "Chup rehna", "So jana"], a: "Bahut tez bhagna ya chalna" },
    { topic: "KBC • AGGETAR", q: "'ਸਬਰ' de aage 'ਅ-' aggetar laa ke ki banega?", hint: "Asabar", options: ["ਅਸਬਰ", "ਸਬਰਾ", "ਸੁਸਬਰ", "ਕੁਸਬਰ"], a: "ਅਸਬਰ" },
    { topic: "KBC • ENG → PUNJABI", q: "Translate into Punjabi: 'Learning never stops.'", hint: "Sikhn di prakriya kade nahi rukdi.", options: ["ਸਿੱਖਣ ਦੀ ਪ੍ਰਕਿਰਿਆ ਕਦੇ ਨਹੀਂ ਰੁਕਦੀ।", "ਸਿੱਖਣਾ ਬਚਪਨ ਵਿੱਚ ਖ਼ਤਮ ਹੁੰਦਾ ਹੈ।", "ਸਿੱਖਣ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।", "ਸਿੱਖਣਾ ਔਖਾ ਹੈ।"], a: "ਸਿੱਖਣ ਦੀ ਪ੍ਰਕਿਰਿਆ ਕਦੇ ਨਹੀਂ ਰੁਕਦੀ" },
    { topic: "KBC • PUNJABI → ENG", q: "Translate into English: 'ਸੱਚੇ ਦਿਲ ਨਾਲ ਕੀਤਾ ਕੰਮ ਸਫਲ ਹੁੰਦਾ ਹੈ।'", hint: "Work done wholeheartedly succeeds.", options: ["Work done wholeheartedly succeeds", "Work done in anger succeeds", "Work done lazily succeeds", "Work done late succeeds"], a: "Work done wholeheartedly succeeds" },
    { topic: "KBC • MUHAVRE", q: "'ਅੱਖਾਂ ਭਰ ਆਉਣਾ' da ki matlab hai?", hint: "Bhavuk hona ya ansu aana", options: ["Bhavuk hona ya ansu aana", "Khush hona", "Daudna", "Hasna"], a: "Bhavuk hona ya ansu aana" },
    { topic: "KBC • AGGETAR", q: "'ਉਮੀਦ' de aage 'ਨਾ-' aggetar laa ke ki banega?", hint: "Naumeed", options: ["ਨਾਉਮੀਦ", "ਉਮੀਦਵਾਰ", "ਸੁਉਮੀਦ", "ਬੇਉਮੀਦ"], a: "ਨਾਉਮੀਦ" },
    { topic: "KBC • ENG → PUNJABI", q: "Translate into Punjabi: 'Be honest with yourself.'", hint: "Apne aap naal imandar raho.", options: ["ਆਪਣੇ ਆਪ ਨਾਲ ਇਮਾਨਦਾਰ ਰਹੋ।", "ਆਪਣੇ ਆਪ ਨੂੰ ਧੋਖਾ ਦਿਓ।", "ਸੱਚ ਨਾ ਬੋਲੋ।", "ਕੰਮ ਨਾ ਕਰੋ।"], a: "ਆਪਣੇ ਆਪ ਨਾਲ ਇਮਾਨਦਾਰ ਰਹੋ" },
    { topic: "KBC • PUNJABI → ENG", q: "Translate into English: 'ਹੱਸਣਾ ਸਿਹਤ ਲਈ ਚੰਗਾ ਹੈ।'", hint: "Laughing is good for health.", options: ["Laughing is good for health", "Crying is good for health", "Anger is good for health", "Stress is good for health"], a: "Laughing is good for health" },
    { topic: "KBC • MUHAVRE", q: "'ਗੱਲ ਪੱਕੀ ਹੋਣਾ' muhavre da arth ki hai?", hint: "Faisla ya vaada pakka hona", options: ["Faisla ya vaada pakka hona", "Baat bhool jana", "Jhagda hona", "Safar shuru hona"], a: "Faisla ya vaada pakka hona" },
    { topic: "KBC • AGGETAR", q: "'ਸਹਿਯੋਗ' de aage 'ਅ-' aggetar laa ke ki banega?", hint: "Asehyog", options: ["ਅਸਹਿਯੋਗ", "ਸਹਿਯੋਗੀ", "ਸੁਸਹਿਯੋਗ", "ਬੇਸਹਿਯੋਗ"], a: "ਅਸਹਿਯੋਗ" },
    { topic: "KBC • ENG → PUNJABI", q: "Translate into Punjabi: 'Focus on what matters.'", hint: "Ohna cheezan te dhyan deo jo zaroori ne.", options: ["ਉਨ੍ਹਾਂ ਚੀਜ਼ਾਂ 'ਤੇ ਧਿਆਨ ਦਿਓ ਜੋ ਜ਼ਰੂਰੀ ਹਨ।", "ਹਰ ਚੀਜ਼ 'ਤੇ ਸ਼ੱਕ ਕਰੋ।", "ਕੁਝ ਵੀ ਨਾ ਸੋਚੋ।", "ਸਮਾਂ ਬਰਬਾਦ ਕਰੋ।"], a: "ਉਨ੍ਹਾਂ ਚੀਜ਼ਾਂ 'ਤੇ ਧਿਆਨ ਦਿਓ ਜੋ ਜ਼ਰੂਰੀ ਹਨ" },
    { topic: "KBC • PUNJABI → ENG", q: "Translate into English: 'ਦਇਆਵਾਨ ਬਣਨਾ ਵੱਡੀ ਗੱਲ ਹੈ।'", hint: "Being compassionate is a big thing.", options: ["Being compassionate is a big thing", "Being rude is a big thing", "Being late is a big thing", "Being noisy is a big thing"], a: "Being compassionate is a big thing" },
    { topic: "KBC • MUHAVRE", q: "'ਸਿਰ 'ਤੇ ਭਾਰ ਪੈਣਾ' da ki matlab hai?", hint: "Zimmedari aana", options: ["Zimmedari aana", "Chhutti milna", "Khana milna", "Gana sunna"], a: "Zimmedari aana" },
    { topic: "KBC • AGGETAR", q: "'ਸੁਰੱਖਿਅਤ' de aage 'ਅ-' aggetar laa ke ki banega?", hint: "Asurkhiat", options: ["ਅਸੁਰੱਖਿਅਤ", "ਸੁਰੱਖਿਆ", "ਸੁਸੁਰੱਖਿਅਤ", "ਬੇਸੁਰੱਖਿਅਤ"], a: "ਅਸੁਰੱਖਿਅਤ" },
    { topic: "KBC • ENG → PUNJABI", q: "Translate into Punjabi: 'Small steps build big results.'", hint: "Chhote kadam vadde natije banaunde ne.", options: ["ਛੋਟੇ ਕਦਮ ਵੱਡੇ ਨਤੀਜੇ ਬਣਾਉਂਦੇ ਹਨ।", "ਛੋਟੇ ਕਦਮ ਬੇਕਾਰ ਹਨ।", "ਕਦਮ ਨਾ ਚੁੱਕੋ।", "ਨਤੀਜੇ ਕਦੇ ਨਹੀਂ ਆਉਂਦੇ।"], a: "ਛੋਟੇ ਕਦਮ ਵੱਡੇ ਨਤੀਜੇ ਬਣਾਉਂਦੇ ਹਨ" },
    { topic: "KBC • PUNJABI → ENG", q: "Translate into English: 'ਸਬਰ ਰੱਖਣ ਵਾਲਾ ਕਦੇ ਹਾਰਦਾ ਨਹੀਂ।'", hint: "One who stays patient never loses.", options: ["One who stays patient never loses", "One who stays angry never loses", "One who stays lazy never loses", "One who stays late never loses"], a: "One who stays patient never loses" },
    { topic: "KBC • MUHAVRE", q: "'ਅੱਖਾਂ ਚੁਰਾਉਣਾ' muhavre da arth daso.", hint: "Nazar bachauna ya sharminda hona", options: ["Nazar bachauna ya sharminda hona", "Pyar naal dekhna", "Gaana gaana", "Aaram karna"], a: "Nazar bachauna ya sharminda hona" },
    { topic: "KBC • AGGETAR", q: "'ਭਰੋਸਾ' de aage 'ਬੇ-' aggetar laa ke ki banega?", hint: "Bebharosa", options: ["ਬੇਭਰੋਸਾ", "ਭਰੋਸੇਮੰਦ", "ਸੁਭਰੋਸਾ", "ਅਭਰੋਸਾ"], a: "ਬੇਭਰੋਸਾ" },
    { topic: "KBC • ENG → PUNJABI", q: "Translate into Punjabi: 'Kind words stay forever.'", hint: "Mithe bol hamesha yaad rehande ne.", options: ["ਮਿੱਠੇ ਬੋਲ ਹਮੇਸ਼ਾ ਯਾਦ ਰਹਿੰਦੇ ਹਨ।", "ਕੌੜੇ ਬੋਲ ਹਮੇਸ਼ਾ ਚੰਗੇ ਹੁੰਦੇ ਹਨ।", "ਬੋਲਣਾ ਛੱਡ ਦਿਓ।", "ਸ਼ਬਦ ਭੁੱਲ ਜਾਂਦੇ ਹਨ।"], a: "ਮਿੱਠੇ ਬੋਲ ਹਮੇਸ਼ਾ ਯਾਦ ਰਹਿੰਦੇ ਹਨ" },
    { topic: "KBC • PUNJABI → ENG", q: "Translate into English: 'ਹੌਂਸਲਾ ਰੱਖੋ।'", hint: "Keep courage.", options: ["Keep courage", "Lose hope", "Run away", "Stay quiet"], a: "Keep courage" },
    { topic: "KBC • MUHAVRE", q: "'ਲਕੀਰ ਦਾ ਫ਼ਕੀਰ ਹੋਣਾ' da ki matlab hai?", hint: "Purani reet te hi chalna", options: ["Purani reet te hi chalna", "Nayi cheez banana", "Bahut ameer hona", "Tez daudna"], a: "Purani reet te hi chalna" }
  ],

  4: [
    { topic: "FINALE • ENG → PUNJABI", q: "Translate into Punjabi: 'True strength lies in staying calm.'", hint: "Asli taakat shant rehn vich hai.", options: ["ਅਸਲੀ ਤਾਕਤ ਸ਼ਾਂਤ ਰਹਿਣ ਵਿੱਚ ਹੈ।", "ਉੱਚੀ ਆਵਾਜ਼ ਵਿੱਚ ਬੋਲਣਾ ਸਹੀ ਹੈ।", "ਹਮੇਸ਼ਾ ਕਾਹਲੀ ਵਿੱਚ ਰਹੋ।", "ਕੁਝ ਵੀ ਯਾਦ ਨਹੀਂ ਰਹਿੰਦਾ।"], a: "ਅਸਲੀ ਤਾਕਤ ਸ਼ਾਂਤ ਰਹਿਣ ਵਿੱਚ ਹੈ" },
    { topic: "FINALE • PUNJABI → ENG", q: "Translate into English: 'ਸਮਾਂ ਕਿਸੇ ਦੀ ਉਡੀਕ ਨਹੀਂ ਕਰਦਾ।'", hint: "Time waits for no one.", options: ["Time waits for no one", "Happiness comes easily", "Words speak louder", "Stars shine at noon"], a: "Time waits for no one" },
    { topic: "FINALE • MUHAVRE", q: "'ਦਾਲ ਵਿੱਚ ਕੁਝ ਕਾਲਾ ਹੋਣਾ' da matlab likho/daso.", hint: "Kuch gadbad ya shaq hona", options: ["Kuch gadbad ya shaq hona", "Sab kuch bilkul saaf hona", "Khana swaad hona", "Bhookh lagna"], a: "Kuch gadbad ya shaq hona" },
    { topic: "FINALE • ENG → PUNJABI", q: "Translate into Punjabi: 'You have already come so far.'", hint: "Tussi pehle hi kaafi agge aa chuke ho.", options: ["ਤੁਸੀਂ ਪਹਿਲਾਂ ਹੀ ਕਾਫ਼ੀ ਅੱਗੇ ਆ ਚੁੱਕੇ ਹੋ।", "ਅਸੀਂ ਅਜੇ ਸ਼ੁਰੂ ਵੀ ਨਹੀਂ ਕੀਤਾ।", "ਸਫ਼ਰ ਇੱਥੇ ਹੀ ਮੁੱਕ ਗਿਆ।", "ਕੋਈ ਵੀ ਨਹੀਂ ਆਇਆ।"], a: "ਤੁਸੀਂ ਪਹਿਲਾਂ ਹੀ ਕਾਫ਼ੀ ਅੱਗੇ ਆ ਚੁੱਕੇ ਹੋ" },
    { topic: "FINALE • AGGETAR", q: "'ਸੰਭਾਲ' de aage 'ਅ-' aggetar laa ke ki banega?", hint: "Ansambhal", options: ["ਅਣਸੰਭਾਲ", "ਸੁਸੰਭਾਲ", "ਸੰਭਾਲਿਆ", "ਬੇਸੰਭਾਲ"], a: "ਅਣਸੰਭਾਲ" },
    { topic: "FINALE • PUNJABI → ENG", q: "Translate into English: 'ਮਿਹਨਤ ਅਤੇ ਸਬਰ ਨਾਲ ਮੰਜ਼ਿਲ ਮਿਲਦੀ ਹੈ।'", hint: "Hard work and patience lead to the goal.", options: ["Hard work and patience lead to the goal", "Laziness leads to the goal", "Fear leads to the goal", "Luck alone leads to the goal"], a: "Hard work and patience lead to the goal" },
    { topic: "FINALE • MUHAVRE", q: "'ਅੱਖਾਂ ਦਾ ਨੂਰ ਹੋਣਾ' muhavre da arth ki hai?", hint: "Bahut pyara ya khushi da karan hona", options: ["Bahut pyara ya khushi da karan hona", "Gussa aana", "Bhool jana", "So jana"], a: "Bahut pyara ya khushi da karan hona" },
    { topic: "FINALE • ENG → PUNJABI", q: "Translate into Punjabi: 'Graceful mind shines brightest.'", hint: "Naram te shant mann sabton zyada chamakda hai.", options: ["ਕਿਰਪਾਲੂ ਮਨ ਸਭ ਤੋਂ ਵੱਧ ਚਮਕਦਾ ਹੈ।", "ਗੁੱਸੇ ਵਾਲਾ ਮਨ ਚਮਕਦਾ ਹੈ।", "ਮਨ ਕਦੇ ਨਹੀਂ ਚਮਕਦਾ।", "ਸ਼ੋਰ ਨਾਲ ਮਨ ਚਮਕਦਾ ਹੈ।"], a: "ਕਿਰਪਾਲੂ ਮਨ ਸਭ ਤੋਂ ਵੱਧ ਚਮਕਦਾ ਹੈ" },
    { topic: "FINALE • AGGETAR", q: "'ਤਿਆਰ' de aage 'ਨਾ-' aggetar laa ke ki banega?", hint: "Nataiyar", options: ["ਨਾਤਿਆਰ", "ਤਿਆਰੀ", "ਸੁਤਿਆਰ", "ਬੇਤਿਆਰ"], a: "ਨਾਤਿਆਰ" },
    { topic: "FINALE • PUNJABI → ENG", q: "Translate into English: 'ਖੁਸ਼ ਰਹਿਣਾ ਸਭ ਤੋਂ ਵੱਡੀ ਕਲਾ ਹੈ।'", hint: "Staying happy is the greatest art.", options: ["Staying happy is the greatest art", "Staying angry is the greatest art", "Staying sad is the greatest art", "Staying idle is the greatest art"], a: "Staying happy is the greatest art" },
    { topic: "FINALE • MUHAVRE", q: "'ਦਿਲ ਖੋਲ੍ਹ ਕੇ ਗੱਲ ਕਰਨਾ' da ki matlab hai?", hint: "Bina lukaye saaf-saaf gal karna", options: ["Bina lukaye saaf-saaf gal karna", "Chup rehna", "Jhooth bolna", "Bhaj jana"], a: "Bina lukaye saaf-saaf gal karna" },
    { topic: "FINALE • ENG → PUNJABI", q: "Translate into Punjabi: 'Every effort counts.'", hint: "Har koshish da mull hunda hai.", options: ["ਹਰ ਕੋਸ਼ਿਸ਼ ਦਾ ਮੁੱਲ ਹੁੰਦਾ ਹੈ।", "ਕੋਸ਼ਿਸ਼ ਬੇਕਾਰ ਹੈ।", "ਕੋਸ਼ਿਸ਼ ਨਾ ਕਰੋ।", "ਕੋਸ਼ਿਸ਼ ਮੁਸ਼ਕਿਲ ਹੈ।"], a: "ਹਰ ਕੋਸ਼ਿਸ਼ ਦਾ ਮੁੱਲ ਹੁੰਦਾ ਹੈ" },
    { topic: "FINALE • AGGETAR", q: "'ਵਫ਼ਾ' de aage 'ਬੇ-' aggetar laa ke ki banega?", hint: "Bewafa", options: ["ਬੇਵਫ਼ਾ", "ਵਫ਼ਾਦਾਰ", "ਸੁਵਫ਼ਾ", "ਅਵਫ਼ਾ"], a: "ਬੇਵਫ਼ਾ" },
    { topic: "FINALE • PUNJABI → ENG", q: "Translate into English: 'ਸਫ਼ਰ ਖੂਬਸੂਰਤ ਹੋਵੇ ਤਾਂ ਥਕਾਵਟ ਨਹੀਂ ਹੁੰਦੀ।'", hint: "If the journey is beautiful, there is no fatigue.", options: ["If the journey is beautiful, there is no fatigue", "Journeys always cause fatigue", "Walking is never fun", "Travel has no meaning"], a: "If the journey is beautiful, there is no fatigue" },
    { topic: "FINALE • MUHAVRE", q: "'ਅੱਖਾਂ ਵਿੱਚ ਵਸਾਉਣਾ' muhavre da arth daso.", hint: "Dil te dimag vich hamesha rakhna", options: ["Dil te dimag vich hamesha rakhna", "Bhool jana", "Gussa karna", "Rona"], a: "Dil te dimag vich hamesha rakhna" },
    { topic: "FINALE • ENG → PUNJABI", q: "Translate into Punjabi: 'Celebrate your journey.'", hint: "Apne safar da jashn manao.", options: ["ਆਪਣੇ ਸਫ਼ਰ ਦਾ ਜਸ਼ਨ ਮਨਾਓ।", "ਆਪਣਾ ਸਫ਼ਰ ਭੁੱਲ ਜਾਓ।", "ਸਫ਼ਰ ਰੋਕ ਦਿਓ।", "ਉਦਾਸ ਹੋ ਜਾਓ।"], a: "ਆਪਣੇ ਸਫ਼ਰ ਦਾ ਜਸ਼ਨ ਮਨਾਓ" },
    { topic: "FINALE • AGGETAR", q: "'ਮੁਮਕਿਨ' de aage 'ਨਾ-' aggetar laa ke ki banega?", hint: "Namumkin", options: ["ਨਾਮੁਮਕਿਨ", "ਮੁਮਕਿਨ", "ਸੁਮੁਮਕਿਨ", "ਬੇਮੁਮਕਿਨ"], a: "ਨਾਮੁਮਕਿਨ" },
    { topic: "FINALE • PUNJABI → ENG", q: "Translate into English: 'ਸੱਚੇ ਲੋਕ ਹਮੇਸ਼ਾ ਅੱਗੇ ਵਧਦੇ ਹਨ।'", hint: "Sincere people always move forward.", options: ["Sincere people always move forward", "Sincere people always stay back", "Sincere people lose always", "Sincere people hide always"], a: "Sincere people always move forward" },
    { topic: "FINALE • MUHAVRE", q: "'ਹੱਥ ਮਜ਼ਬੂਤ ਕਰਨਾ' da ki matlab hai?", hint: "Sahara ya taakat dena", options: ["Sahara ya taakat dena", "Hath todna", "Chhod dena", "Gussa karna"], a: "Sahara ya taakat dena" },
    { topic: "FINALE • ENG → PUNJABI", q: "Translate into Punjabi: 'You did wonderfully well.'", hint: "Tussi bahut hi shandaar kita.", options: ["ਤੁਸੀਂ ਬਹੁਤ ਹੀ ਸ਼ਾਨਦਾਰ ਕੀਤਾ।", "ਤੁਸੀਂ ਕੁਝ ਵੀ ਨਹੀਂ ਕੀਤਾ।", "ਤੁਸੀਂ ਬਹੁਤ ਦੇਰ ਕੀਤੀ।", "ਤੁਸੀਂ ਹਾਰ ਗਏ।"], a: "ਤੁਸੀਂ ਬਹੁਤ ਹੀ ਸ਼ਾਨਦਾਰ ਕੀਤਾ" },
    { topic: "FINALE • AGGETAR", q: "'ਕਦਰ' de aage 'ਨਾ-' aggetar laa ke ki banega?", hint: "Nakadar", options: ["ਨਾਕਦਰ", "ਕਦਰਦਾਨ", "ਸੁਕਦਰ", "ਅਕਦਰ"], a: "ਨਾਕਦਰ" },
    { topic: "FINALE • PUNJABI → ENG", q: "Translate into English: 'ਚੰਗੀਆਂ ਯਾਦਾਂ ਸਾਥ ਰਹਿੰਦੀਆਂ ਹਨ।'", hint: "Good memories stay with us.", options: ["Good memories stay with us", "Good memories disappear quickly", "Memories never matter", "Memories bring harm"], a: "Good memories stay with us" },
    { topic: "FINALE • MUHAVRE", q: "'ਅੱਖਾਂ ਖੁੱਲ੍ਹੀਆਂ ਰੱਖਣਾ' muhavre da arth ki hai?", hint: "Chaukanna ya satark rehna", options: ["Chaukanna ya satark rehna", "So jana", "Bhool jana", "Darrna"], a: "Chaukanna ya satark rehna" },
    { topic: "FINALE • ENG → PUNJABI", q: "Translate into Punjabi: 'Shine bright like a star.'", hint: "Ik taare wang chamakde raho.", options: ["ਇੱਕ ਤਾਰੇ ਵਾਂਗ ਚਮਕਦੇ ਰਹੋ।", "ਹਨੇਰੇ ਵਿੱਚ ਲੁਕ ਜਾਓ।", "ਸੌਂਦੇ ਰਹੋ।", "ਬੁਝ ਜਾਓ।"], a: "ਇੱਕ ਤਾਰੇ ਵਾਂਗ ਚਮਕਦੇ ਰਹੋ" },
    { topic: "FINALE • AGGETAR", q: "'ਸਹਿਯੋਗੀ' de aage 'ਅ-' aggetar laa ke ki banega?", hint: "Asehyogi", options: ["ਅਸਹਿਯੋਗੀ", "ਸਹਿਯੋਗੀ", "ਸੁਸਹਿਯੋਗੀ", "ਬੇਸਹਿਯੋਗੀ"], a: "ਅਸਹਿਯੋਗੀ" },
    { topic: "FINALE • PUNJABI → ENG", q: "Translate into English: 'ਮਿਹਨਤ ਕਦੇ ਧੋਖਾ ਨਹੀਂ ਦਿੰਦੀ।'", hint: "Hard work never betrays.", options: ["Hard work never betrays", "Hard work always betrays", "Hard work hides truth", "Hard work brings fear"], a: "Hard work never betrays" },
    { topic: "FINALE • MUHAVRE", q: "'ਦਿਲੋਂ ਦੁਆ ਦੇਣਾ' da ki matlab hai?", hint: "Sachhe mann naal bhali kamna karna", options: ["Sachhe mann naal bhali kamna karna", "Bura bolna", "Bhool jana", "Chup rehna"], a: "Sachhe mann naal bhali kamna karna" },
    { topic: "FINALE • ENG → PUNJABI", q: "Translate into Punjabi: 'Peace is within you.'", hint: "Shanti tuhade andar hi hai.", options: ["ਸ਼ਾਂਤੀ ਤੁਹਾਡੇ ਅੰਦਰ ਹੀ ਹੈ।", "ਸ਼ਾਂਤੀ ਕਿਤੇ ਨਹੀਂ ਹੈ।", "ਸ਼ਾਂਤੀ ਬਾਹਰ ਮਿਲਦੀ ਹੈ।", "ਸ਼ਾਂਤੀ ਮੁਸ਼ਕਿਲ ਹੈ।"], a: "ਸ਼ਾਂਤੀ ਤੁਹਾਡੇ ਅੰਦਰ ਹੀ ਹੈ" },
    { topic: "FINALE • AGGETAR", q: "'ਭਰੋਸੇਮੰਦ' de aage 'ਗ਼ੈਰ-' aggetar laa ke ki banega?", hint: "Gairbharosemand", options: ["ਗ਼ੈਰਭਰੋਸੇਮੰਦ", "ਭਰੋਸੇਮੰਦ", "ਸੁਭਰੋਸੇਮੰਦ", "ਬੇਭਰੋਸੇਮੰਦ"], a: "ਗ਼ੈਰਭਰੋਸੇਮੰਦ" },
    { topic: "FINALE • PUNJABI → ENG", q: "Translate into English: 'ਅੱਜ ਦਾ ਦਿਨ ਯਾਦਗਾਰ ਹੈ।'", hint: "Today is a memorable day.", options: ["Today is a memorable day", "Today is a forgotten day", "Today is a boring day", "Today is a hard day"], a: "Today is a memorable day" },
    { topic: "FINALE • MUHAVRE", q: "'ਅਸਮਾਨ ਛੂਹਣਾ' muhavre da arth daso.", hint: "Bahut tarakki ya kamyabi pauna", options: ["Bahut tarakki ya kamyabi pauna", "Zameen te girna", "So jana", "Rona"], a: "Bahut tarakki ya kamyabi pauna" },
    { topic: "FINALE • ENG → PUNJABI", q: "Translate into Punjabi: 'Stay true to your roots.'", hint: "Apniyan jadhan naal judde raho.", options: ["ਆਪਣੀਆਂ ਜੜ੍ਹਾਂ ਨਾਲ ਜੁੜੇ ਰਹੋ।", "ਆਪਣੀਆਂ ਜੜ੍ਹਾਂ ਭੁੱਲ ਜਾਓ।", "ਦੂਰ ਭੱਜ ਜਾਓ।", "ਬਦਲ ਨਾ ਸਕੋ।"], a: "ਆਪਣੀਆਂ ਜੜ੍ਹਾਂ ਨਾਲ ਜੁੜੇ ਰਹੋ" },
    { topic: "FINALE • AGGETAR", q: "'ਸਮਝਦਾਰ' de aage 'ਨਾ-' aggetar laa ke ki banega?", hint: "Nasamajhdar", options: ["ਨਾਸਮਝਦਾਰ", "ਸਮਝਦਾਰ", "ਸੁਸਮਝਦਾਰ", "ਬੇਸਮਝਦਾਰ"], a: "ਨਾਸਮਝਦਾਰ" },
    { topic: "FINALE • PUNJABI → ENG", q: "Translate into English: 'ਸਫ਼ਰ ਪੂਰਾ ਹੋਇਆ।'", hint: "The journey is complete.", options: ["The journey is complete", "The journey is cancelled", "The journey is delayed", "The journey is lost"], a: "The journey is complete" },
    { topic: "FINALE • MUHAVRE", q: "'ਖੁਸ਼ੀਆਂ ਦੀ ਬਹਾਰ ਆਉਣਾ' da ki matlab hai?", hint: "Bahut khushiyan aana", options: ["Bahut khushiyan aana", "Gham aana", "Barish rukna", "So jana"], a: "Bahut khushiyan aana" },
    { topic: "FINALE • ENG → PUNJABI", q: "Translate into Punjabi: 'Always keep learning.'", hint: "Hamesha sikhde raho.", options: ["ਹਮੇਸ਼ਾ ਸਿੱਖਦੇ ਰਹੋ।", "ਸਿੱਖਣਾ ਬੰਦ ਕਰੋ।", "ਪਿੱਛੇ ਮੁੜੋ।", "ਚੁੱਪ ਰਹੋ।"], a: "ਹਮੇਸ਼ਾ ਸਿੱਖਦੇ ਰਹੋ" },
    { topic: "FINALE • AGGETAR", q: "'ਮਨਪਸੰਦ' de aage 'ਨਾ-' aggetar laa ke ki banega?", hint: "Namanpasand", options: ["ਨਾਮਨਪਸੰਦ", "ਮਨਪਸੰਦ", "ਸੁਮਨਪਸੰਦ", "ਬੇਮਨਪਸੰਦ"], a: "ਨਾਮਨਪਸੰਦ" },
    { topic: "FINALE • PUNJABI → ENG", q: "Translate into English: 'ਤੁਹਾਡੀ ਮਿਹਨਤ ਰੰਗ ਲਿਆਈ ਹੈ।'", hint: "Your hard work has paid off.", options: ["Your hard work has paid off", "Your hard work failed", "Your hard work stopped", "Your hard work was hidden"], a: "Your hard work has paid off" },
    { topic: "FINALE • MUHAVRE", q: "'ਦਿਲ ਖੁਸ਼ ਹੋਣਾ' muhavre da arth ki hai?", hint: "Bahut khushi milna", options: ["Bahut khushi milna", "Udaas hona", "Gussa aana", "Bhool jana"], a: "Bahut khushi milna" },
    { topic: "FINALE • ENG → PUNJABI", q: "Translate into Punjabi: 'Here is to new beginnings.'", hint: "Navi shuruat layi shubhkamnawan.", options: ["ਨਵੀਂ ਸ਼ੁਰੂਆਤ ਲਈ ਸ਼ੁਭਕਾਮਨਾਵਾਂ।", "ਸਭ ਖ਼ਤਮ ਹੋ ਗਿਆ।", "ਕੋਈ ਸ਼ੁਰੂਆਤ ਨਹੀਂ।", "ਅੱਜ ਕੁਝ ਨਹੀਂ।"], a: "ਨਵੀਂ ਸ਼ੁਰੂਆਤ ਲਈ ਸ਼ੁਭਕਾਮਨਾਵਾਂ" }
  ]
};

const LEVELS_BANK = {
  1: buildUniquePool(LEVEL_SEEDS[1], 1),
  2: buildUniquePool(LEVEL_SEEDS[2], 2),
  3: buildUniquePool(LEVEL_SEEDS[3], 3),
  4: buildUniquePool(LEVEL_SEEDS[4], 4)
};

// Game state
let currentLevel = 1;
let targetQueue = [];
let backupQueue = [];
let completedCount = 0;
let score = 0;
let lives = 2;
let extraChanceUsed = false;
let currentQ = null;
let selectedMcqOption = "";
let isBusy = false;
let level3AllowMcq = true;
let complimentIndex = 0;

let lifelinesState = {
  l2One: 1,
  l3Mcq: 10,
  l3Fifty: 4,
  l3Friend: 5,
  l3Answer: 1,
  l4Ai: 4,
  l4Friend: 4,
  l4Mcq: 4
};

function playCelebrationTune() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.09, ctx.currentTime + idx * 0.13);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.13 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.13);
      osc.stop(ctx.currentTime + idx * 0.13 + 0.44);
    });
  } catch (_) {}
}

function spawnRain(emojis = ["🌸", "🌺", "🌼", "🌹", "🎉"], count = 30) {
  const layer = document.getElementById("rainLayer");
  if (!layer) return;
  for (let i = 0; i < count; i++) {
    const drop = document.createElement("div");
    drop.className = "rain-drop";
    drop.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    drop.style.left = `${Math.random() * 100}%`;
    drop.style.animationDuration = `${2.2 + Math.random() * 2.2}s`;
    drop.style.animationDelay = `${Math.random() * 0.6}s`;
    layer.appendChild(drop);
    setTimeout(() => drop.remove(), 4800);
  }
}

function normalizeText(str = "") {
  return str
    .toLowerCase()
    .replace(/[।.,!?;:"'()\-–—]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function canonicalizeHinglish(str = "") {
  return normalizeText(str)
    .replace(/\bajj\b/g, "aaj")
    .replace(/\bkrke\b|\bkr ke\b/g, "karke")
    .replace(/\bpani\b/g, "paani")
    .replace(/\bpi lo\b|\bpi le\b/g, "pilo")
    .replace(/\breha\b|\braha\b|\brihya\b|\brehya\b/g, "riha")
    .replace(/\brahi\b|\brehi\b|\brihyi\b/g, "rahi")
    .replace(/\bhai\b|\bha\b|\bhan\b/g, "haan")
    .replace(/\btusi\b|\btuhade\b|\btuhada\b/g, "tussi")
    .replace(/\bvitch\b|\bwich\b/g, "vich")
    .replace(/\bkivein\b|\bkivena\b/g, "kiven")
    .replace(/\bhameshaa\b|\bhmsha\b/g, "hamesha")
    .replace(/\bnaal\b|\bnal\b/g, "naal")
    .replace(/\bshabd\b|\bshabad\b/g, "shabd")
    .replace(/\bkarna\b|\bkrna\b/g, "karna")
    .replace(/\bhona\b|\bhunda\b/g, "hona")
    .replace(/\s+/g, " ")
    .trim();
}

function levenshteinDistance(a = "", b = "") {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
}

function parseWorkerVerdict(data) {
  if (!data) return null;
  if (typeof data.correct === "boolean") return data.correct;

  const raw = String(
    data.verdict ?? data.result ?? data.answer ?? data.status ?? data.text ?? ""
  )
    .trim()
    .toUpperCase();

  if (raw === "YES" || raw === "TRUE" || raw === "CORRECT" || raw.startsWith("YES")) {
    return true;
  }
  if (raw === "NO" || raw === "FALSE" || raw === "INCORRECT" || raw.startsWith("NO")) {
    return false;
  }
  return null;
}

function smartHinglishMatch(userText, expectedText, hintText = "") {
  const u = canonicalizeHinglish(userText);
  const e = canonicalizeHinglish(expectedText);
  const h = canonicalizeHinglish(hintText);

  if (!u) return false;
  if (u === e || (h && u === h)) return true;

  const synonymGroups = [
    ["pyara", "ladla", "laadla", "dear", "beloved", "apple of one's eye", "noor"],
    ["bhaj", "bhagna", "bhajna", "run away", "flee", "escape"],
    ["pachhtana", "pachtana", "regret", "sorry"],
    ["shor", "zidd", "zid", "noise", "stubborn"],
    ["gadbad", "garbad", "shaq", "shak", "doubt", "suspicious", "fishy"],
    ["chugli", "galat bharna", "kan bharna"],
    ["dhokha", "cheat", "deceive"],
    ["mehnat", "hard work", "koshish"],
    ["sabr", "patience", "shanti", "peace"],
    ["sach", "sachai", "truth", "honest", "imandar"],
    ["nirvair", "bina vair", "without enmity"],
    ["agian", "agianata", "bina gian", "lack of knowledge"],
    ["besahara", "bina sahara", "helpless"],
    ["befaida", "fazool", "useless", "without benefit"],
    ["bekasoor", "nirdosh", "innocent", "faultless"],
    ["nasamajh", "bina samajh", "unwilling", "beman"],
    ["bemauka", "be-waqt", "untimely"],
    ["beinsafi", "anyay", "injustice"],
    ["beasar", "asardar nahi", "ineffective"],
    ["besabar", "asabar", "bechain", "impatient"],
    ["nirdar", "nidar", "fearless"],
    ["anmul", "keemti", "priceless", "invaluable"],
    ["anpadh", "illiterate", "uneducated"],
    ["behosh", "fainted", "unconscious"],
    ["bekadar", "nakadar", "disrespect"],
    ["gairkanooni", "illegal", "kanoon de khilaf"],
    ["asehmat", "disagree"],
    ["naaas", "naumeed", "hopeless"],
    ["asambhav", "namumkin", "impossible"],
    ["asantusht", "dissatisfied"],
    ["beizzati", "insult", "dishonor"],
    ["asehyog", "non-cooperation"],
    ["asurkhiat", "unsafe"],
    ["bebharosa", "gairbharosemand", "distrust", "unreliable"],
    ["ansambhal", "laparwahi", "carelessness"],
    ["nataiyar", "unprepared"],
    ["bewafa", "dhokhebaz", "unfaithful"],
    ["asehyogi", "uncooperative"],
    ["nasamajhdar", "imprudent"],
    ["namanpasand", "disliked"]
  ];

  const refCombined = `${e} ${h}`;
  for (const group of synonymGroups) {
    const refHasGroup = group.some((term) => refCombined.includes(canonicalizeHinglish(term)));
    const userHasGroup = group.some((term) => u.includes(canonicalizeHinglish(term)));
    if (refHasGroup && userHasGroup) return true;
  }

  const ref = h || e;
  const refWords = ref.split(" ").filter((w) => w.length >= 2);
  if (refWords.length >= 2) {
    const hits = refWords.filter((w) => {
      if (u.includes(w)) return true;
      return u.split(" ").some((uw) => levenshteinDistance(uw, w) <= Math.max(1, Math.floor(w.length * 0.3)));
    }).length;
    if (hits >= Math.ceil(refWords.length * 0.55)) {
      return true;
    }
  }

  const maxEdits = Math.max(1, Math.floor(Math.max(u.length, ref.length) * 0.32));
  return levenshteinDistance(u, ref) <= maxEdits;
}

async function checkAnswerWithAI(question, expected, userAnswer) {
  const cleanUser = (userAnswer || "").trim();
  if (!cleanUser) {
    return { correct: false, mode: "empty" };
  }

  if (smartHinglishMatch(cleanUser, expected, currentQ?.hint || "")) {
    return { correct: true, mode: "hinglish" };
  }

  let workerVerdict = null;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    const res = await fetch(AI_WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        question,
        expected,
        hint: currentQ?.hint || "",
        userAnswer: cleanUser,
        prompt: `You are a fair, lenient language grader for a Punjabi learning game.
Question: ${question}
Expected Answer: ${expected}
Hint / Roman reference: ${currentQ?.hint || ""}
User Answer: ${cleanUser}

Rules:
- Accept Gurmukhi Punjabi, Roman/Hinglish Punjabi (like "kirpa karke thoda paani pi lo", "kirpa krke thoda pani pi lo", "ajj", "riha/reha", "haan/hai"), or English if the meaning matches.
- Accept valid synonyms, idioms/muhavre meanings, aggetar words in Roman/Hinglish/Gurmukhi, and minor spelling/grammar variations.
Respond ONLY with valid JSON: {"correct": true} or {"correct": false}.`
      })
    });

    clearTimeout(timer);

    if (res.ok) {
      const text = await res.text();
      let parsed = null;
      try {
        parsed = JSON.parse(text);
      } catch (_) {
        const match = text.match(/\{[\s\S]*\}/);
        if (match) parsed = JSON.parse(match[0]);
        else parsed = { text };
      }
      workerVerdict = parseWorkerVerdict(parsed);
    }
  } catch (err) {
    console.warn("AI Worker request issue:", err);
  }

  if (workerVerdict === true) {
    return { correct: true, mode: "ai" };
  }

  return {
    correct: false,
    mode: workerVerdict === false ? "ai" : "fallback"
  };
}

function getMemories() {
  try {
    return JSON.parse(localStorage.getItem(MEMORY_STORAGE_KEY) || "[]");
  } catch (_) {
    return [];
  }
}

function saveMemoryEntry(entry) {
  const list = getMemories();
  list.unshift({
    ...entry,
    time: new Date().toLocaleString()
  });
  localStorage.setItem(MEMORY_STORAGE_KEY, JSON.stringify(list));
}

async function sendToFormspree(payload) {
  const fd = new FormData();
  fd.append("game", "ਪੰਜਾਬੀ ਦਾ ਸਫ਼ਰ");
  fd.append("level", String(payload.level));
  fd.append("question", payload.question);
  fd.append("answer", payload.answer);
  fd.append("timestamp", new Date().toISOString());

  const res = await fetch(FORMSPREE_URL, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: fd
  });
  if (!res.ok) throw new Error("Formspree failed");
  return res.json();
}

const popupModal = document.getElementById("popupModal");
const popupTitle = document.getElementById("popupTitle");
const popupBody = document.getElementById("popupBody");
const popupExtra = document.getElementById("popupExtra");
const popupActions = document.getElementById("popupActions");

function openPopup({ title, body, extra = "", buttons = [] }) {
  if (!popupModal || !popupTitle || !popupBody || !popupExtra || !popupActions) return;
  popupTitle.textContent = title;
  popupBody.textContent = body;
  popupExtra.textContent = extra;
  popupExtra.classList.toggle("hidden", !extra);
  popupActions.innerHTML = "";

  buttons.forEach((b) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `btn ${b.cls || "btn-gold"}`;
    btn.textContent = b.label;
    btn.addEventListener("click", () => {
      popupModal.classList.add("hidden");
      if (typeof b.onClick === "function") b.onClick();
    });
    popupActions.appendChild(btn);
  });

  popupModal.classList.remove("hidden");
}

document.getElementById("closePopupBtn")?.addEventListener("click", () => {
  popupModal?.classList.add("hidden");
});

// =====================================================
// AUDIO VAULT: AUTOPLAY, PREV/NEXT, LIST & TOP BANNER
// =====================================================
const audioModal = document.getElementById("audioModal");
const audioPlayer = document.getElementById("audioPlayer");
const audioListEl = document.getElementById("audioList");
const audioSearchInput = document.getElementById("audioSearchInput");
const nowPlayingLabel = document.getElementById("nowPlayingLabel");
const tabSongsBtn = document.getElementById("tabSongsBtn");
const tabBhajansBtn = document.getElementById("tabBhajansBtn");
const prevTrackBtn = document.getElementById("prevTrackBtn");
const nextTrackBtn = document.getElementById("nextTrackBtn");
const togglePlayPauseBtn = document.getElementById("togglePlayPauseBtn");

const topNowPlayingBar = document.getElementById("topNowPlayingBar");
const topNpCategory = document.getElementById("topNpCategory");
const topNpTitle = document.getElementById("topNpTitle");
const topPrevBtn = document.getElementById("topPrevBtn");
const topNextBtn = document.getElementById("topNextBtn");

const VAULT_META = {
  songs: {
    folder: SONGS_FOLDER,
    list: SONGS_LIST,
    badge: "SONGS",
    cssClass: "vault-songs"
  },
  bhajans: {
    folder: BHAJAN_FOLDER,
    list: BHAJANS_LIST,
    badge: "BHAJAN",
    cssClass: "vault-bhajans"
  }
};

let currentAudioTab = "songs";
let activeVaultKey = null;
let activeTrackIndex = -1;

function getVaultConfig(vaultKey) {
  return VAULT_META[vaultKey] || VAULT_META.songs;
}

function isAudioPaused() {
  return !audioPlayer || audioPlayer.paused;
}

function syncAudioHighlights() {
  const vault = activeVaultKey ? getVaultConfig(activeVaultKey) : null;
  const track =
    vault && activeTrackIndex >= 0 && activeTrackIndex < vault.list.length
      ? vault.list[activeTrackIndex]
      : null;

  const paused = isAudioPaused();

  if (topNowPlayingBar) {
    topNowPlayingBar.classList.remove("is-playing", "vault-songs", "vault-bhajans");
    if (vault && track) {
      topNowPlayingBar.classList.add(vault.cssClass);
      if (!paused) {
        topNowPlayingBar.classList.add("is-playing");
      }
      if (topNpCategory) topNpCategory.textContent = vault.badge;
      if (topNpTitle) {
        topNpTitle.textContent = paused ? `${track.title} (Paused)` : track.title;
      }
    } else {
      if (topNpCategory) topNpCategory.textContent = "READY";
      if (topNpTitle) topNpTitle.textContent = "Koi song ya bhajan select karo";
    }
  }

  if (nowPlayingLabel) {
    if (vault && track) {
      const statusStr = paused ? "Paused" : "Playing";
      nowPlayingLabel.textContent = `${statusStr} [${vault.badge}]: ${track.title} (${vault.folder}/${track.file})`;
    } else {
      nowPlayingLabel.textContent = "No track playing";
    }
  }

  if (audioListEl) {
    audioListEl.querySelectorAll(".audio-item").forEach((item) => {
      const itemVault = item.dataset.vault;
      const itemIndex = Number(item.dataset.index);
      const badgeEl = item.querySelector(".audio-badge");
      const isCurrent =
        activeVaultKey === itemVault && activeTrackIndex === itemIndex;

      item.classList.toggle("is-playing", isCurrent);
      item.classList.toggle("vault-songs", isCurrent && itemVault === "songs");
      item.classList.toggle("vault-bhajans", isCurrent && itemVault === "bhajans");

      if (badgeEl) {
        badgeEl.textContent = isCurrent
          ? paused
            ? "⏸ Paused"
            : "▶ Playing"
          : "";
      }
    });
  }
}

function playVaultIndex(vaultKey, index, scrollIntoView = false) {
  const vault = getVaultConfig(vaultKey);
  if (!vault.list.length || !audioPlayer) return;

  const total = vault.list.length;
  const safeIndex = ((index % total) + total) % total;
  const track = vault.list[safeIndex];

  activeVaultKey = vaultKey;
  activeTrackIndex = safeIndex;

  if (currentAudioTab !== vaultKey) {
    currentAudioTab = vaultKey;
    tabSongsBtn?.classList.toggle("active", currentAudioTab === "songs");
    tabBhajansBtn?.classList.toggle("active", currentAudioTab === "bhajans");
    renderAudioVault();
  }

  audioPlayer.src = `${vault.folder}/${encodeURIComponent(track.file)}`;
  syncAudioHighlights();

  if (scrollIntoView && audioListEl) {
    const activeItem = audioListEl.querySelector(
      `.audio-item[data-vault="${vaultKey}"][data-index="${safeIndex}"]`
    );
    activeItem?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  audioPlayer.play().catch(() => {});
}

function playTrack(folder, track) {
  const vaultKey = folder === BHAJAN_FOLDER ? "bhajans" : "songs";
  const vault = getVaultConfig(vaultKey);
  const foundIdx = vault.list.findIndex(
    (item) => item.file === track.file || item.title === track.title
  );

  if (foundIdx >= 0) {
    playVaultIndex(vaultKey, foundIdx, false);
    return;
  }

  activeVaultKey = vaultKey;
  activeTrackIndex = -1;
  if (audioPlayer) {
    audioPlayer.src = `${folder}/${encodeURIComponent(track.file)}`;
    audioPlayer.play().catch(() => {});
  }
  if (topNowPlayingBar) {
    topNowPlayingBar.classList.remove("is-playing", "vault-songs", "vault-bhajans");
    topNowPlayingBar.classList.add(vault.cssClass, "is-playing");
  }
  if (topNpCategory) topNpCategory.textContent = vault.badge;
  if (topNpTitle) topNpTitle.textContent = track.title;
  if (nowPlayingLabel) {
    nowPlayingLabel.textContent = `Playing: ${track.title} (${folder}/${track.file})`;
  }
}

function stepAudioTrack(delta) {
  const targetVaultKey = activeVaultKey || currentAudioTab || "songs";
  const vault = getVaultConfig(targetVaultKey);
  if (!vault.list.length) return;

  const startIdx =
    activeVaultKey === targetVaultKey && activeTrackIndex >= 0 ? activeTrackIndex : 0;
  playVaultIndex(targetVaultKey, startIdx + delta, true);
}

function renderAudioVault() {
  if (!audioListEl) return;
  const query = (audioSearchInput?.value || "").toLowerCase().trim();
  const vault = getVaultConfig(currentAudioTab);

  audioListEl.innerHTML = "";
  vault.list.forEach((item, originalIdx) => {
    const matches =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.file.toLowerCase().includes(query);
    if (!matches) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "audio-item";
    btn.dataset.vault = currentAudioTab;
    btn.dataset.index = String(originalIdx);

    const textWrap = document.createElement("span");
    textWrap.innerHTML = `${originalIdx + 1}. <strong>${item.title}</strong> — <small class="muted">${vault.folder}/${item.file}</small>`;

    const badge = document.createElement("span");
    badge.className = "audio-badge";

    btn.appendChild(textWrap);
    btn.appendChild(badge);
    btn.addEventListener("click", () => playVaultIndex(currentAudioTab, originalIdx, false));
    audioListEl.appendChild(btn);
  });

  syncAudioHighlights();
}

function openAudioVault(tab = "songs") {
  currentAudioTab = tab;
  tabSongsBtn?.classList.toggle("active", tab === "songs");
  tabBhajansBtn?.classList.toggle("active", tab === "bhajans");
  renderAudioVault();
  audioModal?.classList.remove("hidden");
}

document.getElementById("audioVaultBtn")?.addEventListener("click", () => openAudioVault("songs"));
document.getElementById("closeAudioBtn")?.addEventListener("click", () => audioModal?.classList.add("hidden"));
tabSongsBtn?.addEventListener("click", () => openAudioVault("songs"));
tabBhajansBtn?.addEventListener("click", () => openAudioVault("bhajans"));
audioSearchInput?.addEventListener("input", renderAudioVault);

prevTrackBtn?.addEventListener("click", () => stepAudioTrack(-1));
nextTrackBtn?.addEventListener("click", () => stepAudioTrack(1));
topPrevBtn?.addEventListener("click", () => stepAudioTrack(-1));
topNextBtn?.addEventListener("click", () => stepAudioTrack(1));

togglePlayPauseBtn?.addEventListener("click", () => {
  if (!audioPlayer) return;
  if (!audioPlayer.src) {
    playVaultIndex(currentAudioTab, 0, true);
    return;
  }
  if (audioPlayer.paused) audioPlayer.play().catch(() => {});
  else audioPlayer.pause();
});

// Autoplay next track in the SAME vault (Songs -> next Song, Bhajans -> next Bhajan)
audioPlayer?.addEventListener("ended", () => {
  if (!activeVaultKey) return;
  playVaultIndex(activeVaultKey, activeTrackIndex + 1, true);
});

audioPlayer?.addEventListener("play", syncAudioHighlights);
audioPlayer?.addEventListener("pause", syncAudioHighlights);

const memoryModal = document.getElementById("memoryModal");
const memoryListEl = document.getElementById("memoryList");

function renderMemoryBook() {
  if (!memoryListEl) return;
  const list = getMemories();
  if (!list.length) {
    memoryListEl.innerHTML = `<div class="memory-item">Abhi koi mind-divert ya journey memory save nahi hui.</div>`;
    return;
  }
  memoryListEl.innerHTML = list
    .map(
      (m) => `
      <div class="memory-item">
        <div style="color: var(--gold); font-weight: 700;">Level ${m.level} • ${m.time}</div>
        <div class="muted" style="margin: 4px 0;">${m.question}</div>
        <div><strong>Answer:</strong> ${m.answer}</div>
      </div>
    `
    )
    .join("");
}

document.getElementById("memoryBookBtn")?.addEventListener("click", () => {
  renderMemoryBook();
  memoryModal?.classList.remove("hidden");
});
document.getElementById("closeMemoryBtn")?.addEventListener("click", () => memoryModal?.classList.add("hidden"));
document.getElementById("copyMemoryBtn")?.addEventListener("click", () => {
  const text = getMemories()
    .map((m) => `[Level ${m.level} | ${m.time}] ${m.question} -> ${m.answer}`)
    .join("\n\n");
  navigator.clipboard?.writeText(text || "No memories yet.");
});
document.getElementById("clearMemoryBtn")?.addEventListener("click", () => {
  localStorage.removeItem(MEMORY_STORAGE_KEY);
  renderMemoryBook();
});

const mindDivertModal = document.getElementById("mindDivertModal");
const mindDivertQuestionEl = document.getElementById("mindDivertQuestion");
const mindDivertInput = document.getElementById("mindDivertInput");
const mindDivertStatus = document.getElementById("mindDivertStatus");

function pickMindDivertQ() {
  return MIND_DIVERT_QUESTIONS[Math.floor(Math.random() * MIND_DIVERT_QUESTIONS.length)];
}

function openMindDivert(afterClose = null) {
  if (!mindDivertModal || !mindDivertQuestionEl || !mindDivertInput || !mindDivertStatus) return;
  mindDivertQuestionEl.textContent = pickMindDivertQ();
  mindDivertInput.value = "";
  mindDivertStatus.textContent = "";
  mindDivertModal._afterFn = afterClose;
  mindDivertModal.classList.remove("hidden");
}

document.getElementById("skipToBreakBtn")?.addEventListener("click", () => openMindDivert());
document.getElementById("shuffleDivertBtn")?.addEventListener("click", () => {
  if (mindDivertQuestionEl) mindDivertQuestionEl.textContent = pickMindDivertQ();
});
document.getElementById("closeMindDivertBtn")?.addEventListener("click", () => {
  if (!mindDivertModal) return;
  mindDivertModal.classList.add("hidden");
  if (typeof mindDivertModal._afterFn === "function") {
    const fn = mindDivertModal._afterFn;
    mindDivertModal._afterFn = null;
    fn();
  }
});

document.getElementById("mindDivertForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const ans = (mindDivertInput?.value || "").trim();
  if (!ans) return;

  const qText = mindDivertQuestionEl?.textContent || "";
  saveMemoryEntry({
    level: currentLevel,
    question: qText,
    answer: ans
  });

  if (mindDivertStatus) {
    mindDivertStatus.textContent = "Memory Book mein save ho gaya... Formspree par bhej rahe hain.";
  }
  try {
    await sendToFormspree({
      level: currentLevel,
      question: qText,
      answer: ans
    });
    if (mindDivertStatus) {
      mindDivertStatus.textContent = "✓ Memory Book aur Formspree dono mein save ho gaya!";
    }
  } catch (_) {
    if (mindDivertStatus) {
      mindDivertStatus.textContent = "✓ Memory Book mein safe hai.";
    }
  }
});

const gameCard = document.getElementById("gameCard");
const summaryCard = document.getElementById("summaryCard");
const finaleCard = document.getElementById("finaleCard");
const questionHintEl = document.getElementById("questionHint");
const modeChoiceRow = document.getElementById("modeChoiceRow");
const mcqContainer = document.getElementById("mcqContainer");
const answerInput = document.getElementById("answerInput");
const submitAnswerBtn = document.getElementById("submitAnswerBtn");
const feedbackBox = document.getElementById("feedbackBox");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");
const lifelinesBar = document.getElementById("lifelinesBar");

function updateHud() {
  const qProg = document.getElementById("qProgressPill");
  const scPill = document.getElementById("scorePill");
  const lvPill = document.getElementById("livesPill");
  const bkPill = document.getElementById("backupPill");
  const pInfo = document.getElementById("poolInfo");
  const pBar = document.getElementById("progressBar");

  if (qProg) qProg.textContent = `Question ${Math.min(completedCount + 1, TARGET_QUESTIONS)} / ${TARGET_QUESTIONS}`;
  if (scPill) scPill.textContent = `Score: ${score}`;
  if (lvPill) lvPill.textContent = `Lives: ${"❤️".repeat(Math.max(0, lives)) || "0"}`;
  if (bkPill) bkPill.textContent = `Backup: ${backupQueue.length}`;
  if (pInfo) pInfo.textContent = `Target: ${TARGET_QUESTIONS} | Backup Left: ${backupQueue.length}`;
  if (pBar) pBar.style.width = `${(completedCount / TARGET_QUESTIONS) * 100}%`;

  document.querySelectorAll(".level-btn").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.level) === currentLevel);
  });
}

function renderLifelines() {
  if (!lifelinesBar) return;
  lifelinesBar.innerHTML = "";
  const addBtn = (label, count, onClick) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "lifeline-btn btn btn-sm";
    b.textContent = `${label} (${count})`;
    b.disabled = count <= 0 || isBusy;
    b.addEventListener("click", onClick);
    lifelinesBar.appendChild(b);
  };

  if (currentLevel === 2) {
    addBtn("1 Lifeline", lifelinesState.l2One, () => {
      lifelinesState.l2One -= 1;
      if (questionHintEl && currentQ) {
        questionHintEl.textContent = `Lifeline Hint: ${currentQ.hint}`;
        questionHintEl.classList.remove("hidden");
      }
      renderLifelines();
    });
  } else if (currentLevel === 3) {
    addBtn("Show MCQ", lifelinesState.l3Mcq, () => {
      lifelinesState.l3Mcq -= 1;
      if (currentQ) showMcqOptions(currentQ.options);
      renderLifelines();
    });
    addBtn("50-50", lifelinesState.l3Fifty, () => {
      lifelinesState.l3Fifty -= 1;
      if (currentQ) showMcqOptions(currentQ.options.slice(0, 2));
      renderLifelines();
    });
    addBtn("Call Your Friend", lifelinesState.l3Friend, () => {
      lifelinesState.l3Friend -= 1;
      openPopup({
        title: "📞 Call Your Friend",
        body: "Go and msg him!",
        extra: `Hint: ${currentQ?.hint || ""}`,
        buttons: [{ label: "Okay!", cls: "btn-gold" }]
      });
      renderLifelines();
    });
    addBtn("Show Answer", lifelinesState.l3Answer, () => {
      lifelinesState.l3Answer -= 1;
      if (answerInput && currentQ) answerInput.value = currentQ.answer;
      openPopup({
        title: "💡 Answer Revealed",
        body: `Answer: ${currentQ?.answer || ""}`,
        buttons: [{ label: "Got it", cls: "btn-emerald" }]
      });
      renderLifelines();
    });
  } else if (currentLevel === 4) {
    addBtn("Ask to AI", lifelinesState.l4Ai, () => {
      lifelinesState.l4Ai -= 1;
      openPopup({
        title: "🤖 Ask to AI",
        body: `AI Hint: ${currentQ?.hint || ""}`,
        extra: `Key concept: ${currentQ?.answer || ""}`,
        buttons: [{ label: "Thanks!", cls: "btn-gold" }]
      });
      renderLifelines();
    });
    addBtn("Call Your Friend", lifelinesState.l4Friend, () => {
      lifelinesState.l4Friend -= 1;
      openPopup({
        title: "📞 Call Your Friend",
        body: "Go and msg him!",
        buttons: [{ label: "Okay!", cls: "btn-gold" }]
      });
      renderLifelines();
    });
    addBtn("MCQ Format", lifelinesState.l4Mcq, () => {
      lifelinesState.l4Mcq -= 1;
      if (currentQ) showMcqOptions(currentQ.options);
      renderLifelines();
    });
  }
}

function showMcqOptions(options) {
  if (!mcqContainer) return;
  mcqContainer.innerHTML = "";
  mcqContainer.classList.remove("hidden");
  const letters = ["A", "B", "C", "D"];
  options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mcq-btn";
    btn.textContent = `${letters[idx]}. ${opt}`;
    btn.addEventListener("click", () => {
      if (isBusy) return;
      mcqContainer.querySelectorAll(".mcq-btn").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedMcqOption = opt;
      if (answerInput) answerInput.value = opt;
    });
    mcqContainer.appendChild(btn);
  });
}

function pullNextQuestion() {
  if (completedCount >= TARGET_QUESTIONS) {
    handleLevelComplete();
    return;
  }

  if (completedCount > 0 && completedCount % 6 === 0) {
    const comp = SPECIAL_COMPLIMENTS[complimentIndex % SPECIAL_COMPLIMENTS.length];
    complimentIndex += 1;
    openPopup({
      title: "💖 Special Compliment",
      body: comp,
      buttons: [{ label: "Aww, Thanks ✨", cls: "btn-gold" }]
    });
  }

  if (completedCount > 0) {
    if (currentLevel === 1 && completedCount % 10 === 0) {
      openPopup({
        title: "🌿 Break & Motivation",
        body: "Kuch kha lo, rest kar lo, ab jaakar paani pi lo—bahut mehnat kar li, bahut achha progress chal raha hai!",
        buttons: [
          { label: "Mind-Divert Question", cls: "btn-emerald", onClick: () => openMindDivert() },
          { label: "Songs / Bhajan", cls: "btn-crimson", onClick: () => openAudioVault("songs") },
          { label: "Continue", cls: "btn-gold" }
        ]
      });
    } else if (currentLevel === 2 && completedCount % 4 === 0) {
      openPopup({
        title: "🎵 Rest & Song Break",
        body: "Thak toh nahi gaye? Rest kar lo—gaana sunte-sunte aage badhte hain!",
        buttons: [
          { label: "Songs Playlist", cls: "btn-gold", onClick: () => openAudioVault("songs") },
          { label: "Mind-Divert", cls: "btn-emerald", onClick: () => openMindDivert() },
          { label: "Continue", cls: "btn-ghost" }
        ]
      });
    } else if (currentLevel === 3 && completedCount % 5 === 0) {
      openPopup({
        title: "🌟 KBC Break",
        body: "Achha chal raha hai! Mind refresh karo, songs ya bhajan suno, ya mind-divert question lo.",
        buttons: [
          { label: "Songs", cls: "btn-gold", onClick: () => openAudioVault("songs") },
          { label: "Bhajan", cls: "btn-crimson", onClick: () => openAudioVault("bhajans") },
          { label: "Mind-Divert", cls: "btn-emerald", onClick: () => openMindDivert() },
          { label: "Continue", cls: "btn-ghost" }
        ]
      });
    } else if (currentLevel === 4 && completedCount % 5 === 0) {
      openPopup({
        title: "🔥 Finale Check-In",
        body: "Thoda rest lo, mind-divert ya songs/bhajan check karo—finale ke kareeb ho!",
        buttons: [
          { label: "Mind-Divert", cls: "btn-emerald", onClick: () => openMindDivert() },
          { label: "Songs / Bhajan", cls: "btn-gold", onClick: () => openAudioVault("songs") },
          { label: "Continue", cls: "btn-ghost" }
        ]
      });
    }
  }

  currentQ = targetQueue.shift();
  if (!currentQ && backupQueue.length > 0) {
    currentQ = backupQueue.shift();
  }
  if (!currentQ) {
    handleLevelComplete();
    return;
  }

  extraChanceUsed = false;
  selectedMcqOption = "";
  isBusy = false;

  const qTag = document.getElementById("questionTag");
  const qText = document.getElementById("questionText");
  if (qTag) qTag.textContent = currentQ.tag;
  if (qText) qText.textContent = currentQ.question;

  if (questionHintEl) {
    questionHintEl.textContent = "";
    questionHintEl.classList.add("hidden");
  }

  if (feedbackBox) {
    feedbackBox.className = "feedback-box hidden";
    feedbackBox.textContent = "";
  }
  nextQuestionBtn?.classList.add("hidden");
  if (answerInput) {
    answerInput.value = "";
    answerInput.disabled = false;
  }
  if (submitAnswerBtn) submitAnswerBtn.disabled = false;
  if (mcqContainer) {
    mcqContainer.innerHTML = "";
    mcqContainer.classList.add("hidden");
  }
  modeChoiceRow?.classList.add("hidden");

  if (currentLevel === 1) {
    modeChoiceRow?.classList.remove("hidden");
  } else if (currentLevel === 2) {
    showMcqOptions(currentQ.options);
  } else if (currentLevel === 3 && level3AllowMcq) {
    showMcqOptions(currentQ.options);
  } else if (currentLevel === 4) {
    showMcqOptions(currentQ.options);
  }

  renderLifelines();
  updateHud();
}

document.getElementById("useMcqBtn")?.addEventListener("click", () => {
  if (!currentQ) return;
  showMcqOptions(currentQ.options);
});

document.getElementById("useTypeBtn")?.addEventListener("click", () => {
  mcqContainer?.classList.add("hidden");
  answerInput?.focus();
});

function highlightMcqResult(userChoice) {
  if (!mcqContainer || !currentQ) return;
  mcqContainer.querySelectorAll(".mcq-btn").forEach((btn) => {
    const text = btn.textContent.replace(/^[A-D]\.\s*/, "");
    if (smartHinglishMatch(text, currentQ.answer, currentQ.hint)) {
      btn.classList.add("correct-mark");
    } else if (normalizeText(text) === normalizeText(userChoice)) {
      btn.classList.add("wrong-mark");
    }
  });
}

function replaceWithBackupIfAvailable() {
  if (backupQueue.length > 0) {
    const replacement = backupQueue.shift();
    targetQueue.unshift(replacement);
  }
}

document.getElementById("answerForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (isBusy || !currentQ) return;

  const userAns = ((answerInput?.value || selectedMcqOption) || "").trim();
  if (!userAns) return;

  isBusy = true;
  if (submitAnswerBtn) submitAnswerBtn.disabled = true;
  if (answerInput) answerInput.disabled = true;
  renderLifelines();

  if (feedbackBox) {
    feedbackBox.className = "feedback-box";
    feedbackBox.textContent = "Check kar rahe hain (Hinglish & AI)...";
  }

  const { correct, mode } = await checkAnswerWithAI(
    currentQ.question,
    currentQ.answer,
    userAns
  );

  const tagLabel =
    mode === "hinglish"
      ? "Hinglish / Smart Match"
      : mode === "ai"
      ? "AI Verified"
      : "Checked";

  if (correct) {
    score += 1;
    completedCount += 1;
    highlightMcqResult(userAns);
    if (feedbackBox) {
      feedbackBox.className = "feedback-box ok";
      feedbackBox.textContent = `✓ Sahi jawab! (${tagLabel} • ${currentQ.answer})`;
    }
    isBusy = false;
    nextQuestionBtn?.classList.remove("hidden");
    updateHud();
    return;
  }

  highlightMcqResult(userAns);

  if (currentLevel === 1 && !extraChanceUsed) {
    extraChanceUsed = true;
    isBusy = false;
    if (submitAnswerBtn) submitAnswerBtn.disabled = false;
    if (answerInput) answerInput.disabled = false;
    if (feedbackBox) {
      feedbackBox.className = "feedback-box bad";
      feedbackBox.textContent = `✕ (${tagLabel}) Ek baar galat ho gaya—tumhe 1 extra chance mil raha hai! Dobara try karo.`;
    }
    renderLifelines();
    return;
  }

  replaceWithBackupIfAvailable();
  if (currentLevel === 1) {
    lives = Math.max(1, lives - 1);
    completedCount += 1;
    if (feedbackBox) {
      feedbackBox.className = "feedback-box bad";
      feedbackBox.textContent = `Koi baat nahi, abhi bahut questions hain—yeh question hi galat tha! (${tagLabel} • Answer: ${currentQ.answer})`;
    }
    isBusy = false;
    nextQuestionBtn?.classList.remove("hidden");
    updateHud();
  } else if (currentLevel === 2) {
    lives = 0;
    updateHud();
    showOutSummary(2, "Level 2 mein 1 hi life thi aur ek galti par run out ho gaya.");
  } else {
    completedCount += 1;
    if (feedbackBox) {
      feedbackBox.className = "feedback-box bad";
      feedbackBox.textContent = `✕ (${tagLabel}) Galat jawab! Backup question pool mein add kiya gaya. (Answer: ${currentQ.answer})`;
    }
    isBusy = false;
    nextQuestionBtn?.classList.remove("hidden");
    updateHud();
  }
});

nextQuestionBtn?.addEventListener("click", () => {
  pullNextQuestion();
});

function showOutSummary(lvl, reason) {
  gameCard?.classList.add("hidden");
  summaryCard?.classList.remove("hidden");
  const sTitle = document.getElementById("summaryTitle");
  const sMsg = document.getElementById("summaryMessage");
  const sExt = document.getElementById("summaryExtras");
  const pNext = document.getElementById("proceedNextBtn");
  const rCurr = document.getElementById("retryCurrentBtn");

  if (sTitle) sTitle.textContent = `Level ${lvl} Out!`;
  if (sMsg) sMsg.textContent = reason;
  if (sExt) sExt.textContent = `Score: ${score} | Completed: ${completedCount} / ${TARGET_QUESTIONS}`;
  pNext?.classList.add("hidden");
  if (rCurr) rCurr.onclick = () => startLevel(lvl);
}

function handleLevelComplete() {
  playCelebrationTune();
  spawnRain(["🌸", "🌺", "🌼", "🌹", "🎉"], 38);
  gameCard?.classList.add("hidden");

  const sTitle = document.getElementById("summaryTitle");
  const sMsg = document.getElementById("summaryMessage");
  const sExt = document.getElementById("summaryExtras");
  const pNext = document.getElementById("proceedNextBtn");
  const rCurr = document.getElementById("retryCurrentBtn");

  if (currentLevel === 1) {
    summaryCard?.classList.remove("hidden");
    if (sTitle) sTitle.textContent = "Hurrayyyy! You completed Level 1!";
    if (sMsg) sMsg.textContent = "Bahut pyaara perform kiya! Ab Level 2 ke liye ready ho jaao.";
    if (sExt) sExt.textContent = `Score: ${score} / ${TARGET_QUESTIONS}`;
    if (pNext) {
      pNext.classList.remove("hidden");
      pNext.textContent = "Next Level →";
      pNext.onclick = () => {
        if (SONGS_LIST.length > 0) {
          playTrack(SONGS_FOLDER, SONGS_LIST[0]);
        }
        startLevel(2);
      };
    }
    if (rCurr) rCurr.onclick = () => startLevel(1);
  } else if (currentLevel === 2) {
    summaryCard?.classList.remove("hidden");
    if (sTitle) sTitle.textContent = "Level 2 Complete! ✨";
    if (sMsg) sMsg.textContent = "Tum bahut mehnti aur smarty ho! Thoda rest karo, khana khao, aur mind fresh karo.";
    if (sExt) sExt.textContent = `Score: ${score} / ${TARGET_QUESTIONS}`;
    if (pNext) {
      pNext.classList.remove("hidden");
      pNext.textContent = "Next Level →";
      pNext.onclick = () => startLevel(3);
    }
    if (rCurr) rCurr.onclick = () => startLevel(2);
  } else if (currentLevel === 3) {
    summaryCard?.classList.remove("hidden");
    if (sTitle) sTitle.textContent = "Level 3 (KBC Mode) Complete! 🏆";
    if (sMsg) sMsg.textContent = "Special Treat Basket unlocked: Coffee, Chocolates, Momos, Dry Fruits & Badam + Motivation Songs!";
    if (sExt) sExt.textContent = `Score: ${score} / ${TARGET_QUESTIONS}`;
    if (pNext) {
      pNext.classList.remove("hidden");
      pNext.textContent = "Next Surprise →";
      pNext.onclick = () => {
        openPopup({
          title: "🎁 Next Surprise",
          body: "Ready for next surprise?",
          buttons: [
            {
              label: "Haan, Ready!",
              cls: "btn-gold",
              onClick: () => {
                openPopup({
                  title: "🔥 Next Level Surprise",
                  body: "Are you sure? This one is next level—a nickname, wanna see?",
                  buttons: [
                    {
                      label: "Dekhna Hai!",
                      cls: "btn-crimson",
                      onClick: () => {
                        openPopup({
                          title: "Nickname Revealed: Firki 🌪️",
                          body: "Firki — ghoomti rahegi apni duniya mein / thoughts mein!",
                          buttons: [
                            {
                              label: "Level 4 Finale Chalo →",
                              cls: "btn-emerald",
                              onClick: () => startLevel(4)
                            }
                          ]
                        });
                      }
                    }
                  ]
                });
              }
            }
          ]
        });
      };
    }
    if (rCurr) rCurr.onclick = () => startLevel(3);
  } else {
    finaleCard?.classList.remove("hidden");
    const fText = document.getElementById("finaleText");
    if (fText) {
      fText.textContent = `Zabardast! Tumne poora 'ਪੰਜਾਬੀ ਦਾ ਸਫ਼ਰ' complete kar liya! Final Score: ${score} / ${TARGET_QUESTIONS}. Celebration full on!`;
    }
    spawnRain(["🌸", "🍫", "☕", "🎆", "✨", "🍨", "🎉"], 56);
    const wavy = SONGS_LIST.find((s) => s.file.toLowerCase() === "wavy.mp3");
    if (wavy) {
      playTrack(SONGS_FOLDER, wavy);
    }
  }
}

const bringKnifeBtn = document.getElementById("bringKnifeBtn");
const cutCakeBtn = document.getElementById("cutCakeBtn");
const feedCreamBtn = document.getElementById("feedCreamBtn");
const cakeVisual = document.getElementById("cakeVisual");
const cakeStatus = document.getElementById("cakeStatus");

bringKnifeBtn?.addEventListener("click", () => {
  playCelebrationTune();
  if (cakeVisual) cakeVisual.textContent = "🔪🎂✨";
  if (cakeStatus) cakeStatus.textContent = "Knife aa gayi! Ab vanilla cake cut karo.";
  if (bringKnifeBtn) bringKnifeBtn.disabled = true;
  if (cutCakeBtn) cutCakeBtn.disabled = false;
});

cutCakeBtn?.addEventListener("click", () => {
  spawnRain(["🌸", "🍰", "✨", "🎉"], 24);
  if (cakeVisual) cakeVisual.textContent = "🍰🎂🥳";
  if (cakeStatus) cakeStatus.textContent = "Vanilla cake cut ho gaya! Ab pyaari si bite khilao aur naak/face par vanilla cream lagao.";
  if (cutCakeBtn) cutCakeBtn.disabled = true;
  if (feedCreamBtn) feedCreamBtn.disabled = false;
});

feedCreamBtn?.addEventListener("click", () => {
  playCelebrationTune();
  if (cakeVisual) cakeVisual.textContent = "🍰🍦😊🎆";
  if (cakeStatus) cakeStatus.textContent = "Bite done & naak/face par thodi si vanilla cream lag gayi! Full-on celebration!";
  if (feedCreamBtn) feedCreamBtn.disabled = true;
  spawnRain(["🌸", "🍫", "☕", "🎆", "🍨", "🎉"], 52);
});

document.getElementById("moreFireworksBtn")?.addEventListener("click", () => {
  playCelebrationTune();
  spawnRain(["🌸", "🍫", "☕", "🎆", "✨", "🍨", "🎉"], 45);
});

document.getElementById("replayAllBtn")?.addEventListener("click", () => {
  if (bringKnifeBtn) bringKnifeBtn.disabled = false;
  if (cutCakeBtn) cutCakeBtn.disabled = true;
  if (feedCreamBtn) feedCreamBtn.disabled = true;
  if (cakeVisual) cakeVisual.textContent = "🎂";
  if (cakeStatus) cakeStatus.textContent = "Step 1: Knife le aao vanilla cake cut karne ke liye.";
  startLevel(1);
});

function startLevel(lvl) {
  currentLevel = lvl;
  const seeds = LEVEL_SEEDS[lvl] || LEVELS_BANK[lvl] || LEVEL_SEEDS[1];
  const freshPool = buildUniquePool(seeds, lvl);

  targetQueue = freshPool.slice(0, TARGET_QUESTIONS);
  backupQueue = freshPool.slice(TARGET_QUESTIONS, TARGET_QUESTIONS + BACKUP_QUESTIONS);
  completedCount = 0;
  score = 0;
  lives = lvl === 2 ? 1 : 2;

  summaryCard?.classList.add("hidden");
  finaleCard?.classList.add("hidden");
  gameCard?.classList.remove("hidden");

  if (lvl === 3) {
    openPopup({
      title: "KBC Mode Entry",
      body: "Test kar rahi ho ki nahi? Ismein Muhavre aur Translation hain—options chahiye ya nahi?",
      buttons: [
        {
          label: "Haan, Options Chahiye",
          cls: "btn-gold",
          onClick: () => {
            level3AllowMcq = true;
            pullNextQuestion();
          }
        },
        {
          label: "Nahi, Bina Options",
          cls: "btn-crimson",
          onClick: () => {
            level3AllowMcq = false;
            pullNextQuestion();
          }
        }
      ]
    });
  } else {
    pullNextQuestion();
  }
}

document.getElementById("restartLevelBtn")?.addEventListener("click", () => startLevel(currentLevel));
document.getElementById("levelButtons")?.addEventListener("click", (e) => {
  const btn = e.target.closest(".level-btn");
  if (!btn) return;
  startLevel(Number(btn.dataset.level));
});

document.getElementById("startChallengeBtn")?.addEventListener("click", () => {
  document.getElementById("openingModal")?.classList.add("hidden");
  startLevel(1);
});