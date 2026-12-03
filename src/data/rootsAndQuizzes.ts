import { QuizQuestion, RootEntry } from '../types/quran';

export const SURAH_QUIZZES: Record<number, QuizQuestion[]> = {
  1: [
    {
      id: 'q1-1',
      surahNumber: 1,
      arabicPrompt: 'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ',
      questionIndian: 'In "ٱلْعَٰلَمِينَ", what does the Khada Zabar (ـٰ) above ع tell you to do, and which Makhraj starts the word?',
      questionArab: 'In "ٱلْعَٰلَمِينَ", how many harakat does Alif Khanjariyyah take, and where is ع articulated?',
      options: [
        {
          id: 'a',
          indianText: 'Stretch 2 counts (Madd) & articulate ع from middle throat (Wasat al-Halq)',
          arabText: '2 harakat Madd Tabee‘ee & Wasat al-Halq (middle throat)',
        },
        {
          id: 'b',
          indianText: 'Read quickly in 1 count & pronounce ع like a soft Urdu Alif',
          arabText: '1 harakah short Fathah & Aqsa al-Halq glottal stop',
        },
        {
          id: 'c',
          indianText: 'Add a nasal Ghunnah & bounce with Qalqalah',
          arabText: '2 harakat Ghunnah & Qalqalah Sughra',
        },
      ],
      correctOptionId: 'a',
      explanationIndian:
        'Khada Zabar (ـٰ) always stretches for 2 counts like an Alif, and ع is a true middle-throat (Halaqi) letter.',
      explanationArab:
        'Alif Khanjariyyah equals a natural 2-harakat Madd Tabee‘ee, while ‘Ayn originates in Wasat al-Halq.',
    },
    {
      id: 'q1-2',
      surahNumber: 1,
      arabicPrompt: 'مَٰلِكِ يَوْمِ ٱلدِّينِ',
      questionIndian: 'Which word in Al-Fatihah 1:4 means "Master / Sovereign of", and how is مَٰ read?',
      questionArab: 'Identify the meaning and root of "مَٰلِكِ" in Al-Fatihah 1:4.',
      options: [
        {
          id: 'a',
          indianText: 'مَٰلِكِ (Maalik) — Master/Sovereign; stretched 2 counts due to Khada Zabar',
          arabText: 'مَٰلِكِ (Root م-ل-ك) — Sovereign; 2-harakat Alif Khanjariyyah',
        },
        {
          id: 'b',
          indianText: 'يَوْمِ (Yawm) — Mercy; read with Ghunnah',
          arabText: 'يَوْمِ (Root ي-و-م) — Mercy; Madd Muttasil',
        },
        {
          id: 'c',
          indianText: 'ٱلدِّينِ (Ad-Deen) — Night; read with heavy Tafkheem',
          arabText: 'ٱلدِّينِ (Root د-ي-ن) — Night; Tafkheem on Daal',
        },
      ],
      correctOptionId: 'a',
      explanationIndian: 'مَٰلِكِ (Maalik) comes from م ل ك (ownership) and has Khada Zabar on Meem.',
      explanationArab: 'مَٰلِكِ derives from root م-ل-ك (sovereignty), lengthened 2 harakat by Alif Khanjariyyah.',
    },
    {
      id: 'q1-3',
      surahNumber: 1,
      arabicPrompt: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
      questionIndian: 'After "Iyyāka naʿbudu wa-iyyāka nastaʿīn" (1:5), which Ayah comes next in Al-Fatihah?',
      questionArab: 'Complete the Hifz sequence: which Ayah directly follows Al-Fatihah 1:5?',
      options: [
        {
          id: 'a',
          indianText: 'ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ (Guide us to the straight path)',
          arabText: 'ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ (Ihdinā ṣ-ṣirāṭa l-mustaqīm)',
        },
        {
          id: 'b',
          indianText: 'مَٰلِكِ يَوْمِ ٱلدِّينِ (Sovereign of the Day of Recompense)',
          arabText: 'مَٰلِكِ يَوْمِ ٱلدِّينِ (Māliki yawmi d-dīn)',
        },
        {
          id: 'c',
          indianText: 'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ (Praise be to Allah)',
          arabText: 'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ (Al-ḥamdu lillāhi Rabbi l-ʿālamīn)',
        },
      ],
      correctOptionId: 'a',
      explanationIndian: 'After pledging worship & seeking help (1:5), we immediately ask for guidance in 1:6.',
      explanationArab: '1:6 ("Ihdinā ṣ-ṣirāṭa l-mustaqīm") is the petition that follows the pledge in 1:5.',
    },
  ],
  2: [
    {
      id: 'q2-1',
      surahNumber: 2,
      arabicPrompt: 'سِنَةٌ وَلَا نَوْمٌ',
      questionIndian: 'In "سِنَةٌ وَلَا", why do we merge Do Pesh (ـٌ) into و with a nasal sound?',
      questionArab: 'Which Tajweed rule applies at the junction of "سِنَةٌ وَلَا"?',
      options: [
        {
          id: 'a',
          indianText: 'Idgham with Ghunnah — Tanween followed by و blends with a 2-beat nasal hum',
          arabText: 'Idgham bi-Ghunnah — Tanween Damm merges into Waw for 2 harakat',
        },
        {
          id: 'b',
          indianText: 'Qalqalah — Bounce the Taa Marbutah at the end',
          arabText: 'Qalqalah Kubra on Taa Marbutah',
        },
        {
          id: 'c',
          indianText: 'Izhar — Pronounce a sharp "n" clearly without any blending',
          arabText: 'Izhar Halqi without nasalization',
        },
      ],
      correctOptionId: 'a',
      explanationIndian: 'When Tanween (Do Zabar/Zer/Pesh) meets ي ن م و, we blend it with a 2-count Ghunnah!',
      explanationArab: 'Waw is part of ينمو (Idgham bi-Ghunnah), requiring 2 harakat of Khayshoom nasalization.',
    },
    {
      id: 'q2-2',
      surahNumber: 2,
      arabicPrompt: 'وَلَا يَـُٔودُهُۥ حِفْظُهُمَا',
      questionIndian: 'What does "وَلَا يَـُٔودُهُۥ حِفْظُهُمَا" mean in Ayat al-Kursi?',
      questionArab: 'Select the accurate translation of "وَلَا يَـُٔودُهُۥ حِفْظُهُمَا".',
      options: [
        {
          id: 'a',
          indianText: 'And their preservation/protection tires Him not',
          arabText: 'And the preservation of both (heavens & earth) tires Him not',
        },
        {
          id: 'b',
          indianText: 'And neither drowsiness overtakes Him nor sleep',
          arabText: 'Neither slumber overtakes Him nor sleep',
        },
        {
          id: 'c',
          indianText: 'Who can intercede with Him except by His leave',
          arabText: 'Intercession only occurs by His permission',
        },
      ],
      correctOptionId: 'a',
      explanationIndian: 'حِفْظ (Hifz) means guarding/preservation; guarding the heavens and earth causes Allah zero fatigue.',
      explanationArab: 'From root ح-ف-ظ (preservation) and أ-و-د (burdening): maintaining all creation is effortless for Allah.',
    },
    {
      id: 'q2-3',
      surahNumber: 2,
      arabicPrompt: 'ٱلْحَىُّ ٱلْقَيُّومُ',
      questionIndian: 'Which vowel/sign appears on both يّ in ٱلْحَىُّ and ٱلْقَيُّومُ?',
      questionArab: 'What harakah & gemination mark sits on the Yaa in ٱلْحَىُّ and ٱلْقَيُّومُ?',
      options: [
        {
          id: 'a',
          indianText: 'Tashdeed with Pesh (ـُّ) — double-press Yaa then round into Pesh',
          arabText: 'Shaddah with Dammah (ـُّ) — geminated Yaa followed by Dammah',
        },
        {
          id: 'b',
          indianText: 'Jazm (ـْ) with Khada Zabar',
          arabText: 'Sukoon with Alif Khanjariyyah',
        },
        {
          id: 'c',
          indianText: 'Do Zer (ـٍ)',
          arabText: 'Tanween Kasr',
        },
      ],
      correctOptionId: 'a',
      explanationIndian: 'Tashdeed + Pesh (ـُّ) means you press the Yaa twice and round your lips for the "u" sound.',
      explanationArab: 'Shaddah with Dammah doubles the Yaa (Saakin + Mutaharrik bi-Damm).',
    },
  ],
  112: [
    {
      id: 'q112-1',
      surahNumber: 112,
      arabicPrompt: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ',
      questionIndian: 'When stopping at the end of "أَحَدٌ", what rule applies to the final د?',
      questionArab: 'Upon Waqf at "أَحَدٌ", which Tajweed rule applies to the final Daal?',
      options: [
        {
          id: 'a',
          indianText: 'Qalqalah — Give a crisp bouncing echo on دْ (dropping Do Pesh)',
          arabText: 'Qalqalah Kubra — Strong echoing release on Daal Saakinah',
        },
        {
          id: 'b',
          indianText: 'Ghunnah — Hum in the nose for 2 beats',
          arabText: 'Ghunnah from Al-Khayshoom for 2 harakat',
        },
        {
          id: 'c',
          indianText: 'Madd Lazim — Stretch for 6 counts',
          arabText: '6-harakat Madd Lazim',
        },
      ],
      correctOptionId: 'a',
      explanationIndian: 'د is one of the 5 Qalqalah letters (ق ط ب ج د). Stopping turns its vowel into Jazm, triggering Qalqalah!',
      explanationArab: 'Stopping on Daal produces a clear Qalqalah Kubra echo without any Tanween.',
    },
    {
      id: 'q112-2',
      surahNumber: 112,
      arabicPrompt: 'وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ',
      questionIndian: 'How is "يَكُن لَّهُۥ" pronounced smoothly according to Tajweed?',
      questionArab: 'Identify the rule at "يَكُن لَّهُۥ" in Surah Al-Ikhlas 112:4.',
      options: [
        {
          id: 'a',
          indianText: 'Idgham without Ghunnah — Merge نْ completely into لَّ ("yakul-lahuu")',
          arabText: 'Idgham Kamil bila Ghunnah — Noon merges completely into Laam',
        },
        {
          id: 'b',
          indianText: 'Ikhfa — Hide نْ in the nose',
          arabText: 'Ikhfa Haqiqi with 2-harakat Ghunnah',
        },
        {
          id: 'c',
          indianText: 'Qalqalah on Noon',
          arabText: 'Qalqalah Sughra on Noon',
        },
      ],
      correctOptionId: 'a',
      explanationIndian: 'Before ل and ر, Noon Sakinah merges 100% without any nasal hum: "yakul-lahuu".',
      explanationArab: 'Idgham Kamil bila Ghunnah occurs whenever Noon Sakinah precedes Laam or Raa.',
    },
    {
      id: 'q112-3',
      surahNumber: 112,
      arabicPrompt: 'ٱللَّهُ ٱلصَّمَدُ',
      questionIndian: 'What does "ٱلصَّمَدُ" (As-Samad) mean?',
      questionArab: 'What is the meaning of Allah’s Name "ٱلصَّمَدُ" in 112:2?',
      options: [
        {
          id: 'a',
          indianText: 'The Eternal Refuge / Self-Sufficient Whom all creation needs',
          arabText: 'The Eternal, Self-Sufficient Refuge upon whom all depend',
        },
        {
          id: 'b',
          indianText: 'The Dawn / Daybreak',
          arabText: 'The Splitter of Daybreak',
        },
        {
          id: 'c',
          indianText: 'The Whisperer',
          arabText: 'The Retreating Whisperer',
        },
      ],
      correctOptionId: 'a',
      explanationIndian: 'As-Samad means completely self-sufficient and free of need, while every creature turns to Him.',
      explanationArab: 'Root ص-م-د denotes absolute permanence and refuge sought by all created beings.',
    },
  ],
};

export function getQuizForSurah(surahNumber: number): QuizQuestion[] {
  if (SURAH_QUIZZES[surahNumber]) {
    return SURAH_QUIZZES[surahNumber];
  }
  return [
    {
      id: `generic-${surahNumber}-1`,
      surahNumber,
      arabicPrompt: 'قُطْبُ جَدّ',
      questionIndian: 'Which 5 letters trigger Qalqalah (Echo Bounce) when they carry a Jazm (ـْ) or stop at the end of a verse?',
      questionArab: 'Which 5 consonants belong to Huruf al-Qalqalah when Saakinah or stopped upon?',
      options: [
        { id: 'a', indianText: 'ق ط ب ج د (Qutbu Jadd)', arabText: 'ق، ط، ب، ج، د (Qutbu Jadd)' },
        { id: 'b', indianText: 'ء هـ ع ح غ خ (Throat letters)', arabText: 'ء، هـ، ع، ح، غ، خ (Huruf al-Halq)' },
        { id: 'c', indianText: 'ي ر م ل و ن (Yarmaloon)', arabText: 'ي، ر، م، ل، و، ن (Yarmaloon)' },
      ],
      correctOptionId: 'a',
      explanationIndian: 'Remember "Qutbu Jadd" (ق ط ب ج د)—these 5 letters bounce lightly when Saakin.',
      explanationArab: 'The five Qalqalah letters are collected in the mnemonic قُطْبُ جَدّ.',
    },
    {
      id: `generic-${surahNumber}-2`,
      surahNumber,
      arabicPrompt: 'ـَ  ـِ  ـُ',
      questionIndian: 'Match the three foundational short harakat in Noorani Qaida order (top, bottom, curled top):',
      questionArab: 'Identify the three primary short Harakat in order (above, below, curled above):',
      options: [
        { id: 'a', indianText: 'Zabar (ـَ), Zer (ـِ), Pesh (ـُ)', arabText: 'Fathah (ـَ), Kasrah (ـِ), Dammah (ـُ)' },
        { id: 'b', indianText: 'Jazm, Tashdeed, Madd', arabText: 'Sukoon, Shaddah, Maddah' },
        { id: 'c', indianText: 'Ghunnah, Idgham, Ikhfa', arabText: 'Ghunnah, Idgham, Ikhfa' },
      ],
      correctOptionId: 'a',
      explanationIndian: 'Zabar sits above ("a"), Zer sits below ("i"), and Pesh curls above ("u").',
      explanationArab: 'Fathah (/a/), Kasrah (/i/), and Dammah (/u/) form the three short vowels.',
    },
    {
      id: `generic-${surahNumber}-3`,
      surahNumber,
      arabicPrompt: 'نّ  مّ',
      questionIndian: 'When Noon (نّ) or Meem (مّ) carry a Tashdeed (ـّ), how long do you hold the nasal Ghunnah?',
      questionArab: 'What is the required duration of Ghunnah on Noon or Meem Mushaddadah?',
      options: [
        { id: 'a', indianText: '2 counts (beats) inside the nose (Ghunnah)', arabText: '2 harakat of nasalization from Al-Khayshoom' },
        { id: 'b', indianText: '0 counts — skip quickly', arabText: '0 harakat — Izhar without pause' },
        { id: 'c', indianText: '6 counts mandatory Madd', arabText: '6 harakat Madd Lazim' },
      ],
      correctOptionId: 'a',
      explanationIndian: 'Noon Mushaddadah and Meem Mushaddadah always receive a warm 2-beat Ghunnah.',
      explanationArab: 'Mushaddadah Noon and Meem hold the highest degree of 2-harakat Ghunnah.',
    },
  ];
}

export const QURANIC_ROOTS: RootEntry[] = [
  {
    root: 'ر ح م',
    translit: 'R-Ḥ-M',
    coreMeaning: 'Enveloping, tender, nurturing mercy',
    urduGloss: 'رحمت، مہربانی، شفقت',
    occurrencesApprox: '339+ times in the Qur’an',
    derivatives: [
      { arabic: 'ٱلرَّحْمَٰنِ', meaning: 'The Entirely Merciful (to all creation)' },
      { arabic: 'ٱلرَّحِيمِ', meaning: 'The Especially Merciful (continuous care)' },
      { arabic: 'رَحْمَةً', meaning: 'Mercy / Compassion' },
    ],
    surahRef: 1,
  },
  {
    root: 'ح م د',
    translit: 'Ḥ-M-D',
    coreMeaning: 'Loving praise paired with heartfelt gratitude',
    urduGloss: 'تعریف اور شکرگزاری',
    occurrencesApprox: '63+ times in the Qur’an',
    derivatives: [
      { arabic: 'ٱلْحَمْدُ', meaning: 'All praise & gratitude' },
      { arabic: 'مُحَمَّدٌ', meaning: 'The Praised One (ﷺ)' },
      { arabic: 'حَمِيدٌ', meaning: 'All-Praiseworthy' },
    ],
    surahRef: 1,
  },
  {
    root: 'ع ب د',
    translit: '‘-B-D',
    coreMeaning: 'Devoted worship, humble servitude, obedience',
    urduGloss: 'بندگی، عبادت، اطاعت',
    occurrencesApprox: '275+ times in the Qur’an',
    derivatives: [
      { arabic: 'نَعْبُدُ', meaning: 'We worship' },
      { arabic: 'عَبْدٌ', meaning: 'Devoted servant' },
      { arabic: 'عِبَادَة', meaning: 'Worship' },
    ],
    surahRef: 1,
  },
  {
    root: 'ه د ي',
    translit: 'H-D-Y',
    coreMeaning: 'Gentle guidance, showing and keeping one on the path',
    urduGloss: 'ہدایت، سیدھی راہ دکھانا',
    occurrencesApprox: '316+ times in the Qur’an',
    derivatives: [
      { arabic: 'ٱهْدِنَا', meaning: 'Guide us!' },
      { arabic: 'هُدًى', meaning: 'Guidance' },
      { arabic: 'ٱلْهَادِي', meaning: 'The Guide' },
    ],
    surahRef: 1,
  },
  {
    root: 'ع ل م',
    translit: '‘-L-M',
    coreMeaning: 'Knowledge, signposts, realms of existence',
    urduGloss: 'علم، جاننا، تمام جہان',
    occurrencesApprox: '854+ times in the Qur’an',
    derivatives: [
      { arabic: 'ٱلْعَٰلَمِينَ', meaning: 'All the worlds' },
      { arabic: 'يَعْلَمُ', meaning: 'He knows completely' },
      { arabic: 'عِلْمِهِۦ', meaning: 'His knowledge' },
    ],
    surahRef: 2,
  },
  {
    root: 'ح ف ظ',
    translit: 'Ḥ-F-Ẓ',
    coreMeaning: 'Guarding, preserving, memorizing faithfully',
    urduGloss: 'حفاظت کرنا، یاد رکھنا',
    occurrencesApprox: '44+ times in the Qur’an',
    derivatives: [
      { arabic: 'حِفْظُهُمَا', meaning: 'Preservation of both' },
      { arabic: 'حَافِظٌ', meaning: 'Protector / Memorizer' },
    ],
    surahRef: 2,
  },
  {
    root: 'ص م د',
    translit: 'Ṣ-M-D',
    coreMeaning: 'Absolute self-sufficiency; the Refuge everyone turns to',
    urduGloss: 'بے نیاز، سب کا سہارا',
    occurrencesApprox: '1 unique occurrence (112:2)',
    derivatives: [{ arabic: 'ٱلصَّمَدُ', meaning: 'The Eternal Refuge' }],
    surahRef: 112,
  },
  {
    root: 'ع و ذ',
    translit: '‘-W-DH',
    coreMeaning: 'Seeking immediate shelter and protection',
    urduGloss: 'پناہ مانگنا',
    occurrencesApprox: '17+ times in the Qur’an',
    derivatives: [
      { arabic: 'أَعُوذُ', meaning: 'I seek refuge' },
      { arabic: 'مَعَاذَ ٱللَّهِ', meaning: 'Allah forbid / refuge in Allah' },
    ],
    surahRef: 113,
  },
];
