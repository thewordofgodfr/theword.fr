import type { BibleChapter, Language } from '../types/bible';

// Set to false to hide the study link in both reading toolbars.
export const GOOGLE_VERSE_STUDY_ENABLED = true;

const prompts: Record<Language, string> = {
  fr: 'Explique en français le passage suivant. Situe le livre et le chapitre, puis explique le sens des versets sélectionnés. Compare les mots importants au texte hébreu, araméen ou grec pertinent. Distingue le sens explicite des interprétations et cite tes sources.',
  en: 'Explain this passage in English. Give the book and chapter context, explain the selected verses, compare key wording with the relevant original text, distinguish interpretation from explicit meaning, and cite sources.',
  de: 'Erkläre die ausgewählten Verse auf Deutsch im Kontext von Buch und Kapitel. Vergleiche wichtige Wörter mit dem Urtext, unterscheide Textaussage und Auslegung und nenne Quellen.',
  es: 'Explica en español los versículos seleccionados en el contexto del libro y del capítulo. Compara los términos clave con el texto original, distingue el sentido explícito de la interpretación y cita fuentes.',
  it: 'Spiega in italiano i versetti scelti nel contesto del libro e del capitolo. Confronta le parole chiave con il testo originale, distingui il senso esplicito dalle interpretazioni e cita le fonti.',
  pt: 'Explica em português os versículos selecionados no contexto do livro e do capítulo. Compara os termos principais com o texto original, distingue o sentido explícito das interpretações e cita as fontes.',
  ru: 'Объясни по-русски выбранные стихи в контексте книги и главы. Сравни ключевые слова с оригиналом, отличай прямой смысл от толкований и укажи источники.',
  ar: 'اشرح الآيات المختارة بالعربية في سياق السفر والإصحاح. قارن الكلمات الأساسية بالنص الأصلي وميّز بين المعنى الصريح والتفسير واذكر المصادر.',
  hi: 'चुनी हुई आयतों को पुस्तक और अध्याय के संदर्भ में हिंदी में समझाएँ। मुख्य शब्दों की तुलना मूल पाठ से करें, स्पष्ट अर्थ और व्याख्या में अंतर बताएँ और स्रोत दें।',
  id: 'Jelaskan ayat pilihan dalam bahasa Indonesia sesuai konteks kitab dan pasal. Bandingkan istilah penting dengan teks asli, bedakan makna tersurat dari penafsiran, dan sertakan sumber.',
  sw: 'Eleza kwa Kiswahili mistari iliyochaguliwa katika muktadha wa kitabu na sura. Linganisha maneno muhimu na matini asilia, tofautisha maana ya wazi na tafsiri, na taja vyanzo.',
  tr: 'Seçili ayetleri kitap ve bölüm bağlamında Türkçe açıkla. Önemli sözcükleri özgün metinle karşılaştır, açık anlamı yorumlardan ayır ve kaynak göster.',
  ja: '選んだ聖句を書と章の文脈に沿って日本語で説明してください。重要語を原文と比較し、本文に明記されたことと解釈を区別して、出典を示してください。',
  ko: '선택한 성경 구절을 해당 책과 장의 문맥에 따라 한국어로 설명해 주세요. 핵심 단어를 원문과 비교하고 명시된 의미와 해석을 구분하며 출처를 제시해 주세요.',
  yo: 'Ṣàlàyé àwọn ẹsẹ tí a yàn ní Yorùbá, ní àyíká ìwé àti orí náà. Fi àwọn ọ̀rọ̀ pàtàkì wé èdè ìpilẹ̀, ya ohun tí ẹsẹ náà sọ kedere sọ́tọ̀ kúrò nínú ìtumọ̀, kí o sì tọ́ka sí àwọn orísun.',
  zh: '请用中文结合本书和本章的背景解释所选经文，将关键词与原文比较，区分经文明说的内容和诠释，并注明来源。',
  el: 'Εξήγησε στα ελληνικά τα επιλεγμένα εδάφια στα συμφραζόμενα του βιβλίου και του κεφαλαίου. Σύγκρινε βασικές λέξεις με το πρωτότυπο, ξεχώρισε το ρητό νόημα από την ερμηνεία και παράθεσε πηγές.',
  he: 'הסבר בעברית את הפסוקים שנבחרו בהקשר של הספר והפרק. השווה מילות מפתח לנוסח המקורי, הבחן בין האמור במפורש לבין פרשנות וציין מקורות.',
};

export function googleVerseStudyUrl(lang: Language, book: string, chapter: BibleChapter, selection: number[], ranges: string) {
  const verses = chapter.verses.filter(v => selection.includes(v.verse));
  const reference = book + ' ' + chapter.chapter + ':' + ranges;
  const url = new URL('https://www.google.com/search');
  url.searchParams.set('udm', '50');
  url.searchParams.set('hl', lang);
  const query = prompts[lang] + '\n' + reference;
  url.searchParams.set('q', query + '\n' + verses.map(v => v.verse + ' ' + v.text).join('\n'));
  // Long selections can exceed the search service's URL limit. Keep all verse references.
  if (url.href.length > 7500) url.searchParams.set('q', query);
  return url.href;
}
