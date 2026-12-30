// 100 Authentic Hindustani (50) & Carnatic (50) Rāgas with Just Intonation ratios
export const SWARA_RATIOS = {
  "P.": 3 / 4,
  "d.": 4 / 5,
  "D.": 5 / 6,
  "n.": 9 / 10,
  "N.": 15 / 16,
  "S": 1.0,
  "r": 16 / 15,
  "R": 9 / 8,
  "g": 6 / 5,
  "G": 5 / 4,
  "M": 4 / 3,
  "M#": 45 / 32,
  "P": 3 / 2,
  "d": 8 / 5,
  "D": 5 / 3,
  "n": 9 / 5,
  "N": 15 / 8,
  "S'": 2.0,
  "R'": 9 / 4,
};

export const SWARA_LABELS = {
  "P.": "Pa (mandra)",
  "d.": "dha (mandra komal)",
  "D.": "Dha (mandra)",
  "n.": "ni (mandra komal)",
  "N.": "Ni (mandra)",
  "S": "Sa (Shadja)",
  "r": "re (komal Rishabh)",
  "R": "Re (Shuddha Rishabh)",
  "g": "ga (komal Gandhar)",
  "G": "Ga (Shuddha Gandhar)",
  "M": "Ma (Shuddha Madhyam)",
  "M#": "Ma (Tivra Madhyam)",
  "P": "Pa (Pancham)",
  "d": "dha (komal Dhaivat)",
  "D": "Dha (Shuddha Dhaivat)",
  "n": "ni (komal Nishad)",
  "N": "Ni (Shuddha Nishad)",
  "S'": "Sa' (Taar Shadja)",
  "R'": "Re' (Taar Rishabh)",
};

export const SRUTIS = [
  { id: "C", label: "C (130.8 Hz)", hz: 130.81 },
  { id: "C#", label: "C# / Kali 1 (138.6 Hz)", hz: 138.59 },
  { id: "D", label: "D / Safed 2 (146.8 Hz)", hz: 146.83 },
  { id: "Eb", label: "D# / Kali 2 (155.6 Hz)", hz: 155.56 },
  { id: "E", label: "E (164.8 Hz)", hz: 164.81 },
  { id: "F", label: "F (174.6 Hz)", hz: 174.61 },
  { id: "G", label: "G / Pancham (196.0 Hz)", hz: 196.0 },
  { id: "A", label: "A (220.0 Hz)", hz: 220.0 },
];

// Compact musicological tuple -> full Raga object:
// [id, name, devanagari, tradition, parent, prahara, rasa, vadi, samvadi, aroStr, avaStr, pakad, tanpura, tala, inst, notes]
const RAGA_TUPLES = [
  // ==================== HINDUSTANI (50) ====================
  ["yaman", "Rāga Yaman", "यमन", "Hindustani", "Kalyan Thaat", "Evening (6 PM – 9 PM)", "Serene, Devotional, Romantic (Śṛṅgāra / Bhakti)", "G (Gandhar)", "N (Nishad)", "N. R G M# D N S'", "S' N D P M# G R S", "N. R G M# P, M# G R, N. R S", "P", "teental", "sitar", "Kalyan Thaat with luminous tivra Ma, signature opening from lower Ni (N. R G), graceful meend glides."],
  ["bhairav", "Rāga Bhairav", "भैरव", "Hindustani", "Bhairav Thaat", "Dawn (4 AM – 7 AM)", "Majestic, Contemplative, Awe (Gambhīra / Śānta)", "d (Komal Dhaivat)", "r (Komal Rishabh)", "S r G M P d N S'", "S' N d P M G r S", "G M d P, G M r S", "P", "ektaal", "bansuri", "Dawn raga with slow andolan on komal Re and komal Dha, solemn meditative gravity."],
  ["ahir_bhairav", "Rāga Ahir Bhairav", "अहीर भैरव", "Hindustani", "Bhairav Thaat", "Early Morning (6 AM – 9 AM)", "Warm, Pastoral, Soulful (Bhakti / Karuṇa)", "M (Madhyam)", "S (Shadja)", "S r G M P D n S'", "S' n D P M G r S", "S r G M, M G r S, n. D. n. S", "P", "teental", "bansuri", "Morning raga blending Bhairav's komal Re with Kafi's shuddha Dha and komal Ni."],
  ["todi", "Rāga Miyan ki Todi", "मियाँ की तोड़ी", "Hindustani", "Todi Thaat", "Late Morning (9 AM – 12 PM)", "Poignant, Devotional, Intense (Karuṇa / Bhakti)", "d (Komal Dhaivat)", "g (Komal Gandhar)", "S r g M# P d N S'", "S' N d P M# g r S", "d. N. S r g, r g M# d, M# g r S", "P", "ektaal", "sarod", "Late-morning jewel with komal Re, komal Ga, tivra Ma, and komal Dha; aching microtonal slides."],
  ["bhimpalasi", "Rāga Bhimpalasi", "भीमपलासी", "Hindustani", "Kafi Thaat", "Afternoon (1 PM – 4 PM)", "Yearning, Tender, Melancholic (Karuṇa / Śṛṅgāra)", "M (Madhyam)", "S (Shadja)", "n. S g M P n S'", "S' n D P M g R S", "n. S g M P, g M g R S", "P", "rupak", "bansuri", "Afternoon raga with tender komal Ga and komal Ni, pentatonic ascent and heptatonic descent."],
  ["marwa", "Rāga Marwa", "मारवा", "Hindustani", "Marwa Thaat", "Sunset / Dusk (5 PM – 7 PM)", "Restless, Twilight Solitude (Vairāgya)", "r (Komal Rishabh)", "D (Shuddha Dhaivat)", "N. r G M# D N S'", "S' N D M# G r S", "D M# G r, G M# D, M# G r S", "M", "ektaal", "sarod", "Dusk raga omitting Pancham completely, hovering poignantly around komal Re and shuddha Dha."],
  ["puriya_dhanashree", "Rāga Puriya Dhanashree", "पूरिया धनाश्री", "Hindustani", "Poorvi Thaat", "Sunset / Twilight (5 PM – 8 PM)", "Deep, Devotional, Longing (Bhakti / Karuṇa)", "P (Pancham)", "r (Komal Rishabh)", "N. r G M# P d N S'", "S' N d P M# G M# r G r S", "N. r G M# P, d P M# G, M# r G r S", "P", "jhaptal", "sitar", "Twilight Poorvi-thaat raga with komal Re, tivra Ma, and komal Dha; dramatic emotional depth."],
  ["bhupali", "Rāga Bhupali", "भूपाली", "Hindustani", "Kalyan Thaat", "Early Night (7 PM – 10 PM)", "Peaceful, Auspicious, Pure (Śānta / Bhakti)", "G (Gandhar)", "D (Dhaivat)", "S R G P D S'", "S' D P G R S", "G R S D. S R G, P G D P G R S", "P", "teental", "santoor", "Pure pentatonic (Audava) evening raga omitting Ma and Ni, sparkling crystalline resonance."],
  ["malkauns", "Rāga Malkauns", "मालकौंस", "Hindustani", "Bhairavi Thaat", "Midnight (12 AM – 3 AM)", "Profound, Hypnotic, Meditative (Gambhīra / Śānta)", "M (Madhyam)", "S (Shadja)", "n. S g M d n S'", "S' n d M g S", "M g M d n d M g S", "M", "ektaal", "rudra_veena", "Ancient midnight pentatonic raga omitting Re and Pa, tuned to Sa-Ma-Sa-Sa drone."],
  ["darbari", "Rāga Darbari Kanada", "दरबारी कानड़ा", "Hindustani", "Asavari Thaat", "Midnight (12 AM – 3 AM)", "Regal, Grave, Heroic Pathos (Gambhīra / Vīra)", "R (Rishabh)", "P (Pancham)", "N. S R g M P d n S'", "S' d n P M P g M R S", "R g R S, d. n. S R, M P d n P", "P", "ektaal", "sarod", "Tansen's midnight court raga with deep slow andolan on atikomal Ga and komal Dha."],
  ["miyan_malhar", "Rāga Miyan ki Malhar", "मियाँ की मल्हार", "Hindustani", "Kafi Thaat", "Monsoon / Any Rainy Hour", "Dramatic, Lush, Monsoon Majesty (Vīra / Śṛṅgāra)", "M (Madhyam)", "S (Shadja)", "S R M P n D N S'", "S' n P M P g M R S", "M R P, g M R S, n D N S'", "P", "teental", "sitar", "Tansen's monsoon raga using both komal and shuddha Ni with thunderous gamak phrases."],
  ["desh", "Rāga Desh", "देश", "Hindustani", "Khamaj Thaat", "Late Evening (9 PM – 12 AM)", "Romantic, Nostalgic, Patriotic (Śṛṅgāra)", "R (Rishabh)", "P (Pancham)", "S R M P N S'", "S' n D P M G R G N. S", "R M P N S', R' n D P, M G R", "P", "rupak", "bansuri", "Beloved monsoon/evening raga ascending with shuddha Ni and descending tenderly through komal Ni."],
  ["khamaj", "Rāga Khamaj", "खमाज", "Hindustani", "Khamaj Thaat", "Late Evening (9 PM – 12 AM)", "Graceful, Playful, Romantic (Śṛṅgāra)", "G (Gandhar)", "N (Nishad)", "S G M P D N S'", "S' n D P M G R S", "G M P D N S', n D P M G", "P", "teental", "sitar", "Lyrical semi-classical thumri raga contrasting bright shuddha Ni in ascent with soft komal Ni in descent."],
  ["bhairavi", "Rāga Bhairavi", "भैरवी", "Hindustani", "Bhairavi Thaat", "Morning / Concert Finale", "Devotional, Compassionate, Bittersweet (Karuṇa / Bhakti)", "M (Madhyam)", "S (Shadja)", "S r g M P d n S'", "S' n d P M g r S", "M g r S, d. n. S r g M", "P", "teental", "sitar", "Queen of concert finales using all four komal swaras (r, g, d, n) with soulful lyrical freedom."],
  ["bageshri", "Rāga Bageshri", "बागेश्री", "Hindustani", "Kafi Thaat", "Midnight (10 PM – 1 AM)", "Longing, Tender, Night Serenity (Śṛṅgāra / Karuṇa)", "M (Madhyam)", "S (Shadja)", "n. S g M D n S'", "S' n D M P D g M R S", "D. n. S M, M g M D n D M", "P", "teental", "bansuri", "Midnight raga omitting Pa in ascent and resting tenderly on Ma and Dha."],
  ["bihag", "Rāga Bihag", "बिहाग", "Hindustani", "Bilawal Thaat", "Late Evening (9 PM – 12 AM)", "Joyful, Romantic, Expressive (Śṛṅgāra)", "G (Gandhar)", "N (Nishad)", "N. S G M P N S'", "S' N D P M# G M G R S", "N. S G M P, M# G M G R S", "P", "teental", "sitar", "Romantic night raga using shuddha Ma prominently with delicate touches of tivra Ma."],
  ["kedar", "Rāga Kedar", "केदार", "Hindustani", "Kalyan Thaat", "Evening (7 PM – 10 PM)", "Devotional, Majestic, Soothing (Bhakti / Śānta)", "M (Madhyam)", "S (Shadja)", "S M, M P D P N D S'", "S' N D P M# P D P M, R S", "S M, M P M# P D P M, R S", "P", "teental", "sitar", "Vakra evening raga opening on S-M with iconic M-P-M#-P swings."],
  ["durga", "Rāga Durga", "दुर्गा", "Hindustani", "Bilawal Thaat", "Late Evening (9 PM – 12 AM)", "Crisp, Heroic, Auspicious (Vīra / Śānta)", "M (Madhyam)", "S (Shadja)", "S R M P D S'", "S' D P M R S", "R M P D M R, D. S", "P", "teental", "santoor", "Pure Audava pentatonic raga omitting Ga and Ni, bright folk-classical clarity."],
  ["shivaranjani", "Rāga Shivaranjani", "शिवरंजनी", "Hindustani", "Kafi Thaat", "Midnight (10 PM – 1 AM)", "Poignant, Soulful, Yearning (Karuṇa)", "P (Pancham)", "S (Shadja)", "S R g P D S'", "S' D P g R S", "S R g P D, P g R S", "P", "rupak", "bansuri", "Pentatonic raga mirroring Bhupali with a single poignant komal Ga."],
  ["pilu", "Rāga Pilu", "पीलू", "Hindustani", "Kafi Thaat", "Afternoon / Anytime", "Playful, Sweet, Folk-Lyrical (Śṛṅgāra)", "g (Komal Gandhar)", "N (Nishad)", "N. S g M P N S'", "S' n D P M g R S", "N. S g R g M P, d P M g R S", "P", "teental", "sitar", "Expressive thumri raga allowing chromatic ornamentation across komal and shuddha swaras."],
  ["pahadi", "Rāga Pahadi", "पहाड़ी", "Hindustani", "Bilawal Thaat", "Evening / Anytime", "Pastoral, Breezy, Himalayan Serenity (Śānta / Śṛṅgāra)", "S (Shadja)", "P (Pancham)", "S R G P D S'", "S' N D P M G R S", "S D. P. D. S, R G P D P G R S", "P", "teental", "santoor", "Mountain folk-rooted raga dwelling lovingly in the lower mandra octave."],
  ["jog", "Rāga Jog", "जोग", "Hindustani", "Kafi Thaat", "Late Night (10 PM – 1 AM)", "Deep, Passionate, Contemplative (Śṛṅgāra / Karuṇa)", "M (Madhyam)", "S (Shadja)", "S G M P n S'", "S' n P M G M g S", "G M P n P M G, M g S", "P", "teental", "sitar", "Iconic pentatonic-hexatonic night raga juxtaposing shuddha Ga and komal Ga dramatically."],
  ["kalavati", "Rāga Kalavati", "कलावती", "Hindustani", "Khamaj Thaat", "Late Night (9 PM – 12 AM)", "Sensuous, Sweet, Floating (Śṛṅgāra)", "P (Pancham)", "S (Shadja)", "S G P D n S'", "S' n D P G S", "S G P D n D P G S", "P", "teental", "bansuri", "Pentatonic night raga omitting Re and Ma, gliding gracefully on G-P-D-n."],
  ["madhuvanti", "Rāga Madhuvanti", "मधुवंती", "Hindustani", "Todi Thaat", "Late Afternoon (3 PM – 6 PM)", "Sweet, Romantic, Modern Classical (Śṛṅgāra)", "P (Pancham)", "S (Shadja)", "N. S g M# P N S'", "S' N D P M# g R S", "N. S g M# P, M# g R S", "P", "teental", "sitar", "Luminous late-afternoon raga pairing komal Ga with tivra Ma and shuddha Dha/Ni."],
  ["chandrakauns", "Rāga Chandrakauns", "चन्द्रकौंस", "Hindustani", "Kafi Thaat", "Midnight (11 PM – 2 AM)", "Moonlit, Mystical, Romantic (Śṛṅgāra / Śānta)", "M (Madhyam)", "S (Shadja)", "N. S g M d N S'", "S' N d M g S", "N. S g M, d N S', N d M g S", "M", "ektaal", "bansuri", "Moonlit variant of Malkauns substituting shuddha Ni for komal Ni, Sa-Ma drone."],
  ["rageshri", "Rāga Rageshri", "रागेश्री", "Hindustani", "Khamaj Thaat", "Late Evening (9 PM – 12 AM)", "Tender, Intimate, Serene (Śṛṅgāra / Śānta)", "G (Gandhar)", "n (Komal Nishad)", "S G M D n S'", "S' n D M G R S", "D. n. S G M, D n D M G R S", "M", "teental", "sitar", "Graceful night raga omitting Pa completely, blending shuddha Ga with soft komal Ni."],
  ["jaijaiwanti", "Rāga Jaijaiwanti", "जयजयवंती", "Hindustani", "Khamaj Thaat", "Late Night (10 PM – 1 AM)", "Majestic, Joyful, Romantic (Śṛṅgāra / Vīra)", "R (Rishabh)", "P (Pancham)", "S R G M P N S'", "S' n D P M G R g R S", "R g R S, N. S D. n. R", "P", "teental", "sitar", "Grand night raga weaving Desh and Bageshri angs with signature R-g-R-S turns."],
  ["yaman_kalyan", "Rāga Yaman Kalyan", "यमन कल्याण", "Hindustani", "Kalyan Thaat", "Evening (6 PM – 9 PM)", "Warm, Devotional, Expansive (Bhakti / Śṛṅgāra)", "G (Gandhar)", "N (Nishad)", "N. R G M# P D N S'", "S' N D P M# G M G R S", "N. R G M# P, G M G R, N. R S", "P", "teental", "sitar", "Evening raga enriching Yaman with a gentle passing shuddha Ma between Ga and Re."],
  ["shuddha_kalyan", "Rāga Shuddha Kalyan", "शुद्ध कल्याण", "Hindustani", "Kalyan Thaat", "Evening (6 PM – 9 PM)", "Noble, Bright, Meditative (Śānta / Bhakti)", "G (Gandhar)", "D (Dhaivat)", "S R G P D S'", "S' N D P M# G R S", "G R S, N. D. P., P R G P D P M# G R S", "P", "teental", "sarod", "Pentatonic Bhupali ascent paired with a full Yaman-like descent through tivra Ma."],
  ["hamir", "Rāga Hamir", "हमीर", "Hindustani", "Kalyan Thaat", "Evening (7 PM – 10 PM)", "Heroic, Spirited, Regal (Vīra / Śṛṅgāra)", "D (Dhaivat)", "G (Gandhar)", "S G M D N S'", "S' N D P M# P G M R S", "G M D, N D P, M# P G M R S", "P", "teental", "sitar", "Vigorous evening raga marked by bold G-M-D leaps and cascading M#-P-G-M-R-S cadences."],
  ["chhayanat", "Rāga Chhayanat", "छायानट", "Hindustani", "Kalyan Thaat", "Evening (7 PM – 10 PM)", "Graceful, Flowing, Romantic (Śṛṅgāra)", "R (Rishabh)", "P (Pancham)", "S R G M P D N S'", "S' N D P M# P D P G M R S", "P R, G M P, M# P D P, G M R S", "P", "teental", "sitar", "Lyrical evening raga famous for its sweeping P-R glide and twin Madhyam interplay."],
  ["kamod", "Rāga Kamod", "कामोद", "Hindustani", "Kalyan Thaat", "Evening (7 PM – 10 PM)", "Refined, Contemplative, Poetic (Śṛṅgāra / Śānta)", "P (Pancham)", "R (Rishabh)", "S R P, M# P D P N D S'", "S' N D P M# P D P G M P G M R S", "R P, M# P D P, G M P G M R S", "P", "teental", "sarod", "Intricate vakra raga highlighting the signature R-P jump and tender G-M-P-G-M-R-S."],
  ["alhaiya_bilawal", "Rāga Alhaiya Bilawal", "अल्हैया बिलावल", "Hindustani", "Bilawal Thaat", "Morning (7 AM – 10 AM)", "Sunny, Auspicious, Cheerful (Śānta / Bhakti)", "D (Dhaivat)", "G (Gandhar)", "S R G P D N S'", "S' N D P, D n D P, M G M R S", "G R G P, D N S', D n D P M G R S", "P", "teental", "bansuri", "Bright morning raga with a signature soft komal Ni woven into the descending D-n-D-P."],
  ["shankara", "Rāga Shankara", "शंकरा", "Hindustani", "Bilawal Thaat", "Late Night (10 PM – 1 AM)", "Heroic, Majestic, Devotional (Vīra / Bhakti)", "G (Gandhar)", "N (Nishad)", "S G P N D S'", "S' N P G P R G S", "N D S', N P G P, R G S", "P", "teental", "sitar", "Commanding night raga omitting Ma entirely, dedicated to Shiva with bold G-P-N phrases."],
  ["lalit", "Rāga Lalit", "ललित", "Hindustani", "Marwa Thaat", "Pre-Dawn (3 AM – 6 AM)", "Mystical, Intense, Spiritual (Śānta / Karuṇa)", "M (Madhyam)", "S (Shadja)", "N. r G M M# M G M# d N S'", "S' N d M# M G r S", "N. r G M, M# M G, M# M G r S", "M", "ektaal", "bansuri", "Pre-dawn masterpiece omitting Pa and placing shuddha Ma and tivra Ma side by side."],
  ["bibhas", "Rāga Bibhas", "बिभास", "Hindustani", "Bhairav Thaat", "Dawn (5 AM – 8 AM)", "Radiant, Serene, Morning Devotion (Bhakti)", "d (Komal Dhaivat)", "r (Komal Rishabh)", "S r G P d S'", "S' d P G r S", "r G P d P, G P G r S", "P", "teental", "bansuri", "Pentatonic dawn raga omitting Ma and Ni, glowing with pure sunrise tranquility."],
  ["bhatiyar", "Rāga Bhatiyar", "भटियार", "Hindustani", "Marwa Thaat", "Pre-Dawn (4 AM – 7 AM)", "Haunting, Devotional, Twilight Calm (Śānta / Bhakti)", "M (Madhyam)", "S (Shadja)", "S M, P G M D S'", "S' r' N D P M# P G r S", "S M, P G M D P, M# P G r S", "P", "ektaal", "sarod", "Pre-dawn raga uniting both Madhyams with komal Re and shuddha Dha."],
  ["ramkali", "Rāga Ramkali", "रामकली", "Hindustani", "Bhairav Thaat", "Early Morning (6 AM – 9 AM)", "Devotional, Serious, Auspicious (Bhakti / Gambhīra)", "d (Komal Dhaivat)", "r (Komal Rishabh)", "S r G M P d N S'", "S' N d P, M# P d n d P, G M r S", "G M P d P, M# P d n d P, G M r S", "P", "teental", "sitar", "Morning Bhairav-family raga enriched with passing tivra Ma and komal Ni around Pa."],
  ["nat_bhairav", "Rāga Nat Bhairav", "नट भैरव", "Hindustani", "Bhairav Thaat", "Early Morning (6 AM – 9 AM)", "Bright, Spirited, Heroic Dawn (Vīra / Bhakti)", "M (Madhyam)", "S (Shadja)", "S R G M P d N S'", "S' N d P M G R S", "S R G M, P d P M, G M R S", "P", "teental", "bansuri", "Morning raga combining shuddha Re of Nat with Bhairav's komal Dha."],
  ["bairagi", "Rāga Bairagi", "बैरागी", "Hindustani", "Bhairav Thaat", "Dawn (5 AM – 8 AM)", "Detached, Meditative, Ascetic (Vairāgya / Śānta)", "M (Madhyam)", "S (Shadja)", "S r M P n S'", "S' n P M r S", "n. S r M P, M r S", "P", "rupak", "sarod", "Pentatonic dawn raga popularized by Pt. Ravi Shankar, omitting Ga and Dha."],
  ["multani", "Rāga Multani", "मुलतानी", "Hindustani", "Todi Thaat", "Late Afternoon (3 PM – 6 PM)", "Plaintive, Rich, Devotional (Karuṇa / Bhakti)", "P (Pancham)", "S (Shadja)", "N. S g M# P N S'", "S' N d P M# g r S", "N. S g M# P, M# g r S", "P", "teental", "sarod", "Late-afternoon Todi-thaat jewel ascending pentatonically and descending with komal Re and Dha."],
  ["gujari_todi", "Rāga Gujari Todi", "गुजरी तोड़ी", "Hindustani", "Todi Thaat", "Late Morning (9 AM – 12 PM)", "Intense, Focused, Expressive (Karuṇa / Bhakti)", "d (Komal Dhaivat)", "r (Komal Rishabh)", "S r g M# d N S'", "S' N d M# g r S", "S r g M# d, M# g r S", "M", "ektaal", "sitar", "Hexatonic Todi variant omitting Pancham, sharpening the tension between M# and komal Dha."],
  ["puriya", "Rāga Puriya", "पूरिया", "Hindustani", "Marwa Thaat", "Sunset / Dusk (5 PM – 7 PM)", "Deep, Introspective, Twilight Calm (Śānta / Gambhīra)", "G (Gandhar)", "N (Nishad)", "N. r G M# D N S'", "S' N D M# G r S", "N. r G, M# G r S, N. D. N. r G", "M", "ektaal", "sarod", "Sunset raga sharing Marwa's scale without Pa, centered instead on serene Ga and Ni."],
  ["sohini", "Rāga Sohini", "सोहिनी", "Hindustani", "Marwa Thaat", "Late Night / Pre-Dawn (2 AM – 5 AM)", "Restless, Luminous, Soaring (Śṛṅgāra / Adbhuta)", "D (Dhaivat)", "G (Gandhar)", "S G M# D N S'", "S' N D M# G r S", "G M# D N S', r' S' N D, M# G r S", "M", "teental", "sitar", "Sparkling upper-tetrachord raga omitting Pa, soaring effortlessly into the taar octave."],
  ["shree", "Rāga Shree", "श्री", "Hindustani", "Poorvi Thaat", "Sunset / Dusk (5 PM – 7 PM)", "Ancient, Austere, Majestic (Gambhīra / Vīra)", "r (Komal Rishabh)", "P (Pancham)", "S r M# P N S'", "S' N d P M# G r S", "S r P, M# P d M# G r, r G r S", "P", "ektaal", "rudra_veena", "Ancient sunset raga defined by dramatic r-P leaps and deeply weighted komal Re."],
  ["jaunpuri", "Rāga Jaunpuri", "जौनपुरी", "Hindustani", "Asavari Thaat", "Late Morning (9 AM – 12 PM)", "Lively, Confident, Soulful (Vīra / Śṛṅgāra)", "d (Komal Dhaivat)", "g (Komal Gandhar)", "S R M P d n S'", "S' n d P M g R S", "R M P d P, M P g R S", "P", "teental", "sarod", "Bright late-morning Asavari-thaat raga omitting Ga in ascent with strong R-M-P momentum."],
  ["asavari", "Rāga Asavari", "आसावरी", "Hindustani", "Asavari Thaat", "Late Morning (9 AM – 12 PM)", "Tender, Devotional, Pathos (Karuṇa / Bhakti)", "d (Komal Dhaivat)", "g (Komal Gandhar)", "S R M P d S'", "S' n d P M g R S", "S R M P d, P M g R S", "P", "teental", "sitar", "Parent raga of Asavari Thaat with austere pentatonic ascent and expressive komal descent."],
  ["adana", "Rāga Adana", "अड़ाना", "Hindustani", "Asavari Thaat", "Midnight (11 PM – 2 AM)", "Brisk, Heroic, Virtuosic (Vīra)", "S' (Taar Shadja)", "P (Pancham)", "S R M P n P S'", "S' d n P M P g M R S", "M P n P S', d n P, g M R S", "P", "teental", "sitar", "Spirited midnight Kanada raga gleaming in the upper register with brisk taans."],
  ["brindavani_sarang", "Rāga Brindavani Sarang", "वृन्दावनी सारंग", "Hindustani", "Kafi Thaat", "Midday (12 PM – 3 PM)", "Crisp, Radiant, Devotional Noon (Śṛṅgāra / Bhakti)", "R (Rishabh)", "P (Pancham)", "S R M P N S'", "S' n P M R S", "N. S R M P, n P M R S", "P", "teental", "bansuri", "Noon pentatonic raga omitting Ga and Dha, contrasting shuddha Ni up and komal Ni down."],
  ["shuddha_sarang", "Rāga Shuddha Sarang", "शुद्ध सारंग", "Hindustani", "Kalyan Thaat", "Midday (12 PM – 3 PM)", "Luminous, Calm, Midday Poise (Śānta / Śṛṅgāra)", "R (Rishabh)", "P (Pancham)", "N. S R M# P N S'", "S' N D P M# P M R S", "N. S R M# P, M# P M R, N. S", "P", "teental", "santoor", "Afternoon raga omitting Ga and weaving both tivra Ma and shuddha Ma cleanly around Pa."],

  // ==================== CARNATIC (50) ====================
  ["hamsadhwani", "Rāga Hamsadhwani", "हंसध्वनि", "Carnatic", "29th Melakarta Janya (Shankarabharanam)", "Evening / Concert Opener", "Auspicious, Bright, Energetic (Vīra / Ānanda)", "G (Antara Gandharam)", "P (Panchamam)", "S R G P N S'", "S' N P G R S", "G P N S', N P G R S", "P", "adi", "veena", "Auspicious pentatonic concert opener omitting Ma and Dha, crisp gamakas and sparkling taans."],
  ["kalyani", "Rāga Kalyani", "कल्याणी", "Carnatic", "65th Melakarta (Mechakalayani)", "Evening / Concert Centerpiece", "Grand, Uplifting, Devotional (Bhakti / Ānanda)", "G (Antara Gandharam)", "N (Kakali Nishadam)", "S R G M# P D N S'", "S' N D P M# G R S", "G M# P D N S', N D P M# G R S", "P", "adi", "carnatic_violin", "65th Melakarta (Mechakalayani) with bright Prati Madhyamam (M#), grand Carnatic centerpiece."],
  ["mohanam", "Rāga Mohanam", "मोहनम्", "Carnatic", "28th Melakarta Janya (Harikambhoji)", "Anytime / Festive", "Radiant, Joyous, Universal (Śṛṅgāra / Ānanda)", "G (Antara Gandharam)", "D (Chatusruti Dhaivatam)", "S R G P D S'", "S' D P G R S", "G P D S', D P G R S", "P", "adi", "veena", "Beloved Carnatic pentatonic raga with graceful kampita gamakas on Ga and Dha."],
  ["kharaharapriya", "Rāga Kharaharapriya", "खरहरप्रिया", "Carnatic", "22nd Melakarta", "Evening / Devotional", "Soulful, Emotional, Lyrical (Karuṇa / Bhakti)", "R (Chatusruti Rishabham)", "P (Panchamam)", "S R g M P D n S'", "S' n D P M g R S", "R g M P, D n D P M g R S", "P", "adi", "carnatic_violin", "22nd Melakarta with Sadharana Ga and Kaisiki Ni, deeply emotive Tyagaraja kritis."],
  ["mayamalavagowla", "Rāga Mayamalavagowla", "मायामालवगौळ", "Carnatic", "15th Melakarta", "Dawn / Morning", "Auspicious, Meditative, Foundational (Bhakti / Śānta)", "d (Suddha Dhaivatam)", "r (Suddha Rishabham)", "S r G M P d N S'", "S' N d P M G r S", "S r G M, P d N S', N d P M G r S", "P", "adi", "veena", "15th Melakarta, foundational Carnatic morning raga with symmetric r-G and d-N gaps."],
  ["shankarabharanam", "Rāga Shankarabharanam", "शंकराभरणम्", "Carnatic", "29th Melakarta (Dheerasankarabharanam)", "Evening / Majestic", "Regal, Expansive, Celebratory (Vīra / Ānanda)", "G (Antara Gandharam)", "N (Kakali Nishadam)", "S R G M P D N S'", "S' N D P M G R S", "G M P D N S', S' N D P M G R S", "P", "adi", "carnatic_violin", "29th Melakarta, grand concert pillar with sweeping raga alapana and brisk swaraprastara."],
  ["charukesi", "Rāga Charukesi", "चारुकेशी", "Carnatic", "26th Melakarta", "Evening / Pathos", "Poignant, Bittersweet, Romantic (Karuṇa / Śṛṅgāra)", "G (Antara Gandharam)", "d (Suddha Dhaivatam)", "S R G M P d n S'", "S' n d P M G R S", "S R G M P, d n d P M G R S", "P", "adi", "veena", "26th Melakarta pairing a bright major lower tetrachord with a haunting minor upper half."],
  ["abheri", "Rāga Abheri", "आभेरी", "Carnatic", "22nd Melakarta Janya (Kharaharapriya)", "Afternoon / Evening", "Romantic, Lush, Devotional (Śṛṅgāra / Bhakti)", "M (Suddha Madhyamam)", "S (Shadjam)", "S g M P n S'", "S' n D P M g R S", "S g M P n S', n D P M g R S", "P", "adi", "carnatic_violin", "Celebrated Carnatic melody (Nagumomu) ascending pentatonically and descending smoothly."],
  ["hindolam", "Rāga Hindolam", "हिन्दोळम्", "Carnatic", "20th Melakarta Janya (Natabhairavi)", "Night / Meditative", "Hypnotic, Devotional, Serene (Śānta / Bhakti)", "M (Suddha Madhyamam)", "S (Shadjam)", "S g M d n S'", "S' n d M g S", "S g M d n S', n d M g S", "M", "adi", "veena", "Pentatonic Carnatic jewel omitting Re and Pa, deep meditative gamakas on Ga and Dha."],
  ["kambhoji", "Rāga Kambhoji", "काम्भोजी", "Carnatic", "28th Melakarta Janya (Harikambhoji)", "Evening / Concert Centerpiece", "Grand, Devotional, Auspicious (Bhakti / Vīra)", "D (Chatusruti Dhaivatam)", "G (Antara Gandharam)", "S R G M P D S'", "S' n D P M G R S", "M G P D S', S' n D P M G R S", "P", "adi", "veena", "Grand temple raga omitting Ni in ascent and descending through expressive komal Ni."],
  ["hanumatodi", "Rāga Todi (Carnatic)", "तोडी (कर्नाटक)", "Carnatic", "8th Melakarta (Hanumatodi)", "Evening / Concert Centerpiece", "Profound, Devotional, Majestic (Karuṇa / Bhakti)", "g (Sadharana Gandharam)", "d (Suddha Dhaivatam)", "S r g M P d n S'", "S' n d P M g r S", "S r g M, P d n S', d P M g r S", "P", "adi", "carnatic_violin", "8th Melakarta, king of Carnatic ragas with deeply oscillatory kampita gamakas on r, g, d, n."],
  ["carnatic_bhairavi", "Rāga Bhairavi (Carnatic)", "भैरवी (कर्नाटक)", "Carnatic", "20th Melakarta Janya (Natabhairavi)", "Evening / Major Concert", "Grand, Pathos, Devotional (Bhakti / Karuṇa)", "g (Sadharana Gandharam)", "n (Kaisiki Nishadam)", "S R g M P D n S'", "S' n d P M g R S", "g R g M P, D n S', n d P M g R S", "P", "adi", "veena", "Bhashanga concert giant using shuddha Dha in ascent and komal Dha in descent."],
  ["saveri", "Rāga Saveri", "सावेरी", "Carnatic", "15th Melakarta Janya (Mayamalavagowla)", "Morning / Devotional", "Tender, Compassionate, Auspicious (Karuṇa / Bhakti)", "r (Suddha Rishabham)", "d (Suddha Dhaivatam)", "S r M P d S'", "S' N d P M G r S", "S r M P d S', N d P M G r S", "P", "adi", "veena", "Classical morning raga with Audava ascent and full Mayamalavagowla descent."],
  ["keeravani", "Rāga Keeravani", "कीरवाणी", "Carnatic", "21st Melakarta", "Evening / Night", "Haunting, Dramatic, Devotional (Karuṇa / Bhakti)", "P (Panchamam)", "S (Shadjam)", "S R g M P d N S'", "S' N d P M g R S", "S R g M P, d N S', N d P M g R S", "P", "adi", "carnatic_violin", "21st Melakarta (harmonic minor counterpart) with dramatic d-N leap and lush lyricism."],
  ["shanmukhapriya", "Rāga Shanmukhapriya", "षण्मुखप्रिया", "Carnatic", "56th Melakarta", "Evening / Concert Centerpiece", "Intense, Devotional, Majestic (Bhakti / Karuṇa)", "P (Panchamam)", "R (Chatusruti Rishabham)", "S R g M# P d n S'", "S' n d P M# g R S", "S R g M# P, d n d P M# g R S", "P", "adi", "veena", "56th Melakarta with Prati Madhyamam and komal Ga/Dha/Ni, rich emotional gravitas."],
  ["simhendramadhyamam", "Rāga Simhendramadhyamam", "सिम्हेन्द्रमध्यमम्", "Carnatic", "57th Melakarta", "Evening / Night", "Regal, Dramatic, Soulful (Vīra / Karuṇa)", "P (Panchamam)", "g (Sadharana Gandharam)", "S R g M# P d N S'", "S' N d P M# g R S", "S R g M# P, d N S', N d P M# g R S", "P", "adi", "carnatic_violin", "57th Melakarta uniting komal Ga, Prati Ma, komal Dha, and Kakali Ni in grand symmetry."],
  ["natabhairavi", "Rāga Natabhairavi", "नटभैरवी", "Carnatic", "20th Melakarta", "Evening / Night", "Reflective, Melancholic, Graceful (Karuṇa / Śānta)", "g (Sadharana Gandharam)", "d (Suddha Dhaivatam)", "S R g M P d n S'", "S' n d P M g R S", "S R g M P, d n S', n d P M g R S", "P", "adi", "veena", "20th Melakarta (Aeolian/natural minor parent) with smooth, deeply expressive gamakas."],
  ["harikambhoji", "Rāga Harikambhoji", "हरिकाम्भोजी", "Carnatic", "28th Melakarta", "Evening / Auspicious", "Warm, Flowing, Devotional (Bhakti / Ānanda)", "G (Antara Gandharam)", "n (Kaisiki Nishadam)", "S R G M P D n S'", "S' n D P M G R S", "S R G M P D n S', n D P M G R S", "P", "adi", "veena", "28th Melakarta (Mixolydian parent), mother of Kambhoji, Mohanam, and Khamas."],
  ["chakravakam", "Rāga Chakravakam", "चक्रवाकम्", "Carnatic", "16th Melakarta", "Morning / Devotional", "Warm, Tender, Compassionate (Karuṇa / Bhakti)", "M (Suddha Madhyamam)", "S (Shadjam)", "S r G M P D n S'", "S' n D P M G r S", "S r G M P, D n D P M G r S", "P", "adi", "bansuri", "16th Melakarta (Carnatic counterpart of Ahir Bhairav) with glowing morning warmth."],
  ["panthuvarali", "Rāga Panthuvarali", "पन्तुवराळी", "Carnatic", "51st Melakarta (Kamavardhani)", "Evening / Twilight", "Intense, Devotional, Dramatic (Bhakti / Karuṇa)", "P (Panchamam)", "r (Suddha Rishabham)", "S r G M# P d N S'", "S' N d P M# G r S", "S r G M# P, d N S', N d P M# G r S", "P", "adi", "carnatic_violin", "51st Melakarta (Kamavardhani) with glowing Prati Ma and deeply emotive dawn/dusk color."],
  ["poorvikalyani", "Rāga Poorvikalyani", "पूर्विकल्याणी", "Carnatic", "53rd Melakarta Janya (Gamanashrama)", "Evening / Concert Centerpiece", "Serene, Devotional, Noble (Bhakti / Śānta)", "G (Antara Gandharam)", "D (Chatusruti Dhaivatam)", "S r G M# P D P S'", "S' N D P M# G r S", "S r G M# P D P S', N D P M# G r S", "P", "adi", "veena", "Beloved evening raga omitting Ni in ascent with poised vakra P-D-P-S' motion."],
  ["reetigowla", "Rāga Reetigowla", "रीतिगौळ", "Carnatic", "22nd Melakarta Janya (Kharaharapriya)", "Evening / Devotional", "Soothing, Flowing, Intimate (Bhakti / Śānta)", "g (Sadharana Gandharam)", "n (Kaisiki Nishadam)", "S g R g M n D M n n S'", "S' n D M g M P M g R S", "S g R g M, n D M n S', n D M g R S", "P", "adi", "veena", "Iconic vakra raga with hypnotic oscillating waves around Ga, Ma, and Ni."],
  ["anandabhairavi", "Rāga Anandabhairavi", "आनन्दभैरवी", "Carnatic", "20th Melakarta Janya (Natabhairavi)", "Anytime / Devotional", "Blissful, Tender, Lullaby-like (Bhakti / Śṛṅgāra)", "g (Sadharana Gandharam)", "P (Panchamam)", "S g R g M P D P S'", "S' n D P M g R S", "S g R g M P, D P M g R S", "P", "adi", "veena", "Ancient rakti raga radiating gentle devotional bliss with signature S-g-R-g-M sway."],
  ["sahana", "Rāga Sahana", "सहाना", "Carnatic", "28th Melakarta Janya (Harikambhoji)", "Evening / Devotional", "Compassionate, Reflective, Graceful (Karuṇa / Bhakti)", "G (Antara Gandharam)", "D (Chatusruti Dhaivatam)", "S R G M P M D n S'", "S' n D P M G M R G R S", "R G M P M D n S', n D P M G M R S", "P", "adi", "carnatic_violin", "Subtle rakti raga with delicate vakra turns and lingering gamakas on Ga and Dha."],
  ["begada", "Rāga Begada", "बेगड", "Carnatic", "29th Melakarta Janya (Shankarabharanam)", "Evening / Concert", "Majestic, Playful, Grand (Vīra / Śṛṅgāra)", "G (Antara Gandharam)", "D (Chatusruti Dhaivatam)", "S G R G M P D P S'", "S' N D P M G R S", "G R G M P, D P S', N D P M G R S", "P", "adi", "veena", "Grand rakti raga known for its elongated Madhyama oscillation and dignified poise."],
  ["bilahari", "Rāga Bilahari", "बिलाहरि", "Carnatic", "29th Melakarta Janya (Shankarabharanam)", "Morning / Festive", "Radiant, Joyful, Energetic (Vīra / Ānanda)", "R (Chatusruti Rishabham)", "P (Panchamam)", "S R G P D S'", "S' N D P M G R S", "S R G P D S', N D P M G R S", "P", "adi", "carnatic_violin", "Vibrant morning raga ascending like Mohanam and descending smoothly with all 7 notes."],
  ["arabhi", "Rāga Arabhi", "आरभी", "Carnatic", "29th Melakarta Janya (Shankarabharanam)", "Morning / Ghanaraga", "Heroic, Majestic, Crisp (Vīra / Ānanda)", "M (Suddha Madhyamam)", "R (Chatusruti Rishabham)", "S R M P D S'", "S' N D P M G R S", "S R M P D S', N D P M G R S", "P", "adi", "veena", "One of the five Ghana Ragas (Pancharatna), bold rhythmic grandeur and crisp flat notes."],
  ["suddha_saveri", "Rāga Suddha Saveri", "शुद्ध सावेरी", "Carnatic", "29th Melakarta Janya (Shankarabharanam)", "Morning / Auspicious", "Pure, Bright, Devotional (Bhakti / Śānta)", "R (Chatusruti Rishabham)", "D (Chatusruti Dhaivatam)", "S R M P D S'", "S' D P M R S", "S R M P D S', D P M R S", "P", "adi", "veena", "Pentatonic Carnatic counterpart of Durga with shimmering gamakas on Re and Dha."],
  ["madhyamavati", "Rāga Madhyamavati", "मध्यमावती", "Carnatic", "22nd Melakarta Janya (Kharaharapriya)", "Noon / Mangalam Finale", "Auspicious, Serene, Concluding Peace (Śānta / Bhakti)", "R (Chatusruti Rishabham)", "P (Panchamam)", "S R M P n S'", "S' n P M R S", "S R M P n S', n P M R S", "P", "adi", "veena", "Traditional Mangalam concert closer, pentatonic clarity omitting Ga and Dha."],
  ["sri_carnatic", "Rāga Sri", "श्री (कर्नाटक)", "Carnatic", "22nd Melakarta Janya (Kharaharapriya)", "Evening / Ghanaraga", "Auspicious, Solemn, Temple Grandeur (Bhakti / Vīra)", "R (Chatusruti Rishabham)", "P (Panchamam)", "S R M P n S'", "S' n P D n P M R g R S", "S R M P n S', n P M R g R S", "P", "adi", "veena", "Fifth Ghana Raga (Endaro Mahanubhavulu), auspicious elegance with signature R-g-R-S."],
  ["kapi", "Rāga Kapi", "कापी", "Carnatic", "22nd Melakarta Janya (Kharaharapriya)", "Afternoon / Post-Main", "Soulful, Playful, Devotional Pathos (Śṛṅgāra / Karuṇa)", "R (Chatusruti Rishabham)", "P (Panchamam)", "S R M P N S'", "S' n D N P M g R S", "R M P n D P, M g R S", "P", "adi", "carnatic_violin", "Beloved tukkada raga packed with tender emotional bends and devotional warmth."],
  ["khamas", "Rāga Khamas", "खमास्", "Carnatic", "28th Melakarta Janya (Harikambhoji)", "Evening / Light Classical", "Graceful, Joyful, Romantic (Śṛṅgāra / Ānanda)", "G (Antara Gandharam)", "n (Kaisiki Nishadam)", "S M G M P D n S'", "S' n D P M G R S", "S M G M P D n S', n D P M G R S", "P", "adi", "veena", "Lively raga opening on S-M-G-M, famous for brisk javalis and tillanas."],
  ["carnatic_behag", "Rāga Behag (Carnatic)", "बेहाग", "Carnatic", "29th Melakarta Janya (Shankarabharanam)", "Evening / Post-Main", "Romantic, Sweet, Flowing (Śṛṅgāra)", "G (Antara Gandharam)", "N (Kakali Nishadam)", "S G M P N D N S'", "S' N D P M# G M G R S", "S G M P N S', N D P M# G M G R S", "P", "adi", "carnatic_violin", "Lyrical concert favorite blending shuddha and prati Madhyam with gentle grace."],
  ["revati", "Rāga Revati", "रेवती", "Carnatic", "2nd Melakarta Janya (Ratnangi)", "Dawn / Meditative", "Profound, Devotional, Minimalist (Śānta / Vairāgya)", "M (Suddha Madhyamam)", "S (Shadjam)", "S r M P n S'", "S' n P M r S", "S r M P n S', n P M r S", "P", "adi", "veena", "Austere pentatonic raga (Bairagi's Carnatic twin) with luminous contemplative stillness."],
  ["valachi", "Rāga Valachi", "वलजि", "Carnatic", "16th Melakarta Janya (Chakravakam)", "Evening / Light Classical", "Sweet, Floating, Joyful (Śṛṅgāra / Ānanda)", "P (Panchamam)", "S (Shadjam)", "S G P D n S'", "S' n D P G S", "S G P D n S', n D P G S", "P", "adi", "carnatic_violin", "Pentatonic raga omitting Re and Ma, effortlessly graceful for varnams and kritis."],
  ["amritavarshini", "Rāga Amritavarshini", "अमृतवर्षिणी", "Carnatic", "66th Melakarta Janya (Chitrambari)", "Evening / Monsoon", "Luminous, Rain-Invoking, Blissful (Adbhuta / Bhakti)", "G (Antara Gandharam)", "N (Kakali Nishadam)", "S G M# P N S'", "S' N P M# G S", "S G M# P N S', N P M# G S", "P", "adi", "veena", "Pentatonic monsoon raga omitting Re and Dha, shimmering with Prati Ma radiance."],
  ["kadanakutoohalam", "Rāga Kadanakutoohalam", "कदनकुतूहलम्", "Carnatic", "29th Melakarta Janya (Shankarabharanam)", "Evening / Concert Finale", "Exuberant, Playful, Virtuosic (Ānanda / Vīra)", "M (Suddha Madhyamam)", "D (Chatusruti Dhaivatam)", "S R M D N G P S'", "S' N D P M G R S", "S R M D N G P S', N D P M G R S", "P", "adi", "carnatic_violin", "Famous Patnam Subramania Iyer raga (Raghuvamsha Sudha) with joyful jumping ascent."],
  ["saraswati", "Rāga Saraswati", "सरस्वती", "Carnatic", "64th Melakarta Janya (Vachaspati)", "Evening / Devotional", "Pure, Scholarly, Luminous (Bhakti / Śānta)", "R (Chatusruti Rishabham)", "P (Panchamam)", "S R M# P D S'", "S' n D P M# R S", "S R M# P D S', n D P M# R S", "P", "adi", "veena", "Graceful raga omitting Ga completely, ascending pentatonically and descending via komal Ni."],
  ["dharmavati", "Rāga Dharmavati", "धर्मवती", "Carnatic", "59th Melakarta", "Evening / Concert", "Noble, Deep, Expressive (Bhakti / Karuṇa)", "P (Panchamam)", "R (Chatusruti Rishabham)", "S R g M# P D N S'", "S' N D P M# g R S", "S R g M# P, D N S', N D P M# g R S", "P", "adi", "carnatic_violin", "59th Melakarta (Carnatic counterpart of Madhuvanti) with soaring, dignified curves."],
  ["hemavati", "Rāga Hemavati", "हेमवती", "Carnatic", "58th Melakarta", "Evening / Concert", "Rich, Contemplative, Majestic (Gambhīra / Bhakti)", "P (Panchamam)", "R (Chatusruti Rishabham)", "S R g M# P D n S'", "S' n D P M# g R S", "S R g M# P, D n D P M# g R S", "P", "adi", "veena", "58th Melakarta pairing Prati Ma with komal Ga, shuddha Dha, and komal Ni."],
  ["lathangi", "Rāga Lathangi", "लताङ्गी", "Carnatic", "63rd Melakarta", "Evening / Concert", "Luminous, Poignant, Sparkling (Śṛṅgāra / Karuṇa)", "G (Antara Gandharam)", "d (Suddha Dhaivatam)", "S R G M# P d N S'", "S' N d P M# G R S", "S R G M# P, d N S', N d P M# G R S", "P", "adi", "carnatic_violin", "63rd Melakarta with bright major lower half and evocative komal Dha + Kakali Ni above."],
  ["vachaspati", "Rāga Vachaspati", "वाचस्पति", "Carnatic", "64th Melakarta", "Evening / Concert", "Eloquent, Bright, Uplifting (Vīra / Ānanda)", "G (Antara Gandharam)", "n (Kaisiki Nishadam)", "S R G M# P D n S'", "S' n D P M# G R S", "S R G M# P, D n D P M# G R S", "P", "adi", "veena", "64th Melakarta (Lydian Dominant), buoyant brilliance with crisp Prati Ma and komal Ni."],
  ["gowla", "Rāga Gowla", "गौळ", "Carnatic", "15th Melakarta Janya (Mayamalavagowla)", "Morning / Ghanaraga", "Solemn, Temple Auspiciousness (Bhakti / Vīra)", "r (Suddha Rishabham)", "P (Panchamam)", "S r M P N S'", "S' N P M R G M r S", "S r M P N S', N P M G M r S", "P", "adi", "veena", "Second Ghana Raga (Dudukugala) with distinctive r-M-P-N ascent and stately temple aura."],
  ["nattai", "Rāga Nattai", "नाट्टै", "Carnatic", "36th Melakarta Janya (Chalanattai)", "Evening / Ghanaraga Opener", "Heroic, Grand, Auspicious (Vīra / Bhakti)", "G (Antara Gandharam)", "N (Kakali Nishadam)", "S g G M P n N S'", "S' N P M G M R S", "S G M P N S', N P M G M R S", "P", "adi", "veena", "First Ghana Raga (Jagadanandakaraka), commanding concert opener with vibrant energy."],
  ["varali", "Rāga Varali", "वराळी", "Carnatic", "39th Melakarta (Jhalavarali)", "Morning / Ghanaraga", "Poignant, Intense, Ancient (Karuṇa / Bhakti)", "g (Suddha Gandharam)", "d (Suddha Dhaivatam)", "S g r g M# P d N S'", "S' N d P M# g r S", "S g r g M# P, d N S', N d P M# g r S", "P", "adi", "veena", "Fourth Ghana Raga (Kanakanaruchira), deeply poignant microtonal Prati Ma phrasing."],
  ["mukhari", "Rāga Mukhari", "मुखारी", "Carnatic", "22nd Melakarta Janya (Kharaharapriya)", "Evening / Pathos", "Deeply Moving, Compassionate, Ancient (Karuṇa)", "M (Suddha Madhyamam)", "R (Chatusruti Rishabham)", "S R M P n D S'", "S' n d P M g R S", "S R M P D S', n d P M g R S", "P", "adi", "veena", "Archetypal raga of Karuna Rasa (compassion), using both shuddha and komal Dha."],
  ["huseni", "Rāga Huseni", "हुसेनी", "Carnatic", "22nd Melakarta Janya (Kharaharapriya)", "Evening / Devotional", "Tender, Intimate, Graceful (Śṛṅgāra / Bhakti)", "P (Panchamam)", "R (Chatusruti Rishabham)", "S R g M P n D M P N S'", "S' n D P M g R S", "P n D M P, M g R S", "P", "adi", "carnatic_violin", "Delicate rakti raga beloved in padams and kritis with soulful vakra phrases."],
  ["surutti", "Rāga Surutti", "सुरुट्टि", "Carnatic", "28th Melakarta Janya (Harikambhoji)", "Late Evening / Mangalam", "Auspicious, Serene, Graceful (Śānta / Bhakti)", "R (Chatusruti Rishabham)", "P (Panchamam)", "S R M P n S'", "S' n D P M G P M R S", "S R M P n S', n D P M G P M R S", "P", "adi", "veena", "Soothing auspicious raga often sung as a Mangalam with soft vakra M-G-P-M-R-S."],
  ["kanada_carnatic", "Rāga Kanada (Carnatic)", "कानडा (कर्नाटक)", "Carnatic", "22nd Melakarta Janya (Kharaharapriya)", "Night / Post-Main", "Playful, Lush, Romantic (Śṛṅgāra / Ānanda)", "g (Sadharana Gandharam)", "n (Kaisiki Nishadam)", "S R g M D n S'", "S' n P M g M R S", "S R g M D n S', n P M g M R S", "P", "adi", "carnatic_violin", "Sparkling Carnatic concert favorite with bouncy g-M-D-n leaps and fluid descent."],
  ["ranjani", "Rāga Ranjani", "रञ्जनी", "Carnatic", "59th Melakarta Janya (Dharmavati)", "Evening / Concert", "Delightful, Sparkling, Devotional (Ānanda / Bhakti)", "g (Sadharana Gandharam)", "D (Chatusruti Dhaivatam)", "S R g M# D S'", "S' N D M# g S", "S R g M# D S', N D M# g S", "M", "adi", "carnatic_violin", "Jewel-like raga omitting Pa entirely, glowing with Prati Ma and bright Dha-Ni."],
];

export const RAGAS = RAGA_TUPLES.map(
  ([id, name, devanagari, tradition, parent, prahara, rasa, vadi, samvadi, aro, ava, pakad, tanpura, defaultTala, defaultInstrument, lyriaNotes]) => ({
    id,
    name,
    devanagari,
    tradition,
    parent,
    prahara,
    rasa,
    vadi,
    samvadi,
    arohana: aro.replace(/,/g, "").split(/\s+/).filter(Boolean),
    avarohana: ava.replace(/,/g, "").split(/\s+/).filter(Boolean),
    pakad,
    tanpura,
    defaultTala,
    defaultInstrument,
    lyriaNotes,
  })
);

export const TALAS = [
  { id: "teental", name: "Teental", beats: "16 beats (4+4+4+4)", percussion: "Tabla", tradition: "Hindustani" },
  { id: "rupak", name: "Rupak", beats: "7 beats (3+2+2)", percussion: "Tabla", tradition: "Hindustani" },
  { id: "jhaptal", name: "Jhaptal", beats: "10 beats (2+3+2+3)", percussion: "Tabla", tradition: "Hindustani" },
  { id: "ektaal", name: "Ektaal", beats: "12 beats (2+2+2+2+2+2)", percussion: "Tabla", tradition: "Hindustani" },
  { id: "adi", name: "Adi Tala", beats: "8 beats (4+2+2)", percussion: "Mridangam & Ghatam", tradition: "Carnatic" },
  { id: "alap_only", name: "Free Alap (No Tāla)", beats: "Unmetered", percussion: "Tanpura drone only", tradition: "Both" },
];

export const INSTRUMENTS = [
  { id: "sitar", name: "Sitar", desc: "Sympathetic-string plucked lute with shimmering jawari resonance" },
  { id: "bansuri", name: "Bansuri", desc: "Warm North Indian bamboo transverse flute with breathy meend" },
  { id: "sarod", name: "Sarod", desc: "Deep fretless steel-fingerboard lute with rich sustain" },
  { id: "santoor", name: "Santoor", desc: "100-string hammered Kashmiri dulcimer with crystalline tremolos" },
  { id: "veena", name: "Saraswati Veena", desc: "South Indian classical plucked lute with deep gamaka bends" },
  { id: "carnatic_violin", name: "Carnatic Violin", desc: "Expressive bowed violin tuned to Sa-Pa-Sa-Pa with vocal-like gamakas" },
  { id: "rudra_veena", name: "Rudra Veena", desc: "Ancient Dhrupad bass stick-zither with profound meditative sustain" },
  { id: "vocal_alap", name: "Classical Vocal (Alap / Sargam)", desc: "Pure Indian classical vocal improvisation with tanpura and light percussion" },
];

export const LAYAS = [
  { id: "vilambit", name: "Vilambit (Slow)", bpm: 64, desc: "Meditative, spacious phrasing (60–72 BPM)" },
  { id: "madhya", name: "Madhya (Medium)", bpm: 98, desc: "Balanced classical concert tempo (92–108 BPM)" },
  { id: "drut", name: "Drut (Fast)", bpm: 144, desc: "Virtuosic brisk taans and jhala climax (136–160 BPM)" },
];

export function compileRagaPrompt({ raga, sruti, tala, instrument, laya, customNotes = "" }) {
  const aro = raga.arohana.join(" ");
  const ava = raga.avarohana.join(" ");
  const tanpuraTuning = raga.tanpura === "M" ? "Sa-Ma-Sa-Sa" : "Sa-Pa-Sa-Sa";
  const formLine =
    tala.id === "alap_only"
      ? "Unmetered meditative Alap and slow Jor throughout, with zero percussion—only lead instrument and warm acoustic Tanpura drone."
      : `Structure: 0:00–0:25 unmetered meditative Alap over warm Tanpura drone; 0:25–1:15 ${laya.name} ${raga.tradition === "Carnatic" ? "Kriti & Swaraprastara" : "Gat & Taan improvisation"} in ${tala.name} (${tala.beats}) at ~${laya.bpm} BPM with acoustic ${tala.percussion} entering cleanly on Sam, building to a crisp rhythmic Tihai / Korvai cadence.`;

  const parts = [
    `Authentic ${raga.tradition} Indian classical music in ${raga.name} (${raga.parent}), tonic Sa at ${sruti.id} (${Math.round(sruti.hz)} Hz).`,
    `Scale strictly adheres to Arohana [${aro}] and Avarohana [${ava}], emphasizing Vadi ${raga.vadi} and Samvadi ${raga.samvadi}, signature phrase (Pakad): ${raga.pakad}.`,
    `Mood & Time: ${raga.rasa}, ${raga.prahara}. ${raga.lyriaNotes}`,
    `Lead instrument: ${instrument.name} (${instrument.desc}). Continuous warm acoustic Tanpura drone tuned to ${tanpuraTuning}.`,
    formLine,
    "Pure acoustic concert hall recording with natural room resonance. Strictly traditional Indian classical timbre—no Western drum kits, no EDM synths, no pop chord progressions.",
  ];
  if (customNotes.trim()) {
    parts.push(`Additional artistic direction: ${customNotes.trim()}`);
  }
  return parts.join(" ");
}

const RAND_PREFIXES = [
  ["Chandra", "चन्द्र"], ["Surya", "सूर्य"], ["Megha", "मेघ"], ["Vasant", "वसन्त"],
  ["Nava", "नव"], ["Shyam", "श्याम"], ["Hamsa", "हंस"], ["Deva", "देव"],
  ["Neel", "नील"], ["Kiran", "किरण"], ["Amrit", "अमृत"], ["Prabha", "प्रभा"],
  ["Sagar", "सागर"], ["Indu", "इन्दु"], ["Tara", "तारा"], ["Vayu", "वायु"],
];
const RAND_SUFFIXES = [
  ["priya", "प्रिया"], ["ranjani", "रञ्जनी"], ["dhvani", "ध्वनि"], ["sarang", "सारंग"],
  ["malhar", "मल्हार"], ["bahar", "बहार"], ["shree", "श्री"], ["tarang", "तरंग"],
  ["kalyan", "कल्याण"], ["manjari", "मञ्जरी"], ["deep", "दीप"], ["lata", "लता"],
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function jatiName(count) {
  if (count <= 5) return "Audava";
  if (count === 6) return "Shadava";
  return "Sampoorna";
}

export function generateRandomRaga() {
  const tradition = Math.random() < 0.55 ? "Hindustani" : "Carnatic";
  const R = pick(["r", "R"]);
  const G = pick(["g", "G"]);
  const M = pick(["M", "M#"]);
  const D = pick(["d", "D"]);
  const N = pick(["n", "N"]);
  const hasPa = Math.random() < 0.82;
  const fullBody = hasPa ? [R, G, M, "P", D, N] : [R, G, M, D, N];

  const makeSubset = (targetCount) => {
    const kept = [...fullBody];
    while (kept.length + 1 > targetCount && kept.length > 4) {
      const droppable = kept.filter((s) => !(s === M && !hasPa));
      const drop = pick(droppable);
      kept.splice(kept.indexOf(drop), 1);
    }
    return kept;
  };

  const aroCount = pick([5, 6, 7]);
  const avaCount = Math.max(aroCount, pick([5, 6, 7]));
  const aroBody = makeSubset(aroCount);
  const avaBody = avaCount === aroCount && Math.random() < 0.65 ? [...aroBody] : makeSubset(avaCount);
  const arohana = ["S", ...aroBody, "S'"];
  const avarohana = ["S'", ...[...avaBody].reverse(), "S"];

  const purvanga = avaBody.filter((s) => ["r", "R", "g", "G", "M", "M#"].includes(s));
  const uttaranga = avaBody.filter((s) => ["P", "d", "D", "n", "N"].includes(s));
  const vadiSw = purvanga.length ? pick(purvanga) : "S";
  const samvadiSw = uttaranga.length ? pick(uttaranga) : "S'";

  const p1 = arohana.slice(0, Math.min(4, arohana.length)).join(" ");
  const p2 = [vadiSw, samvadiSw, ...avarohana.slice(Math.max(1, avarohana.length - 4))].join(" ");
  const pakad = `${p1}, ${p2}`;

  let prahara = "Evening (6 PM – 9 PM)";
  let rasa = "Serene, Contemplative, Luminous (Śānta / Bhakti)";
  if (R === "r" && G === "G" && D === "d") {
    prahara = "Sandhiprakash · Dawn / Dusk (5–7 AM / PM)";
    rasa = "Solemn, Devotional, Twilight Awe (Gambhīra / Bhakti)";
  } else if (M === "M#") {
    prahara = "Evening / Night (7 PM – 11 PM)";
    rasa = "Luminous, Romantic, Yearning (Śṛṅgāra / Adbhuta)";
  } else if (G === "g" && N === "n") {
    prahara = "Late Night / Afternoon (10 PM – 2 AM)";
    rasa = "Deep, Introspective, Soulful (Karuṇa / Gambhīra)";
  } else if (R === "R" && G === "G" && D === "D") {
    prahara = "Morning / Anytime (7 AM – 11 AM)";
    rasa = "Bright, Auspicious, Uplifting (Vīra / Ānanda)";
  }

  const [preEn, preDev] = pick(RAND_PREFIXES);
  const [sufEn, sufDev] = pick(RAND_SUFFIXES);
  const jati = `${jatiName(aroBody.length + 1)}–${jatiName(avaBody.length + 1)}`;
  const tanpura = avaBody.includes("P") ? "P" : "M";
  const tradTalas = TALAS.filter((t) => t.tradition === tradition || t.tradition === "Both");

  return {
    id: `gen_${Date.now().toString(36)}`,
    name: `Rāga ${preEn}${sufEn}`,
    devanagari: `${preDev}${sufDev}`,
    tradition,
    parent: `Procedural ${jati} (${M === "M#" ? "Prati / Tivra Ma" : "Shuddha Ma"})`,
    prahara,
    rasa,
    vadi: `${vadiSw} (${SWARA_LABELS[vadiSw] || vadiSw})`,
    samvadi: `${samvadiSw} (${SWARA_LABELS[samvadiSw] || samvadiSw})`,
    arohana,
    avarohana,
    pakad,
    tanpura,
    defaultTala: pick(tradTalas).id,
    defaultInstrument:
      tradition === "Carnatic"
        ? pick(["veena", "carnatic_violin", "bansuri", "vocal_alap"])
        : pick(["sitar", "bansuri", "sarod", "santoor", "rudra_veena"]),
    isGenerated: true,
    lyriaNotes: `Original procedurally composed ${jati} raga emphasizing ${vadiSw} and ${samvadiSw} with graceful microtonal glides and ${M === "M#" ? "luminous tivra Ma" : "pure shuddha Ma"} resonance.`,
  };
}
