// CODER RAJU.in - GK Question Bank
// Part 1 of 25
(function () {
  window.CODER_RAJU_QUIZ_DATA = window.CODER_RAJU_QUIZ_DATA || {};
  window.CODER_RAJU_QUIZ_DATA.gk = window.CODER_RAJU_QUIZ_DATA.gk || [];

  const questions = [
    {
      id:"gk-new-001", difficulty:"easy",
      bn:"ভারতের জাতীয় পশু কোনটি?",
      en:"What is the national animal of India?",
      optionsBn:["বাঘ","সিংহ","হাতি","হরিণ"],
      optionsEn:["Tiger","Lion","Elephant","Deer"],
      answer:0,
      explanationBn:"বাঘ ভারতের জাতীয় পশু।",
      explanationEn:"The tiger is the national animal of India."
    },
    {
      id:"gk-new-002", difficulty:"easy",
      bn:"পশ্চিমবঙ্গের রাজধানী কোনটি?",
      en:"What is the capital of West Bengal?",
      optionsBn:["কলকাতা","শিলিগুড়ি","হাওড়া","দুর্গাপুর"],
      optionsEn:["Kolkata","Siliguri","Howrah","Durgapur"],
      answer:0,
      explanationBn:"কলকাতা পশ্চিমবঙ্গের রাজধানী।",
      explanationEn:"Kolkata is the capital of West Bengal."
    },
    {
      id:"gk-new-003", difficulty:"easy",
      bn:"ভারতের জাতীয় ফুল কোনটি?",
      en:"What is the national flower of India?",
      optionsBn:["পদ্ম","গোলাপ","জবা","সূর্যমুখী"],
      optionsEn:["Lotus","Rose","Hibiscus","Sunflower"],
      answer:0,
      explanationBn:"পদ্ম ভারতের জাতীয় ফুল।",
      explanationEn:"The lotus is the national flower of India."
    },
    {
      id:"gk-new-004", difficulty:"easy",
      bn:"পৃথিবীর বৃহত্তম মহাসাগর কোনটি?",
      en:"Which is the largest ocean on Earth?",
      optionsBn:["প্রশান্ত মহাসাগর","আটলান্টিক মহাসাগর","ভারত মহাসাগর","আর্কটিক মহাসাগর"],
      optionsEn:["Pacific Ocean","Atlantic Ocean","Indian Ocean","Arctic Ocean"],
      answer:0,
      explanationBn:"প্রশান্ত মহাসাগর পৃথিবীর বৃহত্তম মহাসাগর।",
      explanationEn:"The Pacific Ocean is the largest ocean on Earth."
    },
    {
      id:"gk-new-005", difficulty:"easy",
      bn:"ভারতের সংবিধান কবে কার্যকর হয়?",
      en:"When did the Constitution of India come into effect?",
      optionsBn:["২৬ জানুয়ারি ১৯৫০","১৫ আগস্ট ১৯৪৭","২৬ নভেম্বর ১৯৪৯","২ অক্টোবর ১৯৫০"],
      optionsEn:["26 January 1950","15 August 1947","26 November 1949","2 October 1950"],
      answer:0,
      explanationBn:"২৬ জানুয়ারি ১৯৫০ সালে সংবিধান কার্যকর হয়।",
      explanationEn:"The Constitution of India came into effect on 26 January 1950."
    },
    {
      id:"gk-new-006", difficulty:"easy",
      bn:"সূর্যের সবচেয়ে কাছের গ্রহ কোনটি?",
      en:"Which planet is closest to the Sun?",
      optionsBn:["বুধ","শুক্র","পৃথিবী","মঙ্গল"],
      optionsEn:["Mercury","Venus","Earth","Mars"],
      answer:0,
      explanationBn:"বুধ সূর্যের সবচেয়ে কাছের গ্রহ।",
      explanationEn:"Mercury is the closest planet to the Sun."
    },
    {
      id:"gk-new-007", difficulty:"easy",
      bn:"জাপানের মুদ্রার নাম কী?",
      en:"What is the currency of Japan?",
      optionsBn:["ইয়েন","ডলার","ইউরো","রুপি"],
      optionsEn:["Yen","Dollar","Euro","Rupee"],
      answer:0,
      explanationBn:"জাপানের মুদ্রা ইয়েন।",
      explanationEn:"The currency of Japan is the yen."
    },
    {
      id:"gk-new-008", difficulty:"easy",
      bn:"মানবদেহে রক্ত পাম্প করে কোন অঙ্গ?",
      en:"Which organ pumps blood in the human body?",
      optionsBn:["হৃৎপিণ্ড","ফুসফুস","যকৃৎ","বৃক্ক"],
      optionsEn:["Heart","Lungs","Liver","Kidneys"],
      answer:0,
      explanationBn:"হৃৎপিণ্ড সারা শরীরে রক্ত পাম্প করে।",
      explanationEn:"The heart pumps blood throughout the body."
    },
    {
      id:"gk-new-009", difficulty:"easy",
      bn:"ভারতের প্রথম প্রধানমন্ত্রী কে ছিলেন?",
      en:"Who was the first Prime Minister of India?",
      optionsBn:["জওহরলাল নেহরু","সর্দার বল্লভভাই প্যাটেল","লালবাহাদুর শাস্ত্রী","রাজেন্দ্র প্রসাদ"],
      optionsEn:["Jawaharlal Nehru","Sardar Vallabhbhai Patel","Lal Bahadur Shastri","Rajendra Prasad"],
      answer:0,
      explanationBn:"জওহরলাল নেহরু ছিলেন ভারতের প্রথম প্রধানমন্ত্রী।",
      explanationEn:"Jawaharlal Nehru was the first Prime Minister of India."
    },
    {
      id:"gk-new-010", difficulty:"easy",
      bn:"উদ্ভিদ কোন প্রক্রিয়ায় খাদ্য তৈরি করে?",
      en:"By which process do plants make their food?",
      optionsBn:["সালোকসংশ্লেষ","শ্বসন","বাষ্পীভবন","পরিস্রবণ"],
      optionsEn:["Photosynthesis","Respiration","Evaporation","Filtration"],
      answer:0,
      explanationBn:"উদ্ভিদ সালোকসংশ্লেষ প্রক্রিয়ায় খাদ্য তৈরি করে।",
      explanationEn:"Plants make food through photosynthesis."
    },
    {
      id:"gk-new-011", difficulty:"medium",
      bn:"ভারতের সংবিধানের খসড়া কমিটির সভাপতি কে ছিলেন?",
      en:"Who chaired the Drafting Committee of the Indian Constitution?",
      optionsBn:["ড. বি. আর. আম্বেদকর","জওহরলাল নেহরু","রাজেন্দ্র প্রসাদ","কে. এম. মুন্সী"],
      optionsEn:["Dr. B. R. Ambedkar","Jawaharlal Nehru","Rajendra Prasad","K. M. Munshi"],
      answer:0,
      explanationBn:"ড. বি. আর. আম্বেদকর খসড়া কমিটির সভাপতি ছিলেন।",
      explanationEn:"Dr. B. R. Ambedkar chaired the Drafting Committee."
    },
    {
      id:"gk-new-012", difficulty:"medium",
      bn:"পলাশীর যুদ্ধ কত সালে হয়েছিল?",
      en:"In which year was the Battle of Plassey fought?",
      optionsBn:["১৭৫৭","১৭৬৪","১৭৭৩","১৮৫৭"],
      optionsEn:["1757","1764","1773","1857"],
      answer:0,
      explanationBn:"১৭৫৭ সালে পলাশীর যুদ্ধ হয়েছিল।",
      explanationEn:"The Battle of Plassey was fought in 1757."
    },
    {
      id:"gk-new-013", difficulty:"medium",
      bn:"ভারতের প্রথম কৃত্রিম উপগ্রহের নাম কী?",
      en:"What was the name of India's first artificial satellite?",
      optionsBn:["আর্যভট্ট","ভাস্কর","রোহিণী","ইনস্যাট-১এ"],
      optionsEn:["Aryabhata","Bhaskara","Rohini","INSAT-1A"],
      answer:0,
      explanationBn:"আর্যভট্ট ছিল ভারতের প্রথম কৃত্রিম উপগ্রহ।",
      explanationEn:"Aryabhata was India's first artificial satellite."
    },
    {
      id:"gk-new-014", difficulty:"medium",
      bn:"জাতিসংঘ প্রতিষ্ঠিত হয় কত সালে?",
      en:"In which year was the United Nations founded?",
      optionsBn:["১৯৪৫","১৯১৯","১৯৫০","১৯৬৫"],
      optionsEn:["1945","1919","1950","1965"],
      answer:0,
      explanationBn:"১৯৪৫ সালে জাতিসংঘ প্রতিষ্ঠিত হয়।",
      explanationEn:"The United Nations was founded in 1945."
    },
    {
      id:"gk-new-015", difficulty:"medium",
      bn:"ভারতের কোন রাজ্য চা উৎপাদনের জন্য বিশেষভাবে পরিচিত?",
      en:"Which Indian state is especially known for tea production?",
      optionsBn:["আসাম","গুজরাট","রাজস্থান","পাঞ্জাব"],
      optionsEn:["Assam","Gujarat","Rajasthan","Punjab"],
      answer:0,
      explanationBn:"আসাম চা উৎপাদনের জন্য বিখ্যাত।",
      explanationEn:"Assam is especially famous for tea production."
    },
    {
      id:"gk-new-016", difficulty:"medium",
      bn:"কম্পিউটারের CPU-এর পূর্ণরূপ কী?",
      en:"What is the full form of CPU?",
      optionsBn:["Central Processing Unit","Computer Personal Unit","Central Program Utility","Control Processing User"],
      optionsEn:["Central Processing Unit","Computer Personal Unit","Central Program Utility","Control Processing User"],
      answer:0,
      explanationBn:"CPU-এর পূর্ণরূপ Central Processing Unit।",
      explanationEn:"CPU stands for Central Processing Unit."
    },
    {
      id:"gk-new-017", difficulty:"hard",
      bn:"ভারতীয় সংবিধানের কোন অনুচ্ছেদে অস্পৃশ্যতা বিলোপের কথা বলা হয়েছে?",
      en:"Which Article of the Indian Constitution abolishes untouchability?",
      optionsBn:["অনুচ্ছেদ ১৭","অনুচ্ছেদ ১৪","অনুচ্ছেদ ২১","অনুচ্ছেদ ৩২"],
      optionsEn:["Article 17","Article 14","Article 21","Article 32"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ১৭ অস্পৃশ্যতা বিলোপ করেছে।",
      explanationEn:"Article 17 abolishes untouchability."
    },
    {
      id:"gk-new-018", difficulty:"hard",
      bn:"'দ্য রিপাবলিক' গ্রন্থটির রচয়িতা কে?",
      en:"Who wrote the book 'The Republic'?",
      optionsBn:["প্লেটো","এরিস্টটল","সক্রেটিস","সিসেরো"],
      optionsEn:["Plato","Aristotle","Socrates","Cicero"],
      answer:0,
      explanationBn:"প্লেটো 'দ্য রিপাবলিক' গ্রন্থটি রচনা করেন।",
      explanationEn:"Plato wrote the book 'The Republic'."
    },
    {
      id:"gk-new-019", difficulty:"hard",
      bn:"আলোকবর্ষ কী পরিমাপের একক?",
      en:"What does a light-year measure?",
      optionsBn:["দূরত্ব","সময়","আলোর তীব্রতা","বেগ"],
      optionsEn:["Distance","Time","Light intensity","Speed"],
      answer:0,
      explanationBn:"আলোকবর্ষ দূরত্বের একক।",
      explanationEn:"A light-year is a unit of distance."
    },
    {
      id:"gk-new-020", difficulty:"hard",
      bn:"ভারতের অর্থ কমিশন গঠনের কথা সংবিধানের কোন অনুচ্ছেদে রয়েছে?",
      en:"Which Article of the Indian Constitution provides for the Finance Commission?",
      optionsBn:["অনুচ্ছেদ ২৮০","অনুচ্ছেদ ৩২৪","অনুচ্ছেদ ৩৫৬","অনুচ্ছেদ ৩৬৮"],
      optionsEn:["Article 280","Article 324","Article 356","Article 368"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ২৮০-এ অর্থ কমিশনের বিধান রয়েছে।",
      explanationEn:"Article 280 provides for the Finance Commission."
    }
  ];

  questions.forEach(function (q) {
    const exists = window.CODER_RAJU_QUIZ_DATA.gk.some(
      function (item) { return item.id === q.id; }
    );
    if (!exists) window.CODER_RAJU_QUIZ_DATA.gk.push(q);
  });
})();
// CODER RAJU.in - GK Part 2
(function () {
  const questions = [
    {
      id:"gk-new-021", difficulty:"easy",
      bn:"ভারতের জাতীয় পাখি কোনটি?",
      en:"What is the national bird of India?",
      optionsBn:["ময়ূর","টিয়া","কাক","কোকিল"],
      optionsEn:["Peacock","Parrot","Crow","Cuckoo"],
      answer:0,
      explanationBn:"ময়ূর ভারতের জাতীয় পাখি।",
      explanationEn:"The peacock is India's national bird."
    },
    {
      id:"gk-new-022", difficulty:"easy",
      bn:"বাংলা ভাষার প্রধান লিপি কোনটি?",
      en:"Which script is primarily used for the Bengali language?",
      optionsBn:["বাংলা লিপি","দেবনাগরী","রোমান","গুরুমুখী"],
      optionsEn:["Bengali script","Devanagari","Roman","Gurmukhi"],
      answer:0,
      explanationBn:"বাংলা ভাষা বাংলা লিপিতে লেখা হয়।",
      explanationEn:"Bengali is written using the Bengali script."
    },
    {
      id:"gk-new-023", difficulty:"easy",
      bn:"পৃথিবীর একমাত্র প্রাকৃতিক উপগ্রহ কোনটি?",
      en:"What is Earth's only natural satellite?",
      optionsBn:["চাঁদ","মঙ্গল","সূর্য","শুক্র"],
      optionsEn:["Moon","Mars","Sun","Venus"],
      answer:0,
      explanationBn:"চাঁদ পৃথিবীর প্রাকৃতিক উপগ্রহ।",
      explanationEn:"The Moon is Earth's natural satellite."
    },
    {
      id:"gk-new-024", difficulty:"easy",
      bn:"ভারতের জাতীয় সংগীতের রচয়িতা কে?",
      en:"Who wrote India's national anthem?",
      optionsBn:["রবীন্দ্রনাথ ঠাকুর","কাজী নজরুল ইসলাম","বঙ্কিমচন্দ্র চট্টোপাধ্যায়","ঈশ্বরচন্দ্র বিদ্যাসাগর"],
      optionsEn:["Rabindranath Tagore","Kazi Nazrul Islam","Bankim Chandra Chatterjee","Ishwar Chandra Vidyasagar"],
      answer:0,
      explanationBn:"রবীন্দ্রনাথ ঠাকুর জাতীয় সংগীত রচনা করেন।",
      explanationEn:"Rabindranath Tagore wrote India's national anthem."
    },
    {
      id:"gk-new-025", difficulty:"easy",
      bn:"জলের রাসায়নিক সংকেত কী?",
      en:"What is the chemical formula of water?",
      optionsBn:["H₂O","CO₂","O₂","NaCl"],
      optionsEn:["H₂O","CO₂","O₂","NaCl"],
      answer:0,
      explanationBn:"জলের রাসায়নিক সংকেত H₂O।",
      explanationEn:"The chemical formula of water is H₂O."
    },
    {
      id:"gk-new-026", difficulty:"easy",
      bn:"ভারতের স্বাধীনতা দিবস কবে পালিত হয়?",
      en:"When is India's Independence Day celebrated?",
      optionsBn:["১৫ আগস্ট","২৬ জানুয়ারি","২ অক্টোবর","১৪ নভেম্বর"],
      optionsEn:["15 August","26 January","2 October","14 November"],
      answer:0,
      explanationBn:"প্রতি বছর ১৫ আগস্ট স্বাধীনতা দিবস পালিত হয়।",
      explanationEn:"India celebrates Independence Day on 15 August."
    },
    {
      id:"gk-new-027", difficulty:"easy",
      bn:"মানুষ শ্বাস নেওয়ার সময় প্রধানত কোন গ্যাস গ্রহণ করে?",
      en:"Which gas do humans mainly take in while breathing?",
      optionsBn:["অক্সিজেন","কার্বন ডাই-অক্সাইড","নাইট্রোজেন","হাইড্রোজেন"],
      optionsEn:["Oxygen","Carbon dioxide","Nitrogen","Hydrogen"],
      answer:0,
      explanationBn:"মানুষ শ্বাসের মাধ্যমে অক্সিজেন গ্রহণ করে।",
      explanationEn:"Humans take in oxygen when breathing."
    },
    {
      id:"gk-new-028", difficulty:"easy",
      bn:"সৌরজগতের বৃহত্তম গ্রহ কোনটি?",
      en:"Which is the largest planet in the Solar System?",
      optionsBn:["বৃহস্পতি","শনি","পৃথিবী","নেপচুন"],
      optionsEn:["Jupiter","Saturn","Earth","Neptune"],
      answer:0,
      explanationBn:"বৃহস্পতি সৌরজগতের বৃহত্তম গ্রহ।",
      explanationEn:"Jupiter is the largest planet in the Solar System."
    },
    {
      id:"gk-new-029", difficulty:"medium",
      bn:"ভারতের প্রথম রাষ্ট্রপতি কে ছিলেন?",
      en:"Who was the first President of India?",
      optionsBn:["ড. রাজেন্দ্র প্রসাদ","সর্বপল্লী রাধাকৃষ্ণন","জাকির হুসেন","ভি. ভি. গিরি"],
      optionsEn:["Dr. Rajendra Prasad","Sarvepalli Radhakrishnan","Zakir Husain","V. V. Giri"],
      answer:0,
      explanationBn:"ড. রাজেন্দ্র প্রসাদ ছিলেন ভারতের প্রথম রাষ্ট্রপতি।",
      explanationEn:"Dr. Rajendra Prasad was India's first President."
    },
    {
      id:"gk-new-030", difficulty:"medium",
      bn:"দার্জিলিং কোন রাজ্যে অবস্থিত?",
      en:"Darjeeling is located in which Indian state?",
      optionsBn:["পশ্চিমবঙ্গ","সিকিম","আসাম","বিহার"],
      optionsEn:["West Bengal","Sikkim","Assam","Bihar"],
      answer:0,
      explanationBn:"দার্জিলিং পশ্চিমবঙ্গে অবস্থিত।",
      explanationEn:"Darjeeling is located in West Bengal."
    },
    {
      id:"gk-new-031", difficulty:"medium",
      bn:"কোন ভিটামিনের অভাবে রাতকানা রোগ হয়?",
      en:"Deficiency of which vitamin can cause night blindness?",
      optionsBn:["ভিটামিন A","ভিটামিন B₁₂","ভিটামিন C","ভিটামিন D"],
      optionsEn:["Vitamin A","Vitamin B12","Vitamin C","Vitamin D"],
      answer:0,
      explanationBn:"ভিটামিন A-এর অভাবে রাতকানা হতে পারে।",
      explanationEn:"Vitamin A deficiency can cause night blindness."
    },
    {
      id:"gk-new-032", difficulty:"medium",
      bn:"ভারতের পরিকল্পনা কমিশনের পরিবর্তে কোন প্রতিষ্ঠান গঠিত হয়?",
      en:"Which institution replaced India's Planning Commission?",
      optionsBn:["নীতি আয়োগ","অর্থ কমিশন","নির্বাচন কমিশন","ইউপিএসসি"],
      optionsEn:["NITI Aayog","Finance Commission","Election Commission","UPSC"],
      answer:0,
      explanationBn:"২০১৫ সালে নীতি আয়োগ গঠিত হয়।",
      explanationEn:"NITI Aayog was established in 2015."
    },
    {
      id:"gk-new-033", difficulty:"medium",
      bn:"ভারতের জাতীয় কংগ্রেস কত সালে প্রতিষ্ঠিত হয়?",
      en:"In which year was the Indian National Congress founded?",
      optionsBn:["১৮৮৫","১৯০৫","১৮৫৭","১৯১৯"],
      optionsEn:["1885","1905","1857","1919"],
      answer:0,
      explanationBn:"১৮৮৫ সালে ভারতীয় জাতীয় কংগ্রেস প্রতিষ্ঠিত হয়।",
      explanationEn:"The Indian National Congress was founded in 1885."
    },
    {
      id:"gk-new-034", difficulty:"medium",
      bn:"উদ্ভিদের কোন অংশ সাধারণত মাটি থেকে জল শোষণ করে?",
      en:"Which part of a plant generally absorbs water from the soil?",
      optionsBn:["মূল","পাতা","ফুল","ফল"],
      optionsEn:["Root","Leaf","Flower","Fruit"],
      answer:0,
      explanationBn:"উদ্ভিদের মূল মাটি থেকে জল শোষণ করে।",
      explanationEn:"Roots absorb water from the soil."
    },
    {
      id:"gk-new-035", difficulty:"medium",
      bn:"ভারতের সর্বোচ্চ অসামরিক সম্মান কোনটি?",
      en:"What is India's highest civilian award?",
      optionsBn:["ভারতরত্ন","পদ্মশ্রী","পদ্মভূষণ","পদ্মবিভূষণ"],
      optionsEn:["Bharat Ratna","Padma Shri","Padma Bhushan","Padma Vibhushan"],
      answer:0,
      explanationBn:"ভারতরত্ন ভারতের সর্বোচ্চ অসামরিক সম্মান।",
      explanationEn:"Bharat Ratna is India's highest civilian award."
    },
    {
      id:"gk-new-036", difficulty:"medium",
      bn:"রক্তের লাল রঙের জন্য প্রধানত কোন উপাদান দায়ী?",
      en:"Which substance mainly gives blood its red colour?",
      optionsBn:["হিমোগ্লোবিন","প্লাজমা","ইনসুলিন","ক্যালসিয়াম"],
      optionsEn:["Haemoglobin","Plasma","Insulin","Calcium"],
      answer:0,
      explanationBn:"হিমোগ্লোবিন রক্তকে লাল রঙ দেয়।",
      explanationEn:"Haemoglobin gives blood its red colour."
    },
    {
      id:"gk-new-037", difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে সাংবিধানিক প্রতিকারের অধিকার রয়েছে?",
      en:"Which Article provides the Right to Constitutional Remedies?",
      optionsBn:["অনুচ্ছেদ ৩২","অনুচ্ছেদ ১৯","অনুচ্ছেদ ২১","অনুচ্ছেদ ১৪"],
      optionsEn:["Article 32","Article 19","Article 21","Article 14"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ৩২ সাংবিধানিক প্রতিকারের অধিকার নিশ্চিত করে।",
      explanationEn:"Article 32 provides the Right to Constitutional Remedies."
    },
    {
      id:"gk-new-038", difficulty:"hard",
      bn:"'ইন্ডিকা' গ্রন্থের রচয়িতা কে?",
      en:"Who wrote the book 'Indica'?",
      optionsBn:["মেগাস্থিনিস","ফা-হিয়েন","হিউয়েন সাং","আল-বিরুনি"],
      optionsEn:["Megasthenes","Faxian","Xuanzang","Al-Biruni"],
      answer:0,
      explanationBn:"মেগাস্থিনিস 'ইন্ডিকা' রচনা করেন।",
      explanationEn:"Megasthenes wrote 'Indica'."
    },
    {
      id:"gk-new-039", difficulty:"hard",
      bn:"ভারতের সুপ্রিম কোর্ট প্রতিষ্ঠিত হয় কত সালে?",
      en:"In which year was the Supreme Court of India established?",
      optionsBn:["১৯৫০","১৯৪৭","১৯৫২","১৯৬০"],
      optionsEn:["1950","1947","1952","1960"],
      answer:0,
      explanationBn:"১৯৫০ সালে ভারতের সুপ্রিম কোর্ট প্রতিষ্ঠিত হয়।",
      explanationEn:"The Supreme Court of India was established in 1950."
    },
    {
      id:"gk-new-040", difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন তফসিলে ভাষার তালিকা রয়েছে?",
      en:"Which Schedule of the Indian Constitution lists the recognised languages?",
      optionsBn:["অষ্টম তফসিল","প্রথম তফসিল","পঞ্চম তফসিল","দশম তফসিল"],
      optionsEn:["Eighth Schedule","First Schedule","Fifth Schedule","Tenth Schedule"],
      answer:0,
      explanationBn:"অষ্টম তফসিলে সংবিধান স্বীকৃত ভাষাগুলি তালিকাভুক্ত।",
      explanationEn:"The Eighth Schedule lists the constitutionally recognised languages."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;
  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
// CODER RAJU.in - GK Part 3
(function () {
  const questions = [
    {
      id:"gk-new-041",difficulty:"easy",
      bn:"ভারতের জাতীয় ফল কোনটি?",
      en:"What is the national fruit of India?",
      optionsBn:["আম","কলা","আপেল","কমলালেবু"],
      optionsEn:["Mango","Banana","Apple","Orange"],
      answer:0,
      explanationBn:"আম ভারতের জাতীয় ফল।",
      explanationEn:"Mango is the national fruit of India."
    },
    {
      id:"gk-new-042",difficulty:"easy",
      bn:"এক সপ্তাহে কত দিন?",
      en:"How many days are there in a week?",
      optionsBn:["৭ দিন","৫ দিন","৬ দিন","৮ দিন"],
      optionsEn:["7 days","5 days","6 days","8 days"],
      answer:0,
      explanationBn:"এক সপ্তাহে সাত দিন থাকে।",
      explanationEn:"There are seven days in a week."
    },
    {
      id:"gk-new-043",difficulty:"easy",
      bn:"কোন প্রাণীকে মরুভূমির জাহাজ বলা হয়?",
      en:"Which animal is called the ship of the desert?",
      optionsBn:["উট","ঘোড়া","হাতি","গাধা"],
      optionsEn:["Camel","Horse","Elephant","Donkey"],
      answer:0,
      explanationBn:"উটকে মরুভূমির জাহাজ বলা হয়।",
      explanationEn:"The camel is called the ship of the desert."
    },
    {
      id:"gk-new-044",difficulty:"easy",
      bn:"পৃথিবীর সবচেয়ে বড় মহাদেশ কোনটি?",
      en:"Which is the largest continent?",
      optionsBn:["এশিয়া","আফ্রিকা","ইউরোপ","অস্ট্রেলিয়া"],
      optionsEn:["Asia","Africa","Europe","Australia"],
      answer:0,
      explanationBn:"এশিয়া পৃথিবীর বৃহত্তম মহাদেশ।",
      explanationEn:"Asia is the largest continent."
    },
    {
      id:"gk-new-045",difficulty:"easy",
      bn:"কোন উৎস থেকে পৃথিবী আলো ও তাপ পায়?",
      en:"From which source does Earth receive light and heat?",
      optionsBn:["সূর্য","চাঁদ","মঙ্গল","শুক্র"],
      optionsEn:["Sun","Moon","Mars","Venus"],
      answer:0,
      explanationBn:"সূর্য পৃথিবীর প্রধান আলো ও তাপের উৎস।",
      explanationEn:"The Sun is Earth's main source of light and heat."
    },
    {
      id:"gk-new-046",difficulty:"easy",
      bn:"ভারতের জাতীয় পতাকায় কয়টি রং রয়েছে?",
      en:"How many colours are there in India's national flag?",
      optionsBn:["তিনটি","দুটি","চারটি","পাঁচটি"],
      optionsEn:["Three","Two","Four","Five"],
      answer:0,
      explanationBn:"জাতীয় পতাকায় তিনটি প্রধান রং রয়েছে।",
      explanationEn:"The national flag has three main colours."
    },
    {
      id:"gk-new-047",difficulty:"easy",
      bn:"মানুষের শরীরে মোট কয়টি ফুসফুস থাকে?",
      en:"How many lungs does a human normally have?",
      optionsBn:["দুটি","একটি","তিনটি","চারটি"],
      optionsEn:["Two","One","Three","Four"],
      answer:0,
      explanationBn:"মানুষের শরীরে সাধারণত দুটি ফুসফুস থাকে।",
      explanationEn:"Humans normally have two lungs."
    },
    {
      id:"gk-new-048",difficulty:"easy",
      bn:"কোন ধাতু সাধারণ তাপমাত্রায় তরল থাকে?",
      en:"Which metal is liquid at ordinary room temperature?",
      optionsBn:["পারদ","লোহা","তামা","অ্যালুমিনিয়াম"],
      optionsEn:["Mercury","Iron","Copper","Aluminium"],
      answer:0,
      explanationBn:"পারদ সাধারণ ঘরের তাপমাত্রায় তরল ধাতু।",
      explanationEn:"Mercury is a liquid metal at ordinary room temperature."
    },
    {
      id:"gk-new-049",difficulty:"medium",
      bn:"ভারতের প্রথম মহিলা প্রধানমন্ত্রী কে ছিলেন?",
      en:"Who was India's first woman Prime Minister?",
      optionsBn:["ইন্দিরা গান্ধী","সরোজিনী নাইডু","প্রতিভা পাটিল","সুচেতা কৃপালনী"],
      optionsEn:["Indira Gandhi","Sarojini Naidu","Pratibha Patil","Sucheta Kripalani"],
      answer:0,
      explanationBn:"ইন্দিরা গান্ধী ভারতের প্রথম মহিলা প্রধানমন্ত্রী ছিলেন।",
      explanationEn:"Indira Gandhi was India's first woman Prime Minister."
    },
    {
      id:"gk-new-050",difficulty:"medium",
      bn:"ভারতের কোন নদীকে দক্ষিণ গঙ্গা বলা হয়?",
      en:"Which river is often called the Ganga of the South?",
      optionsBn:["গোদাবরী","কৃষ্ণা","কাবেরী","নর্মদা"],
      optionsEn:["Godavari","Krishna","Kaveri","Narmada"],
      answer:0,
      explanationBn:"গোদাবরী নদীকে দক্ষিণ গঙ্গা বলা হয়।",
      explanationEn:"The Godavari is often called the Ganga of the South."
    },
    {
      id:"gk-new-051",difficulty:"medium",
      bn:"ভারতের নির্বাচন কমিশন কোন অনুচ্ছেদ অনুযায়ী গঠিত?",
      en:"Under which Article is the Election Commission of India provided for?",
      optionsBn:["অনুচ্ছেদ ৩২৪","অনুচ্ছেদ ২৮০","অনুচ্ছেদ ৩৫৬","অনুচ্ছেদ ৩৭০"],
      optionsEn:["Article 324","Article 280","Article 356","Article 370"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ৩২৪ নির্বাচন কমিশনের বিধান দেয়।",
      explanationEn:"Article 324 provides for the Election Commission."
    },
    {
      id:"gk-new-052",difficulty:"medium",
      bn:"পৃথিবীর বায়ুমণ্ডলে সবচেয়ে বেশি কোন গ্যাস রয়েছে?",
      en:"Which gas is most abundant in Earth's atmosphere?",
      optionsBn:["নাইট্রোজেন","অক্সিজেন","কার্বন ডাই-অক্সাইড","হাইড্রোজেন"],
      optionsEn:["Nitrogen","Oxygen","Carbon dioxide","Hydrogen"],
      answer:0,
      explanationBn:"বায়ুমণ্ডলে প্রায় ৭৮ শতাংশ নাইট্রোজেন রয়েছে।",
      explanationEn:"Nitrogen makes up about 78% of Earth's atmosphere."
    },
    {
      id:"gk-new-053",difficulty:"medium",
      bn:"'গীতাঞ্জলি' গ্রন্থের রচয়িতা কে?",
      en:"Who wrote the book 'Gitanjali'?",
      optionsBn:["রবীন্দ্রনাথ ঠাকুর","বঙ্কিমচন্দ্র চট্টোপাধ্যায়","শরৎচন্দ্র চট্টোপাধ্যায়","মাইকেল মধুসূদন দত্ত"],
      optionsEn:["Rabindranath Tagore","Bankim Chandra Chatterjee","Sarat Chandra Chatterjee","Michael Madhusudan Dutt"],
      answer:0,
      explanationBn:"রবীন্দ্রনাথ ঠাকুর 'গীতাঞ্জলি' রচনা করেন।",
      explanationEn:"Rabindranath Tagore wrote 'Gitanjali'."
    },
    {
      id:"gk-new-054",difficulty:"medium",
      bn:"মানবদেহের সবচেয়ে বড় অঙ্গ কোনটি?",
      en:"What is the largest organ of the human body?",
      optionsBn:["ত্বক","যকৃৎ","হৃৎপিণ্ড","ফুসফুস"],
      optionsEn:["Skin","Liver","Heart","Lungs"],
      answer:0,
      explanationBn:"ত্বক মানবদেহের সবচেয়ে বড় অঙ্গ।",
      explanationEn:"The skin is the largest organ of the human body."
    },
    {
      id:"gk-new-055",difficulty:"medium",
      bn:"ভারতের প্রথম মেট্রো রেল কোন শহরে চালু হয়?",
      en:"In which city did India's first metro railway begin operation?",
      optionsBn:["কলকাতা","দিল্লি","মুম্বাই","চেন্নাই"],
      optionsEn:["Kolkata","Delhi","Mumbai","Chennai"],
      answer:0,
      explanationBn:"ভারতের প্রথম মেট্রো রেল কলকাতায় চালু হয়।",
      explanationEn:"India's first metro railway began in Kolkata."
    },
    {
      id:"gk-new-056",difficulty:"medium",
      bn:"কোন গ্রহকে লাল গ্রহ বলা হয়?",
      en:"Which planet is known as the Red Planet?",
      optionsBn:["মঙ্গল","বৃহস্পতি","শুক্র","শনি"],
      optionsEn:["Mars","Jupiter","Venus","Saturn"],
      answer:0,
      explanationBn:"মঙ্গলের লালচে রঙের জন্য একে লাল গ্রহ বলা হয়।",
      explanationEn:"Mars is called the Red Planet because of its reddish appearance."
    },
    {
      id:"gk-new-057",difficulty:"hard",
      bn:"ভারতীয় সংবিধানের কোন অংশে মৌলিক অধিকার রয়েছে?",
      en:"Which Part of the Indian Constitution contains Fundamental Rights?",
      optionsBn:["তৃতীয় অংশ","দ্বিতীয় অংশ","চতুর্থ অংশ","পঞ্চম অংশ"],
      optionsEn:["Part III","Part II","Part IV","Part V"],
      answer:0,
      explanationBn:"সংবিধানের তৃতীয় অংশে মৌলিক অধিকার রয়েছে।",
      explanationEn:"Fundamental Rights are contained in Part III."
    },
    {
      id:"gk-new-058",difficulty:"hard",
      bn:"ভারতের প্রথম উপগ্রহ উৎক্ষেপণ কেন্দ্র কোথায় অবস্থিত?",
      en:"Where is India's first satellite launch station located?",
      optionsBn:["থুম্বা","শ্রীহরিকোটা","বেঙ্গালুরু","হায়দরাবাদ"],
      optionsEn:["Thumba","Sriharikota","Bengaluru","Hyderabad"],
      answer:0,
      explanationBn:"থুম্বায় ভারতের প্রথম রকেট উৎক্ষেপণ কেন্দ্র স্থাপিত হয়েছিল।",
      explanationEn:"India's first rocket launch station was established at Thumba."
    },
    {
      id:"gk-new-059",difficulty:"hard",
      bn:"ভারতের সংবিধানের প্রস্তাবনায় 'সমাজতান্ত্রিক' ও 'ধর্মনিরপেক্ষ' শব্দ দুটি কোন সংশোধনীর মাধ্যমে যুক্ত হয়?",
      en:"Which amendment added the words 'Socialist' and 'Secular' to the Preamble?",
      optionsBn:["৪২তম সংশোধনী","৪৪তম সংশোধনী","৫২তম সংশোধনী","৬১তম সংশোধনী"],
      optionsEn:["42nd Amendment","44th Amendment","52nd Amendment","61st Amendment"],
      answer:0,
      explanationBn:"১৯৭৬ সালের ৪২তম সংশোধনীর মাধ্যমে শব্দ দুটি যুক্ত হয়।",
      explanationEn:"The 42nd Amendment of 1976 added these words."
    },
    {
      id:"gk-new-060",difficulty:"hard",
      bn:"'অর্থশাস্ত্র' গ্রন্থটি কার লেখা?",
      en:"Who wrote the ancient Indian treatise 'Arthashastra'?",
      optionsBn:["কৌটিল্য","কালিদাস","বাণভট্ট","পতঞ্জলি"],
      optionsEn:["Kautilya","Kalidasa","Banabhatta","Patanjali"],
      answer:0,
      explanationBn:"কৌটিল্য 'অর্থশাস্ত্র' রচনা করেন বলে স্বীকৃত।",
      explanationEn:"Kautilya is traditionally credited with writing the Arthashastra."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;
  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
// CODER RAJU.in - GK Part 4
(function () {
  const questions = [
    {
      id:"gk-new-061",difficulty:"easy",
      bn:"ভারতের জাতীয় বৃক্ষ কোনটি?",
      en:"What is the national tree of India?",
      optionsBn:["বটগাছ","আমগাছ","নারকেল গাছ","নিমগাছ"],
      optionsEn:["Banyan tree","Mango tree","Coconut tree","Neem tree"],
      answer:0,
      explanationBn:"বটগাছ ভারতের জাতীয় বৃক্ষ।",
      explanationEn:"The banyan tree is India's national tree."
    },
    {
      id:"gk-new-062",difficulty:"easy",
      bn:"কোন উৎসবকে আলোর উৎসব বলা হয়?",
      en:"Which festival is known as the Festival of Lights?",
      optionsBn:["দীপাবলি","হোলি","ঈদ","বৈশাখী"],
      optionsEn:["Diwali","Holi","Eid","Baisakhi"],
      answer:0,
      explanationBn:"দীপাবলিকে আলোর উৎসব বলা হয়।",
      explanationEn:"Diwali is known as the Festival of Lights."
    },
    {
      id:"gk-new-063",difficulty:"easy",
      bn:"একটি ত্রিভুজের কয়টি বাহু থাকে?",
      en:"How many sides does a triangle have?",
      optionsBn:["তিনটি","চারটি","পাঁচটি","ছয়টি"],
      optionsEn:["Three","Four","Five","Six"],
      answer:0,
      explanationBn:"ত্রিভুজের তিনটি বাহু থাকে।",
      explanationEn:"A triangle has three sides."
    },
    {
      id:"gk-new-064",difficulty:"easy",
      bn:"কোন পাখি সাধারণত উড়তে পারে না?",
      en:"Which bird generally cannot fly?",
      optionsBn:["উটপাখি","কবুতর","ঈগল","চড়ুই"],
      optionsEn:["Ostrich","Pigeon","Eagle","Sparrow"],
      answer:0,
      explanationBn:"উটপাখি উড়তে পারে না।",
      explanationEn:"The ostrich is a flightless bird."
    },
    {
      id:"gk-new-065",difficulty:"easy",
      bn:"ভারতের প্রজাতন্ত্র দিবস কবে পালিত হয়?",
      en:"When is India's Republic Day celebrated?",
      optionsBn:["২৬ জানুয়ারি","১৫ আগস্ট","২ অক্টোবর","১৪ নভেম্বর"],
      optionsEn:["26 January","15 August","2 October","14 November"],
      answer:0,
      explanationBn:"প্রতি বছর ২৬ জানুয়ারি প্রজাতন্ত্র দিবস পালিত হয়।",
      explanationEn:"India celebrates Republic Day on 26 January."
    },
    {
      id:"gk-new-066",difficulty:"easy",
      bn:"কোন প্রাণীকে জঙ্গলের রাজা বলা হয়?",
      en:"Which animal is commonly called the king of the jungle?",
      optionsBn:["সিংহ","বাঘ","হাতি","চিতাবাঘ"],
      optionsEn:["Lion","Tiger","Elephant","Leopard"],
      answer:0,
      explanationBn:"সিংহকে প্রচলিতভাবে জঙ্গলের রাজা বলা হয়।",
      explanationEn:"The lion is commonly called the king of the jungle."
    },
    {
      id:"gk-new-067",difficulty:"easy",
      bn:"দিন ও রাত হওয়ার প্রধান কারণ কী?",
      en:"What is the main reason for day and night?",
      optionsBn:["পৃথিবীর আবর্তন","পৃথিবীর পরিক্রমণ","চাঁদের আবর্তন","সূর্যের পরিক্রমণ"],
      optionsEn:["Earth's rotation","Earth's revolution","Moon's rotation","Sun's revolution"],
      answer:0,
      explanationBn:"পৃথিবীর নিজের অক্ষের চারদিকে আবর্তনের ফলে দিন ও রাত হয়।",
      explanationEn:"Earth's rotation on its axis causes day and night."
    },
    {
      id:"gk-new-068",difficulty:"easy",
      bn:"কম্পিউটারের মস্তিষ্ক বলা হয় কাকে?",
      en:"Which part is often called the brain of a computer?",
      optionsBn:["CPU","মনিটর","কীবোর্ড","মাউস"],
      optionsEn:["CPU","Monitor","Keyboard","Mouse"],
      answer:0,
      explanationBn:"CPU কম্পিউটারের নির্দেশনা প্রক্রিয়াকরণ করে।",
      explanationEn:"The CPU processes instructions in a computer."
    },
    {
      id:"gk-new-069",difficulty:"medium",
      bn:"ভারতের প্রথম মহিলা রাষ্ট্রপতি কে ছিলেন?",
      en:"Who was the first woman President of India?",
      optionsBn:["প্রতিভা পাটিল","ইন্দিরা গান্ধী","দ্রৌপদী মুর্মু","সরোজিনী নাইডু"],
      optionsEn:["Pratibha Patil","Indira Gandhi","Droupadi Murmu","Sarojini Naidu"],
      answer:0,
      explanationBn:"প্রতিভা পাটিল ভারতের প্রথম মহিলা রাষ্ট্রপতি ছিলেন।",
      explanationEn:"Pratibha Patil was India's first woman President."
    },
    {
      id:"gk-new-070",difficulty:"medium",
      bn:"কোন শহরকে ভারতের গোলাপি শহর বলা হয়?",
      en:"Which city is known as the Pink City of India?",
      optionsBn:["জয়পুর","উদয়পুর","জোধপুর","আগ্রা"],
      optionsEn:["Jaipur","Udaipur","Jodhpur","Agra"],
      answer:0,
      explanationBn:"রাজস্থানের জয়পুরকে গোলাপি শহর বলা হয়।",
      explanationEn:"Jaipur in Rajasthan is known as the Pink City."
    },
    {
      id:"gk-new-071",difficulty:"medium",
      bn:"ভারতের বৃহত্তম রাজ্য আয়তনের ভিত্তিতে কোনটি?",
      en:"Which is India's largest state by area?",
      optionsBn:["রাজস্থান","মধ্যপ্রদেশ","মহারাষ্ট্র","উত্তরপ্রদেশ"],
      optionsEn:["Rajasthan","Madhya Pradesh","Maharashtra","Uttar Pradesh"],
      answer:0,
      explanationBn:"আয়তনের ভিত্তিতে রাজস্থান ভারতের বৃহত্তম রাজ্য।",
      explanationEn:"Rajasthan is India's largest state by area."
    },
    {
      id:"gk-new-072",difficulty:"medium",
      bn:"কোন নদী কলকাতার পাশ দিয়ে প্রবাহিত হয়েছে?",
      en:"Which river flows beside Kolkata?",
      optionsBn:["হুগলি","দামোদর","তিস্তা","ময়ূরাক্ষী"],
      optionsEn:["Hooghly","Damodar","Teesta","Mayurakshi"],
      answer:0,
      explanationBn:"হুগলি নদী কলকাতার পাশ দিয়ে প্রবাহিত হয়েছে।",
      explanationEn:"The Hooghly River flows beside Kolkata."
    },
    {
      id:"gk-new-073",difficulty:"medium",
      bn:"মানবদেহে ইনসুলিন কোন অঙ্গ থেকে নিঃসৃত হয়?",
      en:"Which organ secretes insulin in the human body?",
      optionsBn:["অগ্ন্যাশয়","যকৃৎ","বৃক্ক","হৃৎপিণ্ড"],
      optionsEn:["Pancreas","Liver","Kidney","Heart"],
      answer:0,
      explanationBn:"অগ্ন্যাশয়ের বিটা কোষ থেকে ইনসুলিন নিঃসৃত হয়।",
      explanationEn:"Insulin is secreted by beta cells in the pancreas."
    },
    {
      id:"gk-new-074",difficulty:"medium",
      bn:"ভারতের প্রথম নোবেল পুরস্কার বিজয়ী কে?",
      en:"Who was the first Indian Nobel Prize laureate?",
      optionsBn:["রবীন্দ্রনাথ ঠাকুর","সি. ভি. রমন","মাদার টেরেসা","অমর্ত্য সেন"],
      optionsEn:["Rabindranath Tagore","C. V. Raman","Mother Teresa","Amartya Sen"],
      answer:0,
      explanationBn:"রবীন্দ্রনাথ ঠাকুর ১৯১৩ সালে নোবেল পুরস্কার পান।",
      explanationEn:"Rabindranath Tagore received the Nobel Prize in 1913."
    },
    {
      id:"gk-new-075",difficulty:"medium",
      bn:"ভারতের কোন রাজ্যে কাজিরাঙা জাতীয় উদ্যান অবস্থিত?",
      en:"Kaziranga National Park is located in which Indian state?",
      optionsBn:["আসাম","পশ্চিমবঙ্গ","ওড়িশা","মেঘালয়"],
      optionsEn:["Assam","West Bengal","Odisha","Meghalaya"],
      answer:0,
      explanationBn:"কাজিরাঙা জাতীয় উদ্যান আসামে অবস্থিত।",
      explanationEn:"Kaziranga National Park is located in Assam."
    },
    {
      id:"gk-new-076",difficulty:"medium",
      bn:"কোন যন্ত্র দিয়ে বায়ুচাপ মাপা হয়?",
      en:"Which instrument is used to measure atmospheric pressure?",
      optionsBn:["ব্যারোমিটার","থার্মোমিটার","হাইগ্রোমিটার","অ্যানিমোমিটার"],
      optionsEn:["Barometer","Thermometer","Hygrometer","Anemometer"],
      answer:0,
      explanationBn:"ব্যারোমিটার দিয়ে বায়ুচাপ মাপা হয়।",
      explanationEn:"A barometer measures atmospheric pressure."
    },
    {
      id:"gk-new-077",difficulty:"hard",
      bn:"ভারতের সংবিধান কবে গৃহীত হয়েছিল?",
      en:"When was the Constitution of India adopted?",
      optionsBn:["২৬ নভেম্বর ১৯৪৯","২৬ জানুয়ারি ১৯৫০","১৫ আগস্ট ১৯৪৭","২ অক্টোবর ১৯৪৯"],
      optionsEn:["26 November 1949","26 January 1950","15 August 1947","2 October 1949"],
      answer:0,
      explanationBn:"২৬ নভেম্বর ১৯৪৯ সালে সংবিধান গৃহীত হয়।",
      explanationEn:"The Constitution was adopted on 26 November 1949."
    },
    {
      id:"gk-new-078",difficulty:"hard",
      bn:"'ডিসকভারি অফ ইন্ডিয়া' গ্রন্থটি কে লিখেছেন?",
      en:"Who wrote 'The Discovery of India'?",
      optionsBn:["জওহরলাল নেহরু","মহাত্মা গান্ধী","সুভাষচন্দ্র বসু","রবীন্দ্রনাথ ঠাকুর"],
      optionsEn:["Jawaharlal Nehru","Mahatma Gandhi","Subhas Chandra Bose","Rabindranath Tagore"],
      answer:0,
      explanationBn:"জওহরলাল নেহরু 'দ্য ডিসকভারি অফ ইন্ডিয়া' লিখেছিলেন।",
      explanationEn:"Jawaharlal Nehru wrote 'The Discovery of India'."
    },
    {
      id:"gk-new-079",difficulty:"hard",
      bn:"ভারতের নিয়ন্ত্রক ও মহাহিসাব নিরীক্ষককে কে নিয়োগ করেন?",
      en:"Who appoints the Comptroller and Auditor General of India?",
      optionsBn:["রাষ্ট্রপতি","প্রধানমন্ত্রী","লোকসভার স্পিকার","প্রধান বিচারপতি"],
      optionsEn:["President","Prime Minister","Speaker of Lok Sabha","Chief Justice"],
      answer:0,
      explanationBn:"ভারতের রাষ্ট্রপতি CAG-কে নিয়োগ করেন।",
      explanationEn:"The President of India appoints the CAG."
    },
    {
      id:"gk-new-080",difficulty:"hard",
      bn:"'মেঘদূত' কাব্যের রচয়িতা কে?",
      en:"Who wrote the Sanskrit poem 'Meghaduta'?",
      optionsBn:["কালিদাস","ভাস","ভবভূতি","বাণভট্ট"],
      optionsEn:["Kalidasa","Bhasa","Bhavabhuti","Banabhatta"],
      answer:0,
      explanationBn:"কালিদাস 'মেঘদূত' রচনা করেন।",
      explanationEn:"Kalidasa wrote 'Meghaduta'."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;
  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
// CODER RAJU.in - GK Part 5
(function () {
  const questions = [
    {
      id:"gk-new-081",difficulty:"easy",
      bn:"ভারতের জাতীয় জলজ প্রাণী কোনটি?",
      en:"What is India's national aquatic animal?",
      optionsBn:["গাঙ্গেয় ডলফিন","নীল তিমি","হাঙর","কচ্ছপ"],
      optionsEn:["Ganges river dolphin","Blue whale","Shark","Turtle"],
      answer:0,
      explanationBn:"গাঙ্গেয় ডলফিন ভারতের জাতীয় জলজ প্রাণী।",
      explanationEn:"The Ganges river dolphin is India's national aquatic animal."
    },
    {
      id:"gk-new-082",difficulty:"easy",
      bn:"কোন রক্তের গ্রুপকে সাধারণত সর্বজনীন লোহিত রক্তকণিকা দাতা বলা হয়?",
      en:"Which blood group is commonly called the universal red-cell donor?",
      optionsBn:["O নেগেটিভ","AB পজিটিভ","A পজিটিভ","B নেগেটিভ"],
      optionsEn:["O negative","AB positive","A positive","B negative"],
      answer:0,
      explanationBn:"O নেগেটিভ লোহিত রক্তকণিকা জরুরি অবস্থায় সর্বজনীন দাতা হিসেবে ব্যবহৃত হতে পারে।",
      explanationEn:"O negative red cells can be used as a universal donor in emergencies."
    },
    {
      id:"gk-new-083",difficulty:"easy",
      bn:"কোন যন্ত্র দিয়ে তাপমাত্রা মাপা হয়?",
      en:"Which instrument measures temperature?",
      optionsBn:["থার্মোমিটার","ব্যারোমিটার","কম্পাস","অ্যানিমোমিটার"],
      optionsEn:["Thermometer","Barometer","Compass","Anemometer"],
      answer:0,
      explanationBn:"থার্মোমিটার দিয়ে তাপমাত্রা মাপা হয়।",
      explanationEn:"A thermometer measures temperature."
    },
    {
      id:"gk-new-084",difficulty:"easy",
      bn:"ভারতের জাতীয় ক্যালেন্ডার কোন শকাব্দের উপর ভিত্তি করে?",
      en:"India's national calendar is based on which era?",
      optionsBn:["শকাব্দ","বিক্রম সংবৎ","হিজরি","গ্রেগরীয়"],
      optionsEn:["Saka Era","Vikram Samvat","Hijri","Gregorian"],
      answer:0,
      explanationBn:"ভারতের জাতীয় ক্যালেন্ডার শকাব্দের উপর ভিত্তি করে।",
      explanationEn:"India's national calendar is based on the Saka Era."
    },
    {
      id:"gk-new-085",difficulty:"easy",
      bn:"একটি বর্গক্ষেত্রের কয়টি সমান বাহু থাকে?",
      en:"How many equal sides does a square have?",
      optionsBn:["চারটি","তিনটি","দুটি","পাঁচটি"],
      optionsEn:["Four","Three","Two","Five"],
      answer:0,
      explanationBn:"বর্গক্ষেত্রের চারটি বাহু সমান।",
      explanationEn:"A square has four equal sides."
    },
    {
      id:"gk-new-086",difficulty:"easy",
      bn:"পৃথিবীর সবচেয়ে কাছের নক্ষত্র কোনটি?",
      en:"Which is the nearest star to Earth?",
      optionsBn:["সূর্য","সিরিয়াস","ধ্রুবতারা","প্রক্সিমা সেন্টরি"],
      optionsEn:["The Sun","Sirius","Polaris","Proxima Centauri"],
      answer:0,
      explanationBn:"সূর্য পৃথিবীর সবচেয়ে কাছের নক্ষত্র।",
      explanationEn:"The Sun is the nearest star to Earth."
    },
    {
      id:"gk-new-087",difficulty:"easy",
      bn:"ভারতের জাতীয় নদী হিসেবে কোন নদীকে ঘোষণা করা হয়েছে?",
      en:"Which river has been declared India's national river?",
      optionsBn:["গঙ্গা","যমুনা","ব্রহ্মপুত্র","গোদাবরী"],
      optionsEn:["Ganga","Yamuna","Brahmaputra","Godavari"],
      answer:0,
      explanationBn:"গঙ্গা নদীকে ভারতের জাতীয় নদী ঘোষণা করা হয়েছে।",
      explanationEn:"The Ganga has been declared India's national river."
    },
    {
      id:"gk-new-088",difficulty:"easy",
      bn:"কোন প্রাণী ডিম পাড়ে?",
      en:"Which of these animals lays eggs?",
      optionsBn:["মুরগি","গরু","ছাগল","কুকুর"],
      optionsEn:["Hen","Cow","Goat","Dog"],
      answer:0,
      explanationBn:"মুরগি ডিম পাড়ে।",
      explanationEn:"A hen lays eggs."
    },
    {
      id:"gk-new-089",difficulty:"medium",
      bn:"ভারতের প্রথম মহিলা রাজ্যপাল কে ছিলেন?",
      en:"Who was India's first woman Governor?",
      optionsBn:["সরোজিনী নাইডু","বিজয়লক্ষ্মী পণ্ডিত","সুচেতা কৃপালনী","অমৃত কৌর"],
      optionsEn:["Sarojini Naidu","Vijaya Lakshmi Pandit","Sucheta Kripalani","Amrit Kaur"],
      answer:0,
      explanationBn:"সরোজিনী নাইডু উত্তরপ্রদেশের রাজ্যপাল হিসেবে দায়িত্ব পালন করেন।",
      explanationEn:"Sarojini Naidu served as Governor of Uttar Pradesh."
    },
    {
      id:"gk-new-090",difficulty:"medium",
      bn:"ভারতের কোন রাজ্যকে মশলার বাগান বলা হয়?",
      en:"Which Indian state is often called the Spice Garden of India?",
      optionsBn:["কেরালা","পাঞ্জাব","হরিয়ানা","রাজস্থান"],
      optionsEn:["Kerala","Punjab","Haryana","Rajasthan"],
      answer:0,
      explanationBn:"কেরালা মশলা উৎপাদনের জন্য বিশেষভাবে পরিচিত।",
      explanationEn:"Kerala is especially known for spice cultivation."
    },
    {
      id:"gk-new-091",difficulty:"medium",
      bn:"কোন বিজ্ঞানী আপেক্ষিকতা তত্ত্বের জন্য বিখ্যাত?",
      en:"Which scientist is famous for the theory of relativity?",
      optionsBn:["আলবার্ট আইনস্টাইন","আইজ্যাক নিউটন","গ্যালিলিও","মাইকেল ফ্যারাডে"],
      optionsEn:["Albert Einstein","Isaac Newton","Galileo","Michael Faraday"],
      answer:0,
      explanationBn:"আলবার্ট আইনস্টাইন আপেক্ষিকতা তত্ত্বের জন্য বিখ্যাত।",
      explanationEn:"Albert Einstein is famous for the theory of relativity."
    },
    {
      id:"gk-new-092",difficulty:"medium",
      bn:"ভারতের প্রথম মহিলা আইপিএস অফিসার কে ছিলেন?",
      en:"Who was India's first woman IPS officer?",
      optionsBn:["কিরণ বেদী","অন্না রাজাম মালহোত্রা","পদ্মা বন্দ্যোপাধ্যায়","মেরি কম"],
      optionsEn:["Kiran Bedi","Anna Rajam Malhotra","Padma Bandopadhyay","Mary Kom"],
      answer:0,
      explanationBn:"কিরণ বেদী ভারতের প্রথম মহিলা IPS অফিসার ছিলেন।",
      explanationEn:"Kiran Bedi was India's first woman IPS officer."
    },
    {
      id:"gk-new-093",difficulty:"medium",
      bn:"ভারতের কোন শহরকে ভারতের সিলিকন ভ্যালি বলা হয়?",
      en:"Which Indian city is known as the Silicon Valley of India?",
      optionsBn:["বেঙ্গালুরু","হায়দরাবাদ","পুনে","চেন্নাই"],
      optionsEn:["Bengaluru","Hyderabad","Pune","Chennai"],
      answer:0,
      explanationBn:"বেঙ্গালুরু ভারতের প্রযুক্তি শিল্পের প্রধান কেন্দ্র।",
      explanationEn:"Bengaluru is a major centre of India's technology industry."
    },
    {
      id:"gk-new-094",difficulty:"medium",
      bn:"কোন গ্যাসকে হাসির গ্যাস বলা হয়?",
      en:"Which gas is commonly called laughing gas?",
      optionsBn:["নাইট্রাস অক্সাইড","কার্বন মনোক্সাইড","অক্সিজেন","মিথেন"],
      optionsEn:["Nitrous oxide","Carbon monoxide","Oxygen","Methane"],
      answer:0,
      explanationBn:"নাইট্রাস অক্সাইডকে হাসির গ্যাস বলা হয়।",
      explanationEn:"Nitrous oxide is commonly called laughing gas."
    },
    {
      id:"gk-new-095",difficulty:"medium",
      bn:"ভারতের প্রথম মহিলা মুখ্যমন্ত্রী কে ছিলেন?",
      en:"Who was India's first woman Chief Minister?",
      optionsBn:["সুচেতা কৃপালনী","ইন্দিরা গান্ধী","মমতা বন্দ্যোপাধ্যায়","জয়ললিতা"],
      optionsEn:["Sucheta Kripalani","Indira Gandhi","Mamata Banerjee","J. Jayalalithaa"],
      answer:0,
      explanationBn:"সুচেতা কৃপালনী উত্তরপ্রদেশের প্রথম মহিলা মুখ্যমন্ত্রী ছিলেন।",
      explanationEn:"Sucheta Kripalani was the first woman Chief Minister of Uttar Pradesh."
    },
    {
      id:"gk-new-096",difficulty:"medium",
      bn:"কোন নদীকে বিহারের দুঃখ বলা হয়?",
      en:"Which river is known as the Sorrow of Bihar?",
      optionsBn:["কোসি","গঙ্গা","সোন","গণ্ডক"],
      optionsEn:["Kosi","Ganga","Son","Gandak"],
      answer:0,
      explanationBn:"কোসি নদীর বন্যার কারণে একে বিহারের দুঃখ বলা হয়।",
      explanationEn:"The Kosi is called the Sorrow of Bihar because of its floods."
    },
    {
      id:"gk-new-097",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে রাষ্ট্রপতির অধ্যাদেশ জারির ক্ষমতা রয়েছে?",
      en:"Which Article gives the President of India the power to promulgate ordinances?",
      optionsBn:["অনুচ্ছেদ ১২৩","অনুচ্ছেদ ১১০","অনুচ্ছেদ ১৪৩","অনুচ্ছেদ ৩৫২"],
      optionsEn:["Article 123","Article 110","Article 143","Article 352"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ১২৩ রাষ্ট্রপতির অধ্যাদেশ জারির ক্ষমতা নির্ধারণ করে।",
      explanationEn:"Article 123 provides the President's ordinance-making power."
    },
    {
      id:"gk-new-098",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে সুপ্রিম কোর্টকে রিট জারির ক্ষমতা দেওয়া হয়েছে?",
      en:"Which Article empowers the Supreme Court to issue writs?",
      optionsBn:["অনুচ্ছেদ ৩২","অনুচ্ছেদ ২২৬","অনুচ্ছেদ ১৪৩","অনুচ্ছেদ ১৩১"],
      optionsEn:["Article 32","Article 226","Article 143","Article 131"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ৩২ অনুযায়ী সুপ্রিম কোর্ট মৌলিক অধিকার রক্ষায় রিট জারি করতে পারে।",
      explanationEn:"Article 32 empowers the Supreme Court to issue writs for enforcing Fundamental Rights."
    },
    {
      id:"gk-new-099",difficulty:"hard",
      bn:"'রাজতরঙ্গিণী' গ্রন্থের রচয়িতা কে?",
      en:"Who wrote the historical work 'Rajatarangini'?",
      optionsBn:["কল्हণ","কালিদাস","বাণভট্ট","বিশাখদত্ত"],
      optionsEn:["Kalhana","Kalidasa","Banabhatta","Vishakhadatta"],
      answer:0,
      explanationBn:"কলহণ 'রাজতরঙ্গিণী' রচনা করেন।",
      explanationEn:"Kalhana wrote 'Rajatarangini'."
    },
    {
      id:"gk-new-100",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে অর্থ কমিশন গঠনের বিধান রয়েছে?",
      en:"Which Article provides for the constitution of the Finance Commission?",
      optionsBn:["অনুচ্ছেদ ২৮০","অনুচ্ছেদ ২৬৩","অনুচ্ছেদ ৩২৪","অনুচ্ছেদ ১৪৮"],
      optionsEn:["Article 280","Article 263","Article 324","Article 148"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ২৮০-এ অর্থ কমিশনের বিধান রয়েছে।",
      explanationEn:"Article 280 provides for the Finance Commission."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;
  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
// CODER RAJU.in - GK Part 6
(function () {
  const questions = [
    {
      id:"gk-new-101",difficulty:"easy",
      bn:"ভারতের জাতীয় খেলা হিসেবে সরকারিভাবে কোন খেলাকে ঘোষণা করা হয়েছে?",
      en:"Which sport has been officially declared India's national game?",
      optionsBn:["কোনোটিই নয়","হকি","ক্রিকেট","কাবাডি"],
      optionsEn:["None","Hockey","Cricket","Kabaddi"],
      answer:0,
      explanationBn:"ভারত সরকার কোনো খেলাকে জাতীয় খেলা হিসেবে ঘোষণা করেনি।",
      explanationEn:"The Government of India has not declared any sport as the national game."
    },
    {
      id:"gk-new-102",difficulty:"easy",
      bn:"এক বছরে সাধারণত কত মাস থাকে?",
      en:"How many months are there in a normal year?",
      optionsBn:["১২","১০","১১","১৩"],
      optionsEn:["12","10","11","13"],
      answer:0,
      explanationBn:"এক বছরে ১২ মাস থাকে।",
      explanationEn:"A year has 12 months."
    },
    {
      id:"gk-new-103",difficulty:"easy",
      bn:"কোন প্রাণী সবচেয়ে লম্বা?",
      en:"Which is the tallest living land animal?",
      optionsBn:["জিরাফ","হাতি","উট","ঘোড়া"],
      optionsEn:["Giraffe","Elephant","Camel","Horse"],
      answer:0,
      explanationBn:"জিরাফ পৃথিবীর সবচেয়ে লম্বা স্থলচর প্রাণী।",
      explanationEn:"The giraffe is the tallest living land animal."
    },
    {
      id:"gk-new-104",difficulty:"easy",
      bn:"ভারতের জাতীয় প্রতীকে মোট কয়টি সিংহ দেখা যায়?",
      en:"How many lions are visible on India's State Emblem?",
      optionsBn:["তিনটি","দুটি","চারটি","পাঁচটি"],
      optionsEn:["Three","Two","Four","Five"],
      answer:0,
      explanationBn:"জাতীয় প্রতীকে সামনে থেকে তিনটি সিংহ দেখা যায়।",
      explanationEn:"Three lions are visible from the front of the emblem."
    },
    {
      id:"gk-new-105",difficulty:"easy",
      bn:"কোন দিক থেকে সূর্য ওঠে?",
      en:"In which direction does the Sun rise?",
      optionsBn:["পূর্ব","পশ্চিম","উত্তর","দক্ষিণ"],
      optionsEn:["East","West","North","South"],
      answer:0,
      explanationBn:"সূর্য পূর্ব দিকে উদিত হয় বলে মনে হয়।",
      explanationEn:"The Sun appears to rise in the east."
    },
    {
      id:"gk-new-106",difficulty:"easy",
      bn:"মানুষের স্বাভাবিক দেহের তাপমাত্রা প্রায় কত?",
      en:"What is the approximate normal human body temperature?",
      optionsBn:["৩৭°C","৩০°C","৪০°C","২৫°C"],
      optionsEn:["37°C","30°C","40°C","25°C"],
      answer:0,
      explanationBn:"মানুষের স্বাভাবিক দেহের তাপমাত্রা প্রায় ৩৭°C।",
      explanationEn:"Normal human body temperature is approximately 37°C."
    },
    {
      id:"gk-new-107",difficulty:"easy",
      bn:"কোন মহাদেশে সাহারা মরুভূমি অবস্থিত?",
      en:"On which continent is the Sahara Desert located?",
      optionsBn:["আফ্রিকা","এশিয়া","ইউরোপ","অস্ট্রেলিয়া"],
      optionsEn:["Africa","Asia","Europe","Australia"],
      answer:0,
      explanationBn:"সাহারা মরুভূমি আফ্রিকায় অবস্থিত।",
      explanationEn:"The Sahara Desert is located in Africa."
    },
    {
      id:"gk-new-108",difficulty:"easy",
      bn:"একটি ক্রিকেট দলে মাঠে কতজন খেলোয়াড় থাকে?",
      en:"How many players are on the field in one cricket team?",
      optionsBn:["১১ জন","৯ জন","১০ জন","১২ জন"],
      optionsEn:["11","9","10","12"],
      answer:0,
      explanationBn:"একটি ক্রিকেট দলে মাঠে ১১ জন খেলোয়াড় থাকে।",
      explanationEn:"A cricket team has 11 players on the field."
    },
    {
      id:"gk-new-109",difficulty:"medium",
      bn:"ভারতের প্রথম লোকসভার স্পিকার কে ছিলেন?",
      en:"Who was the first Speaker of the Lok Sabha?",
      optionsBn:["জি. ভি. মাভলঙ্কর","হুকুম সিং","নীলম সঞ্জীব রেড্ডি","বালরাম জাখর"],
      optionsEn:["G. V. Mavalankar","Hukam Singh","Neelam Sanjiva Reddy","Balram Jakhar"],
      answer:0,
      explanationBn:"জি. ভি. মাভলঙ্কর প্রথম লোকসভার স্পিকার ছিলেন।",
      explanationEn:"G. V. Mavalankar was the first Speaker of the Lok Sabha."
    },
    {
      id:"gk-new-110",difficulty:"medium",
      bn:"ভারতের কোন রাজ্যকে 'ঈশ্বরের নিজের দেশ' বলা হয়?",
      en:"Which Indian state is known as 'God's Own Country'?",
      optionsBn:["কেরালা","গোয়া","সিকিম","অসম"],
      optionsEn:["Kerala","Goa","Sikkim","Assam"],
      answer:0,
      explanationBn:"কেরালার পরিচিত পর্যটন উপাধি 'God's Own Country'।",
      explanationEn:"Kerala is popularly promoted as 'God's Own Country'."
    },
    {
      id:"gk-new-111",difficulty:"medium",
      bn:"কোন গ্রহের বলয় সবচেয়ে সুপরিচিত?",
      en:"Which planet is best known for its prominent rings?",
      optionsBn:["শনি","বুধ","মঙ্গল","শুক্র"],
      optionsEn:["Saturn","Mercury","Mars","Venus"],
      answer:0,
      explanationBn:"শনির বলয়গুলি বিশেষভাবে সুপরিচিত।",
      explanationEn:"Saturn is especially famous for its rings."
    },
    {
      id:"gk-new-112",difficulty:"medium",
      bn:"ভারতের প্রথম মহিলা IAS অফিসার কে ছিলেন?",
      en:"Who was India's first woman IAS officer?",
      optionsBn:["আন্না রাজাম মালহোত্রা","কিরণ বেদী","দুর্গা শক্তি নাগপাল","অরুণা রায়"],
      optionsEn:["Anna Rajam Malhotra","Kiran Bedi","Durga Shakti Nagpal","Aruna Roy"],
      answer:0,
      explanationBn:"আন্না রাজাম মালহোত্রা ভারতের প্রথম মহিলা IAS অফিসার ছিলেন।",
      explanationEn:"Anna Rajam Malhotra was India's first woman IAS officer."
    },
    {
      id:"gk-new-113",difficulty:"medium",
      bn:"কোন যন্ত্র দিয়ে ভূমিকম্পের কম্পন রেকর্ড করা হয়?",
      en:"Which instrument records earthquake vibrations?",
      optionsBn:["সিসমোগ্রাফ","ব্যারোমিটার","থার্মোমিটার","অল্টিমিটার"],
      optionsEn:["Seismograph","Barometer","Thermometer","Altimeter"],
      answer:0,
      explanationBn:"সিসমোগ্রাফ ভূমিকম্পের কম্পন রেকর্ড করে।",
      explanationEn:"A seismograph records earthquake vibrations."
    },
    {
      id:"gk-new-114",difficulty:"medium",
      bn:"ভারতের কোন রাজ্যে সুন্দরবনের বৃহত্তর ভারতীয় অংশ অবস্থিত?",
      en:"In which Indian state is the larger Indian part of the Sundarbans located?",
      optionsBn:["পশ্চিমবঙ্গ","ওড়িশা","আসাম","ত্রিপুরা"],
      optionsEn:["West Bengal","Odisha","Assam","Tripura"],
      answer:0,
      explanationBn:"ভারতের সুন্দরবনের বৃহত্তর অংশ পশ্চিমবঙ্গে অবস্থিত।",
      explanationEn:"The Indian part of the Sundarbans is located in West Bengal."
    },
    {
      id:"gk-new-115",difficulty:"medium",
      bn:"কোন বিজ্ঞানী পেনিসিলিন আবিষ্কারের জন্য পরিচিত?",
      en:"Which scientist is known for discovering penicillin?",
      optionsBn:["আলেকজান্ডার ফ্লেমিং","লুই পাস্তুর","রবার্ট কখ","এডওয়ার্ড জেনার"],
      optionsEn:["Alexander Fleming","Louis Pasteur","Robert Koch","Edward Jenner"],
      answer:0,
      explanationBn:"আলেকজান্ডার ফ্লেমিং ১৯২৮ সালে পেনিসিলিন আবিষ্কার করেন।",
      explanationEn:"Alexander Fleming discovered penicillin in 1928."
    },
    {
      id:"gk-new-116",difficulty:"medium",
      bn:"ভারতের কোন শহরকে 'সিটি অফ জয়' বলা হয়?",
      en:"Which Indian city is known as the 'City of Joy'?",
      optionsBn:["কলকাতা","মুম্বাই","চেন্নাই","লখনউ"],
      optionsEn:["Kolkata","Mumbai","Chennai","Lucknow"],
      answer:0,
      explanationBn:"কলকাতা 'সিটি অফ জয়' নামে পরিচিত।",
      explanationEn:"Kolkata is known as the 'City of Joy'."
    },
    {
      id:"gk-new-117",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে রাষ্ট্রপতির অভিশংসনের পদ্ধতি রয়েছে?",
      en:"Which Article of the Indian Constitution describes the impeachment procedure for the President?",
      optionsBn:["অনুচ্ছেদ ৬১","অনুচ্ছেদ ৫২","অনুচ্ছেদ ৭২","অনুচ্ছেদ ১২৩"],
      optionsEn:["Article 61","Article 52","Article 72","Article 123"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ৬১-এ রাষ্ট্রপতির অভিশংসনের পদ্ধতি বর্ণিত হয়েছে।",
      explanationEn:"Article 61 describes the impeachment procedure for the President."
    },
    {
      id:"gk-new-118",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন তফসিলে দলত্যাগ বিরোধী আইন রয়েছে?",
      en:"Which Schedule of the Indian Constitution contains the anti-defection law?",
      optionsBn:["দশম তফসিল","অষ্টম তফসিল","নবম তফসিল","দ্বাদশ তফসিল"],
      optionsEn:["Tenth Schedule","Eighth Schedule","Ninth Schedule","Twelfth Schedule"],
      answer:0,
      explanationBn:"দশম তফসিলে দলত্যাগ বিরোধী আইনের বিধান রয়েছে।",
      explanationEn:"The Tenth Schedule contains the anti-defection law."
    },
    {
      id:"gk-new-119",difficulty:"hard",
      bn:"'ইন্ডিকা' গ্রন্থে প্রধানত কোন সাম্রাজ্যের বিবরণ পাওয়া যায়?",
      en:"'Indica' mainly describes which ancient Indian empire?",
      optionsBn:["মৌর্য সাম্রাজ্য","গুপ্ত সাম্রাজ্য","মুঘল সাম্রাজ্য","চোল সাম্রাজ্য"],
      optionsEn:["Maurya Empire","Gupta Empire","Mughal Empire","Chola Empire"],
      answer:0,
      explanationBn:"মেগাস্থিনিসের 'ইন্ডিকা' গ্রন্থে মৌর্য যুগের বিবরণ পাওয়া যায়।",
      explanationEn:"Megasthenes' Indica describes aspects of the Mauryan period."
    },
    {
      id:"gk-new-120",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে সুপ্রিম কোর্টের উপদেষ্টামূলক এখতিয়ার রয়েছে?",
      en:"Which Article provides the Supreme Court of India's advisory jurisdiction?",
      optionsBn:["অনুচ্ছেদ ১৪৩","অনুচ্ছেদ ১৩১","অনুচ্ছেদ ১৩৬","অনুচ্ছেদ ১৪১"],
      optionsEn:["Article 143","Article 131","Article 136","Article 141"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ১৪৩ রাষ্ট্রপতির প্রশ্নে সুপ্রিম কোর্টের উপদেষ্টামূলক মতামতের বিধান দেয়।",
      explanationEn:"Article 143 provides for the Supreme Court's advisory opinion on questions referred by the President."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;
  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
// CODER RAJU.in - GK Part 7
(function () {
  const questions = [
    {
      id:"gk-new-121",difficulty:"easy",
      bn:"ভারতের জাতীয় সঙ্গীতের নাম কী?",
      en:"What is the name of India's national anthem?",
      optionsBn:["জন গণ মন","বন্দে মাতরম্","আমার সোনার বাংলা","সারে জাহাঁ সে আচ্ছা"],
      optionsEn:["Jana Gana Mana","Vande Mataram","Amar Sonar Bangla","Saare Jahan Se Achha"],
      answer:0,
      explanationBn:"জন গণ মন ভারতের জাতীয় সঙ্গীত।",
      explanationEn:"Jana Gana Mana is India's national anthem."
    },
    {
      id:"gk-new-122",difficulty:"easy",
      bn:"কোন প্রাণীকে পৃথিবীর বৃহত্তম স্তন্যপায়ী বলা হয়?",
      en:"Which is the largest mammal on Earth?",
      optionsBn:["নীল তিমি","হাতি","জিরাফ","হাঙর"],
      optionsEn:["Blue whale","Elephant","Giraffe","Shark"],
      answer:0,
      explanationBn:"নীল তিমি পৃথিবীর বৃহত্তম স্তন্যপায়ী প্রাণী।",
      explanationEn:"The blue whale is the largest mammal on Earth."
    },
    {
      id:"gk-new-123",difficulty:"easy",
      bn:"ভারতের জাতীয় প্রতীকের নিচে কোন বাক্য লেখা রয়েছে?",
      en:"Which phrase is written below India's State Emblem?",
      optionsBn:["সত্যমেব জয়তে","জয় হিন্দ","বন্দে মাতরম্","জন গণ মন"],
      optionsEn:["Satyameva Jayate","Jai Hind","Vande Mataram","Jana Gana Mana"],
      answer:0,
      explanationBn:"জাতীয় প্রতীকের নিচে 'সত্যমেব জয়তে' লেখা রয়েছে।",
      explanationEn:"The phrase 'Satyameva Jayate' appears below the State Emblem."
    },
    {
      id:"gk-new-124",difficulty:"easy",
      bn:"কোন ঋতুতে সাধারণত ভারতে বর্ষাকাল হয়?",
      en:"During which season does India generally receive monsoon rains?",
      optionsBn:["বর্ষাকাল","শীতকাল","গ্রীষ্মকাল","বসন্তকাল"],
      optionsEn:["Monsoon season","Winter","Summer","Spring"],
      answer:0,
      explanationBn:"ভারতে সাধারণত জুন থেকে সেপ্টেম্বর বর্ষাকাল থাকে।",
      explanationEn:"India generally experiences the monsoon from June to September."
    },
    {
      id:"gk-new-125",difficulty:"easy",
      bn:"একটি ঘড়িতে এক ঘণ্টায় কত মিনিট থাকে?",
      en:"How many minutes are there in one hour?",
      optionsBn:["৬০","৩০","৪৫","১০০"],
      optionsEn:["60","30","45","100"],
      answer:0,
      explanationBn:"এক ঘণ্টায় ৬০ মিনিট থাকে।",
      explanationEn:"One hour has 60 minutes."
    },
    {
      id:"gk-new-126",difficulty:"easy",
      bn:"কোন গ্যাস উদ্ভিদ সালোকসংশ্লেষের সময় গ্রহণ করে?",
      en:"Which gas do plants absorb during photosynthesis?",
      optionsBn:["কার্বন ডাই-অক্সাইড","অক্সিজেন","হাইড্রোজেন","নাইট্রোজেন"],
      optionsEn:["Carbon dioxide","Oxygen","Hydrogen","Nitrogen"],
      answer:0,
      explanationBn:"সালোকসংশ্লেষের সময় উদ্ভিদ কার্বন ডাই-অক্সাইড গ্রহণ করে।",
      explanationEn:"Plants absorb carbon dioxide during photosynthesis."
    },
    {
      id:"gk-new-127",difficulty:"easy",
      bn:"পৃথিবীর আকৃতি কেমন?",
      en:"What is the approximate shape of Earth?",
      optionsBn:["চ্যাপ্টা গোলাকার","সম্পূর্ণ সমতল","নিখুঁত ঘনক","নলাকার"],
      optionsEn:["Oblate spheroid","Completely flat","Perfect cube","Cylindrical"],
      answer:0,
      explanationBn:"পৃথিবী মেরু অঞ্চলে কিছুটা চাপা এবং বিষুবরেখায় স্ফীত।",
      explanationEn:"Earth is slightly flattened at the poles and bulges at the equator."
    },
    {
      id:"gk-new-128",difficulty:"easy",
      bn:"কোন রঙ মিশিয়ে সবুজ রং তৈরি করা যায়?",
      en:"Which two colours can be mixed to make green paint?",
      optionsBn:["নীল ও হলুদ","লাল ও নীল","লাল ও হলুদ","কালো ও সাদা"],
      optionsEn:["Blue and yellow","Red and blue","Red and yellow","Black and white"],
      answer:0,
      explanationBn:"নীল ও হলুদ রং মিশিয়ে সবুজ তৈরি করা যায়।",
      explanationEn:"Mixing blue and yellow paint makes green."
    },
    {
      id:"gk-new-129",difficulty:"medium",
      bn:"ভারতের প্রথম মহিলা লোকসভা স্পিকার কে ছিলেন?",
      en:"Who was the first woman Speaker of the Lok Sabha?",
      optionsBn:["মীরা কুমার","সুমিত্রা মহাজন","সরোজিনী নাইডু","প্রতিভা পাটিল"],
      optionsEn:["Meira Kumar","Sumitra Mahajan","Sarojini Naidu","Pratibha Patil"],
      answer:0,
      explanationBn:"মীরা কুমার ভারতের প্রথম মহিলা লোকসভা স্পিকার ছিলেন।",
      explanationEn:"Meira Kumar was India's first woman Lok Sabha Speaker."
    },
    {
      id:"gk-new-130",difficulty:"medium",
      bn:"কোন রাজ্যকে ভারতের মসলা উৎপাদনের অন্যতম প্রধান কেন্দ্র বলা হয়?",
      en:"Which Indian state is a major centre of spice production?",
      optionsBn:["কেরালা","হরিয়ানা","পাঞ্জাব","দিল্লি"],
      optionsEn:["Kerala","Haryana","Punjab","Delhi"],
      answer:0,
      explanationBn:"কেরালা বিভিন্ন ধরনের মসলা উৎপাদনের জন্য পরিচিত।",
      explanationEn:"Kerala is known for producing many varieties of spices."
    },
    {
      id:"gk-new-131",difficulty:"medium",
      bn:"ভারতের প্রথম পারমাণবিক পরীক্ষা কোন স্থানে হয়েছিল?",
      en:"Where was India's first nuclear test conducted?",
      optionsBn:["পোখরান","শ্রীহরিকোটা","তারাপুর","কোটা"],
      optionsEn:["Pokhran","Sriharikota","Tarapur","Kota"],
      answer:0,
      explanationBn:"১৯৭৪ সালে রাজস্থানের পোখরানে ভারতের প্রথম পারমাণবিক পরীক্ষা হয়।",
      explanationEn:"India's first nuclear test was conducted at Pokhran in Rajasthan in 1974."
    },
    {
      id:"gk-new-132",difficulty:"medium",
      bn:"কোন নদীর উপর ফারাক্কা ব্যারাজ নির্মিত হয়েছে?",
      en:"On which river was the Farakka Barrage built?",
      optionsBn:["গঙ্গা","তিস্তা","দামোদর","অজয়"],
      optionsEn:["Ganga","Teesta","Damodar","Ajay"],
      answer:0,
      explanationBn:"গঙ্গা নদীর উপর ফারাক্কা ব্যারাজ নির্মিত হয়েছে।",
      explanationEn:"The Farakka Barrage is built across the Ganga River."
    },
    {
      id:"gk-new-133",difficulty:"medium",
      bn:"কোন বিজ্ঞানী রেডিয়াম আবিষ্কারের জন্য পরিচিত?",
      en:"Which scientist is known for the discovery of radium?",
      optionsBn:["মেরি কুরি ও পিয়ের কুরি","আইজ্যাক নিউটন","আলবার্ট আইনস্টাইন","চার্লস ডারউইন"],
      optionsEn:["Marie Curie and Pierre Curie","Isaac Newton","Albert Einstein","Charles Darwin"],
      answer:0,
      explanationBn:"মেরি কুরি ও পিয়ের কুরি ১৮৯৮ সালে রেডিয়াম আবিষ্কার করেন।",
      explanationEn:"Marie Curie and Pierre Curie discovered radium in 1898."
    },
    {
      id:"gk-new-134",difficulty:"medium",
      bn:"ভারতের কোন রাজ্যে চিলিকা হ্রদ অবস্থিত?",
      en:"In which Indian state is Chilika Lake located?",
      optionsBn:["ওড়িশা","পশ্চিমবঙ্গ","কেরালা","গুজরাট"],
      optionsEn:["Odisha","West Bengal","Kerala","Gujarat"],
      answer:0,
      explanationBn:"চিলিকা হ্রদ ওড়িশায় অবস্থিত।",
      explanationEn:"Chilika Lake is located in Odisha."
    },
    {
      id:"gk-new-135",difficulty:"medium",
      bn:"কোন গ্রন্থে মহাত্মা গান্ধীর আত্মজীবনী প্রকাশিত হয়েছে?",
      en:"What is the title of Mahatma Gandhi's autobiography?",
      optionsBn:["সত্যের সঙ্গে আমার পরীক্ষা","হিন্দ স্বরাজ","গীতাঞ্জলি","ইন্ডিয়া উইনস ফ্রিডম"],
      optionsEn:["The Story of My Experiments with Truth","Hind Swaraj","Gitanjali","India Wins Freedom"],
      answer:0,
      explanationBn:"গান্ধীর আত্মজীবনীর নাম 'সত্যের সঙ্গে আমার পরীক্ষা'।",
      explanationEn:"Gandhi's autobiography is titled 'The Story of My Experiments with Truth'."
    },
    {
      id:"gk-new-136",difficulty:"medium",
      bn:"কোন ধাতুকে তরল সোনা বলা হয়?",
      en:"Which metal is commonly associated with the phrase 'liquid gold'?",
      optionsBn:["পেট্রোলিয়াম","লোহা","তামা","রূপা"],
      optionsEn:["Petroleum","Iron","Copper","Silver"],
      answer:0,
      explanationBn:"পেট্রোলিয়ামকে অনেক সময় 'তরল সোনা' বলা হয়।",
      explanationEn:"Petroleum is often called 'liquid gold'."
    },
    {
      id:"gk-new-137",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে রাজ্যপালের পদ সম্পর্কে বলা হয়েছে?",
      en:"Which Article of the Indian Constitution provides for the office of the Governor?",
      optionsBn:["অনুচ্ছেদ ১৫৩","অনুচ্ছেদ ১২৩","অনুচ্ছেদ ২৮০","অনুচ্ছেদ ৩২৪"],
      optionsEn:["Article 153","Article 123","Article 280","Article 324"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ১৫৩-এ প্রতিটি রাজ্যের জন্য রাজ্যপালের বিধান রয়েছে।",
      explanationEn:"Article 153 provides for a Governor for each state."
    },
    {
      id:"gk-new-138",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে জরুরি অবস্থা ঘোষণার বিধান রয়েছে?",
      en:"Which Article provides for a National Emergency in India?",
      optionsBn:["অনুচ্ছেদ ৩৫২","অনুচ্ছেদ ৩৫৬","অনুচ্ছেদ ৩৬০","অনুচ্ছেদ ৩৭০"],
      optionsEn:["Article 352","Article 356","Article 360","Article 370"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ৩৫২-এ জাতীয় জরুরি অবস্থার বিধান রয়েছে।",
      explanationEn:"Article 352 provides for a National Emergency."
    },
    {
      id:"gk-new-139",difficulty:"hard",
      bn:"'মুদ্রারাক্ষস' নাটকের রচয়িতা কে?",
      en:"Who wrote the Sanskrit play 'Mudrarakshasa'?",
      optionsBn:["বিশাখদত্ত","কালিদাস","ভাস","শূদ্রক"],
      optionsEn:["Vishakhadatta","Kalidasa","Bhasa","Shudraka"],
      answer:0,
      explanationBn:"বিশাখদত্ত 'মুদ্রারাক্ষস' নাটক রচনা করেন।",
      explanationEn:"Vishakhadatta wrote the play 'Mudrarakshasa'."
    },
    {
      id:"gk-new-140",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে রাষ্ট্রপতির ক্ষমা প্রদানের ক্ষমতা রয়েছে?",
      en:"Which Article gives the President of India the power to grant pardons?",
      optionsBn:["অনুচ্ছেদ ৭২","অনুচ্ছেদ ১৬১","অনুচ্ছেদ ১২৩","অনুচ্ছেদ ৩৫২"],
      optionsEn:["Article 72","Article 161","Article 123","Article 352"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ৭২ রাষ্ট্রপতির ক্ষমা প্রদানের ক্ষমতা নির্ধারণ করে।",
      explanationEn:"Article 72 provides the President's power to grant pardons."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;
  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
// CODER RAJU.in - GK Part 8
(function () {
  const questions = [
    {
      id:"gk-new-141",difficulty:"easy",
      bn:"ভারতের জাতীয় পাখি কোনটি?",
      en:"What is the national bird of India?",
      optionsBn:["ময়ূর","টিয়া","কাক","ঈগল"],
      optionsEn:["Peacock","Parrot","Crow","Eagle"],
      answer:0,
      explanationBn:"ময়ূর ভারতের জাতীয় পাখি।",
      explanationEn:"The peacock is India's national bird."
    },
    {
      id:"gk-new-142",difficulty:"easy",
      bn:"সূর্য কোন দিকে ওঠে?",
      en:"In which direction does the Sun rise?",
      optionsBn:["পূর্ব","পশ্চিম","উত্তর","দক্ষিণ"],
      optionsEn:["East","West","North","South"],
      answer:0,
      explanationBn:"সূর্য পূর্ব দিকে ওঠে বলে আমরা জানি।",
      explanationEn:"The Sun appears to rise in the east."
    },
    {
      id:"gk-new-143",difficulty:"easy",
      bn:"মানুষের শরীরে রক্ত পাম্প করে কোন অঙ্গ?",
      en:"Which organ pumps blood through the human body?",
      optionsBn:["হৃৎপিণ্ড","ফুসফুস","যকৃৎ","কিডনি"],
      optionsEn:["Heart","Lungs","Liver","Kidney"],
      answer:0,
      explanationBn:"হৃৎপিণ্ড সারা শরীরে রক্ত পাম্প করে।",
      explanationEn:"The heart pumps blood throughout the body."
    },
    {
      id:"gk-new-144",difficulty:"easy",
      bn:"বাংলা ভাষার প্রধান লিপি কোনটি?",
      en:"Which script is primarily used to write Bengali?",
      optionsBn:["বাংলা লিপি","দেবনাগরী","রোমান","গুরুমুখী"],
      optionsEn:["Bengali script","Devanagari","Roman","Gurmukhi"],
      answer:0,
      explanationBn:"বাংলা ভাষা বাংলা লিপিতে লেখা হয়।",
      explanationEn:"Bengali is written using the Bengali script."
    },
    {
      id:"gk-new-145",difficulty:"easy",
      bn:"এক সপ্তাহে কত দিন থাকে?",
      en:"How many days are there in a week?",
      optionsBn:["৭","৫","৬","৮"],
      optionsEn:["7","5","6","8"],
      answer:0,
      explanationBn:"এক সপ্তাহে সাত দিন থাকে।",
      explanationEn:"There are seven days in a week."
    },
    {
      id:"gk-new-146",difficulty:"easy",
      bn:"কোন প্রাণীকে মরুভূমির জাহাজ বলা হয়?",
      en:"Which animal is known as the ship of the desert?",
      optionsBn:["উট","ঘোড়া","হাতি","গাধা"],
      optionsEn:["Camel","Horse","Elephant","Donkey"],
      answer:0,
      explanationBn:"উটকে মরুভূমির জাহাজ বলা হয়।",
      explanationEn:"The camel is known as the ship of the desert."
    },
    {
      id:"gk-new-147",difficulty:"easy",
      bn:"বরফ গলে কী তৈরি হয়?",
      en:"What does ice become when it melts?",
      optionsBn:["জল","বাষ্প","বায়ু","লবণ"],
      optionsEn:["Water","Steam","Air","Salt"],
      answer:0,
      explanationBn:"বরফ গলে তরল জলে পরিণত হয়।",
      explanationEn:"Ice melts into liquid water."
    },
    {
      id:"gk-new-148",difficulty:"easy",
      bn:"কম্পিউটারের স্থায়ী নির্দেশনা সংরক্ষণের জন্য কোন মেমরি ব্যবহৃত হয়?",
      en:"Which memory stores permanent instructions in a computer?",
      optionsBn:["ROM","RAM","Cache","Register"],
      optionsEn:["ROM","RAM","Cache","Register"],
      answer:0,
      explanationBn:"ROM-এ স্থায়ী নির্দেশনা সংরক্ষিত থাকে।",
      explanationEn:"ROM stores permanent instructions."
    },
    {
      id:"gk-new-149",difficulty:"medium",
      bn:"ভারতের প্রথম উপ-রাষ্ট্রপতি কে ছিলেন?",
      en:"Who was the first Vice President of India?",
      optionsBn:["ড. সর্বপল্লী রাধাকৃষ্ণন","ড. রাজেন্দ্র প্রসাদ","জওহরলাল নেহরু","জাকির হুসেন"],
      optionsEn:["Dr. Sarvepalli Radhakrishnan","Dr. Rajendra Prasad","Jawaharlal Nehru","Zakir Husain"],
      answer:0,
      explanationBn:"ড. সর্বপল্লী রাধাকৃষ্ণন ভারতের প্রথম উপ-রাষ্ট্রপতি ছিলেন।",
      explanationEn:"Dr. Sarvepalli Radhakrishnan was India's first Vice President."
    },
    {
      id:"gk-new-150",difficulty:"medium",
      bn:"পশ্চিমবঙ্গের কোন শহরকে ভারতের সাংস্কৃতিক রাজধানী বলা হয়?",
      en:"Which city is often called the cultural capital of India?",
      optionsBn:["কলকাতা","মুম্বাই","চেন্নাই","জয়পুর"],
      optionsEn:["Kolkata","Mumbai","Chennai","Jaipur"],
      answer:0,
      explanationBn:"কলকাতাকে প্রায়ই ভারতের সাংস্কৃতিক রাজধানী বলা হয়।",
      explanationEn:"Kolkata is often called the cultural capital of India."
    },
    {
      id:"gk-new-151",difficulty:"medium",
      bn:"কোন গ্রহের বলয় সবচেয়ে সুপরিচিত?",
      en:"Which planet is best known for its rings?",
      optionsBn:["শনি","মঙ্গল","বুধ","শুক্র"],
      optionsEn:["Saturn","Mars","Mercury","Venus"],
      answer:0,
      explanationBn:"শনির চারপাশের বলয়গুলি বিশেষভাবে পরিচিত।",
      explanationEn:"Saturn is especially famous for its rings."
    },
    {
      id:"gk-new-152",difficulty:"medium",
      bn:"ভারতের কোন রাজ্যে কাজিরাঙা জাতীয় উদ্যান অবস্থিত?",
      en:"In which Indian state is Kaziranga National Park located?",
      optionsBn:["অসম","মেঘালয়","ত্রিপুরা","সিকিম"],
      optionsEn:["Assam","Meghalaya","Tripura","Sikkim"],
      answer:0,
      explanationBn:"কাজিরাঙা জাতীয় উদ্যান অসমে অবস্থিত।",
      explanationEn:"Kaziranga National Park is located in Assam."
    },
    {
      id:"gk-new-153",difficulty:"medium",
      bn:"'দ্য ডিসকভারি অফ ইন্ডিয়া' বইটি কে লিখেছিলেন?",
      en:"Who wrote the book 'The Discovery of India'?",
      optionsBn:["জওহরলাল নেহরু","মহাত্মা গান্ধী","রবীন্দ্রনাথ ঠাকুর","সুভাষচন্দ্র বসু"],
      optionsEn:["Jawaharlal Nehru","Mahatma Gandhi","Rabindranath Tagore","Subhas Chandra Bose"],
      answer:0,
      explanationBn:"জওহরলাল নেহরু 'দ্য ডিসকভারি অফ ইন্ডিয়া' লিখেছিলেন।",
      explanationEn:"Jawaharlal Nehru wrote 'The Discovery of India'."
    },
    {
      id:"gk-new-154",difficulty:"medium",
      bn:"উদ্ভিদের কোন অংশ প্রধানত জল শোষণ করে?",
      en:"Which part of a plant mainly absorbs water?",
      optionsBn:["মূল","পাতা","ফুল","ফল"],
      optionsEn:["Root","Leaf","Flower","Fruit"],
      answer:0,
      explanationBn:"উদ্ভিদের মূল মাটি থেকে জল শোষণ করে।",
      explanationEn:"Roots absorb water from the soil."
    },
    {
      id:"gk-new-155",difficulty:"medium",
      bn:"ভারতের নির্বাচন কমিশন কোন অনুচ্ছেদের অধীনে গঠিত?",
      en:"Under which Article is the Election Commission of India provided for?",
      optionsBn:["অনুচ্ছেদ ৩২৪","অনুচ্ছেদ ৩৫২","অনুচ্ছেদ ১৪৮","অনুচ্ছেদ ২৮০"],
      optionsEn:["Article 324","Article 352","Article 148","Article 280"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ৩২৪ নির্বাচন কমিশনের তত্ত্বাবধান ও নিয়ন্ত্রণের বিধান দেয়।",
      explanationEn:"Article 324 provides for the superintendence and control of elections."
    },
    {
      id:"gk-new-156",difficulty:"medium",
      bn:"কোন ভিটামিনের অভাবে রাতকানা রোগ হতে পারে?",
      en:"Deficiency of which vitamin can cause night blindness?",
      optionsBn:["ভিটামিন A","ভিটামিন B12","ভিটামিন C","ভিটামিন D"],
      optionsEn:["Vitamin A","Vitamin B12","Vitamin C","Vitamin D"],
      answer:0,
      explanationBn:"ভিটামিন A-এর অভাবে রাতকানা রোগ হতে পারে।",
      explanationEn:"Vitamin A deficiency can cause night blindness."
    },
    {
      id:"gk-new-157",difficulty:"hard",
      bn:"ভারতের সংবিধান কবে গৃহীত হয়েছিল?",
      en:"When was the Constitution of India adopted?",
      optionsBn:["২৬ নভেম্বর ১৯৪৯","১৫ আগস্ট ১৯৪৭","২৬ জানুয়ারি ১৯৫০","২ অক্টোবর ১৯৪৯"],
      optionsEn:["26 November 1949","15 August 1947","26 January 1950","2 October 1949"],
      answer:0,
      explanationBn:"২৬ নভেম্বর ১৯৪৯ সালে সংবিধান গৃহীত হয়।",
      explanationEn:"The Constitution of India was adopted on 26 November 1949."
    },
    {
      id:"gk-new-158",difficulty:"hard",
      bn:"'অর্থশাস্ত্র' গ্রন্থের রচয়িতা হিসেবে কাকে ধরা হয়?",
      en:"Who is traditionally credited with writing the 'Arthashastra'?",
      optionsBn:["কৌটিল্য","কালিদাস","বাণভট্ট","পাণিনি"],
      optionsEn:["Kautilya","Kalidasa","Banabhatta","Panini"],
      answer:0,
      explanationBn:"'অর্থশাস্ত্র' কৌটিল্য বা চাণক্যের নামে পরিচিত।",
      explanationEn:"The Arthashastra is traditionally attributed to Kautilya, also known as Chanakya."
    },
    {
      id:"gk-new-159",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অংশে মৌলিক কর্তব্য রয়েছে?",
      en:"In which Part of the Indian Constitution are Fundamental Duties listed?",
      optionsBn:["চতুর্থ-ক অংশ","তৃতীয় অংশ","দ্বিতীয় অংশ","পঞ্চম অংশ"],
      optionsEn:["Part IVA","Part III","Part II","Part V"],
      answer:0,
      explanationBn:"সংবিধানের চতুর্থ-ক অংশে মৌলিক কর্তব্য রয়েছে।",
      explanationEn:"Fundamental Duties are listed in Part IVA of the Constitution."
    },
    {
      id:"gk-new-160",difficulty:"hard",
      bn:"ভারতের প্রথম কৃত্রিম উপগ্রহের নাম কী?",
      en:"What was the name of India's first artificial satellite?",
      optionsBn:["আর্যভট্ট","ভাস্কর","রোহিণী","ইনস্যাট-১এ"],
      optionsEn:["Aryabhata","Bhaskara","Rohini","INSAT-1A"],
      answer:0,
      explanationBn:"১৯৭৫ সালে আর্যভট্ট ভারতের প্রথম কৃত্রিম উপগ্রহ হিসেবে উৎক্ষেপিত হয়।",
      explanationEn:"Aryabhata was launched in 1975 as India's first artificial satellite."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;
  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
// CODER RAJU.in - GK Part 9
(function () {
  const questions = [
    {
      id:"gk-new-161",difficulty:"easy",
      bn:"ভারতের জাতীয় ফল কোনটি?",
      en:"What is the national fruit of India?",
      optionsBn:["আম","কলা","আপেল","কমলালেবু"],
      optionsEn:["Mango","Banana","Apple","Orange"],
      answer:0,
      explanationBn:"আম ভারতের জাতীয় ফল হিসেবে স্বীকৃত।",
      explanationEn:"Mango is recognised as India's national fruit."
    },
    {
      id:"gk-new-162",difficulty:"easy",
      bn:"পৃথিবীর প্রাকৃতিক উপগ্রহ কোনটি?",
      en:"What is Earth's natural satellite?",
      optionsBn:["চাঁদ","মঙ্গল","সূর্য","শুক্র"],
      optionsEn:["Moon","Mars","Sun","Venus"],
      answer:0,
      explanationBn:"চাঁদ পৃথিবীর প্রাকৃতিক উপগ্রহ।",
      explanationEn:"The Moon is Earth's natural satellite."
    },
    {
      id:"gk-new-163",difficulty:"easy",
      bn:"জল ফুটলে সাধারণ বায়ুচাপে কত ডিগ্রি সেলসিয়াসে পৌঁছায়?",
      en:"At what temperature does water boil at normal atmospheric pressure?",
      optionsBn:["১০০°C","৫০°C","৮০°C","১২০°C"],
      optionsEn:["100°C","50°C","80°C","120°C"],
      answer:0,
      explanationBn:"সাধারণ বায়ুচাপে জল ১০০°C তাপমাত্রায় ফোটে।",
      explanationEn:"At normal atmospheric pressure, water boils at 100°C."
    },
    {
      id:"gk-new-164",difficulty:"easy",
      bn:"ভারতের জাতীয় গাছ কোনটি?",
      en:"What is the national tree of India?",
      optionsBn:["বটগাছ","নিমগাছ","আমগাছ","নারকেল গাছ"],
      optionsEn:["Banyan tree","Neem tree","Mango tree","Coconut tree"],
      answer:0,
      explanationBn:"বটগাছ ভারতের জাতীয় গাছ।",
      explanationEn:"The banyan tree is India's national tree."
    },
    {
      id:"gk-new-165",difficulty:"easy",
      bn:"একটি ত্রিভুজের কয়টি বাহু থাকে?",
      en:"How many sides does a triangle have?",
      optionsBn:["৩টি","৪টি","৫টি","৬টি"],
      optionsEn:["3","4","5","6"],
      answer:0,
      explanationBn:"ত্রিভুজের তিনটি বাহু থাকে।",
      explanationEn:"A triangle has three sides."
    },
    {
      id:"gk-new-166",difficulty:"easy",
      bn:"কোন প্রাণী ডিম পাড়ে?",
      en:"Which of these animals lays eggs?",
      optionsBn:["মুরগি","গরু","ছাগল","ঘোড়া"],
      optionsEn:["Hen","Cow","Goat","Horse"],
      answer:0,
      explanationBn:"মুরগি ডিম পাড়ে।",
      explanationEn:"A hen lays eggs."
    },
    {
      id:"gk-new-167",difficulty:"easy",
      bn:"ভারতের স্বাধীনতা দিবস কবে পালিত হয়?",
      en:"When is India's Independence Day celebrated?",
      optionsBn:["১৫ আগস্ট","২৬ জানুয়ারি","২ অক্টোবর","১৪ নভেম্বর"],
      optionsEn:["15 August","26 January","2 October","14 November"],
      answer:0,
      explanationBn:"প্রতি বছর ১৫ আগস্ট ভারতের স্বাধীনতা দিবস পালিত হয়।",
      explanationEn:"India celebrates Independence Day every year on 15 August."
    },
    {
      id:"gk-new-168",difficulty:"easy",
      bn:"কোন যন্ত্র দিয়ে তাপমাত্রা মাপা হয়?",
      en:"Which instrument is used to measure temperature?",
      optionsBn:["থার্মোমিটার","ব্যারোমিটার","অ্যামিটার","হাইগ্রোমিটার"],
      optionsEn:["Thermometer","Barometer","Ammeter","Hygrometer"],
      answer:0,
      explanationBn:"থার্মোমিটার দিয়ে তাপমাত্রা মাপা হয়।",
      explanationEn:"A thermometer is used to measure temperature."
    },
    {
      id:"gk-new-169",difficulty:"medium",
      bn:"ভারতের প্রথম মহিলা রাষ্ট্রপতি কে ছিলেন?",
      en:"Who was the first woman President of India?",
      optionsBn:["প্রতিভা পাটিল","ইন্দিরা গান্ধী","সরোজিনী নাইডু","মীরা কুমার"],
      optionsEn:["Pratibha Patil","Indira Gandhi","Sarojini Naidu","Meira Kumar"],
      answer:0,
      explanationBn:"প্রতিভা পাটিল ২০০৭ সালে ভারতের প্রথম মহিলা রাষ্ট্রপতি হন।",
      explanationEn:"Pratibha Patil became India's first woman President in 2007."
    },
    {
      id:"gk-new-170",difficulty:"medium",
      bn:"কোন নদীকে দক্ষিণ ভারতের গঙ্গা বলা হয়?",
      en:"Which river is often called the Ganga of South India?",
      optionsBn:["কাবেরী","নর্মদা","তাপ্তী","লুনি"],
      optionsEn:["Kaveri","Narmada","Tapti","Luni"],
      answer:0,
      explanationBn:"কাবেরী নদীকে অনেক সময় দক্ষিণ ভারতের গঙ্গা বলা হয়।",
      explanationEn:"The Kaveri is often called the Ganga of South India."
    },
    {
      id:"gk-new-171",difficulty:"medium",
      bn:"'গীতাঞ্জলি' কাব্যগ্রন্থের রচয়িতা কে?",
      en:"Who wrote the poetry collection 'Gitanjali'?",
      optionsBn:["রবীন্দ্রনাথ ঠাকুর","কাজী নজরুল ইসলাম","মাইকেল মধুসূদন দত্ত","বঙ্কিমচন্দ্র চট্টোপাধ্যায়"],
      optionsEn:["Rabindranath Tagore","Kazi Nazrul Islam","Michael Madhusudan Dutt","Bankim Chandra Chatterjee"],
      answer:0,
      explanationBn:"রবীন্দ্রনাথ ঠাকুর 'গীতাঞ্জলি' রচনা করেন।",
      explanationEn:"Rabindranath Tagore wrote 'Gitanjali'."
    },
    {
      id:"gk-new-172",difficulty:"medium",
      bn:"মানবদেহের সবচেয়ে বড় অঙ্গ কোনটি?",
      en:"What is the largest organ of the human body?",
      optionsBn:["ত্বক","যকৃৎ","হৃৎপিণ্ড","ফুসফুস"],
      optionsEn:["Skin","Liver","Heart","Lungs"],
      answer:0,
      explanationBn:"ত্বক মানবদেহের সবচেয়ে বড় অঙ্গ।",
      explanationEn:"The skin is the largest organ of the human body."
    },
    {
      id:"gk-new-173",difficulty:"medium",
      bn:"ভারতের কোন শহরকে গোলাপি শহর বলা হয়?",
      en:"Which Indian city is known as the Pink City?",
      optionsBn:["জয়পুর","উদয়পুর","জোধপুর","আগ্রা"],
      optionsEn:["Jaipur","Udaipur","Jodhpur","Agra"],
      answer:0,
      explanationBn:"রাজস্থানের জয়পুর গোলাপি শহর নামে পরিচিত।",
      explanationEn:"Jaipur in Rajasthan is known as the Pink City."
    },
    {
      id:"gk-new-174",difficulty:"medium",
      bn:"কোন গ্যাসকে হাসির গ্যাস বলা হয়?",
      en:"Which gas is commonly known as laughing gas?",
      optionsBn:["নাইট্রাস অক্সাইড","কার্বন ডাই-অক্সাইড","অক্সিজেন","হাইড্রোজেন"],
      optionsEn:["Nitrous oxide","Carbon dioxide","Oxygen","Hydrogen"],
      answer:0,
      explanationBn:"নাইট্রাস অক্সাইডকে হাসির গ্যাস বলা হয়।",
      explanationEn:"Nitrous oxide is commonly called laughing gas."
    },
    {
      id:"gk-new-175",difficulty:"medium",
      bn:"ভারতের জাতীয় জলজ প্রাণী কোনটি?",
      en:"What is India's national aquatic animal?",
      optionsBn:["গাঙ্গেয় ডলফিন","নীল তিমি","কচ্ছপ","হাঙর"],
      optionsEn:["Ganges river dolphin","Blue whale","Turtle","Shark"],
      answer:0,
      explanationBn:"গাঙ্গেয় নদীর ডলফিন ভারতের জাতীয় জলজ প্রাণী।",
      explanationEn:"The Ganges river dolphin is India's national aquatic animal."
    },
    {
      id:"gk-new-176",difficulty:"medium",
      bn:"কোন মহাদেশে সাহারা মরুভূমি অবস্থিত?",
      en:"On which continent is the Sahara Desert located?",
      optionsBn:["আফ্রিকা","এশিয়া","ইউরোপ","অস্ট্রেলিয়া"],
      optionsEn:["Africa","Asia","Europe","Australia"],
      answer:0,
      explanationBn:"সাহারা মরুভূমি আফ্রিকা মহাদেশে অবস্থিত।",
      explanationEn:"The Sahara Desert is located in Africa."
    },
    {
      id:"gk-new-177",difficulty:"hard",
      bn:"ভারতের সংবিধানের খসড়া কমিটির সভাপতি কে ছিলেন?",
      en:"Who chaired the Drafting Committee of the Indian Constitution?",
      optionsBn:["ড. বি. আর. আম্বেদকর","ড. রাজেন্দ্র প্রসাদ","জওহরলাল নেহরু","সর্দার বল্লভভাই প্যাটেল"],
      optionsEn:["Dr. B. R. Ambedkar","Dr. Rajendra Prasad","Jawaharlal Nehru","Sardar Vallabhbhai Patel"],
      answer:0,
      explanationBn:"ড. বি. আর. আম্বেদকর সংবিধানের খসড়া কমিটির সভাপতি ছিলেন।",
      explanationEn:"Dr. B. R. Ambedkar chaired the Constitution's Drafting Committee."
    },
    {
      id:"gk-new-178",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে অর্থ কমিশনের কথা বলা হয়েছে?",
      en:"Which Article of the Indian Constitution provides for the Finance Commission?",
      optionsBn:["অনুচ্ছেদ ২৮০","অনুচ্ছেদ ৩২৪","অনুচ্ছেদ ১৪৮","অনুচ্ছেদ ৩৫২"],
      optionsEn:["Article 280","Article 324","Article 148","Article 352"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ২৮০-এ অর্থ কমিশন গঠনের বিধান রয়েছে।",
      explanationEn:"Article 280 provides for the constitution of the Finance Commission."
    },
    {
      id:"gk-new-179",difficulty:"hard",
      bn:"'ইন্ডিকা' গ্রন্থের লেখক কে?",
      en:"Who wrote the ancient work 'Indica'?",
      optionsBn:["মেগাস্থিনিস","ফা-হিয়েন","হিউয়েন সাঙ","আল-বিরুনি"],
      optionsEn:["Megasthenes","Faxian","Xuanzang","Al-Biruni"],
      answer:0,
      explanationBn:"গ্রিক পর্যটক মেগাস্থিনিস 'ইন্ডিকা' রচনা করেন।",
      explanationEn:"The Greek ambassador Megasthenes wrote 'Indica'."
    },
    {
      id:"gk-new-180",difficulty:"hard",
      bn:"ভারতের সুপ্রিম কোর্টের বিচারপতিদের অবসরের বয়স কত?",
      en:"What is the retirement age of Supreme Court judges in India?",
      optionsBn:["৬৫ বছর","৬০ বছর","৬২ বছর","৬৮ বছর"],
      optionsEn:["65 years","60 years","62 years","68 years"],
      answer:0,
      explanationBn:"ভারতের সুপ্রিম কোর্টের বিচারপতিদের অবসরের বয়স ৬৫ বছর।",
      explanationEn:"The retirement age of Supreme Court judges in India is 65."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;
  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
// CODER RAJU.in - GK Part 10
(function () {
  const questions = [
    {
      id:"gk-new-181",difficulty:"easy",
      bn:"ভারতের জাতীয় নদী কোনটি?",
      en:"Which is the national river of India?",
      optionsBn:["গঙ্গা","যমুনা","ব্রহ্মপুত্র","গোদাবরী"],
      optionsEn:["Ganga","Yamuna","Brahmaputra","Godavari"],
      answer:0,
      explanationBn:"গঙ্গা নদী ভারতের জাতীয় নদী হিসেবে ঘোষিত।",
      explanationEn:"The Ganga is designated as India's national river."
    },
    {
      id:"gk-new-182",difficulty:"easy",
      bn:"পৃথিবীর সবচেয়ে বড় মহাসাগর কোনটি?",
      en:"Which is the largest ocean on Earth?",
      optionsBn:["প্রশান্ত মহাসাগর","আটলান্টিক মহাসাগর","ভারত মহাসাগর","আর্কটিক মহাসাগর"],
      optionsEn:["Pacific Ocean","Atlantic Ocean","Indian Ocean","Arctic Ocean"],
      answer:0,
      explanationBn:"প্রশান্ত মহাসাগর পৃথিবীর বৃহত্তম মহাসাগর।",
      explanationEn:"The Pacific Ocean is the largest ocean on Earth."
    },
    {
      id:"gk-new-183",difficulty:"easy",
      bn:"কোন পাখি মানুষের কথা অনুকরণ করতে পারে?",
      en:"Which bird is well known for imitating human speech?",
      optionsBn:["টিয়া","পেঙ্গুইন","উটপাখি","কাকাতুয়া মাছ"],
      optionsEn:["Parrot","Penguin","Ostrich","Goldfish"],
      answer:0,
      explanationBn:"টিয়া পাখি মানুষের কথা অনুকরণ করতে পারে।",
      explanationEn:"Parrots can imitate human speech."
    },
    {
      id:"gk-new-184",difficulty:"easy",
      bn:"একটি অধিবর্ষে কত দিন থাকে?",
      en:"How many days are there in a leap year?",
      optionsBn:["৩৬৬","৩৬৫","৩৬৪","৩৬৭"],
      optionsEn:["366","365","364","367"],
      answer:0,
      explanationBn:"অধিবর্ষে ৩৬৬ দিন থাকে।",
      explanationEn:"A leap year has 366 days."
    },
    {
      id:"gk-new-185",difficulty:"easy",
      bn:"কোন যন্ত্র দিয়ে বায়ুচাপ মাপা হয়?",
      en:"Which instrument measures atmospheric pressure?",
      optionsBn:["ব্যারোমিটার","থার্মোমিটার","স্পিডোমিটার","অ্যামিটার"],
      optionsEn:["Barometer","Thermometer","Speedometer","Ammeter"],
      answer:0,
      explanationBn:"ব্যারোমিটার দিয়ে বায়ুচাপ মাপা হয়।",
      explanationEn:"A barometer measures atmospheric pressure."
    },
    {
      id:"gk-new-186",difficulty:"easy",
      bn:"ভারতের প্রজাতন্ত্র দিবস কবে?",
      en:"When is India's Republic Day?",
      optionsBn:["২৬ জানুয়ারি","১৫ আগস্ট","২ অক্টোবর","১৪ নভেম্বর"],
      optionsEn:["26 January","15 August","2 October","14 November"],
      answer:0,
      explanationBn:"প্রতি বছর ২৬ জানুয়ারি প্রজাতন্ত্র দিবস পালিত হয়।",
      explanationEn:"Republic Day is celebrated every year on 26 January."
    },
    {
      id:"gk-new-187",difficulty:"easy",
      bn:"মানুষ শ্বাস নেওয়ার সময় কোন গ্যাস গ্রহণ করে?",
      en:"Which gas do humans take in when breathing?",
      optionsBn:["অক্সিজেন","কার্বন ডাই-অক্সাইড","হিলিয়াম","মিথেন"],
      optionsEn:["Oxygen","Carbon dioxide","Helium","Methane"],
      answer:0,
      explanationBn:"মানুষ শ্বাস নেওয়ার সময় বাতাস থেকে অক্সিজেন গ্রহণ করে।",
      explanationEn:"Humans take in oxygen from the air when breathing."
    },
    {
      id:"gk-new-188",difficulty:"easy",
      bn:"কম্পিউটারে লেখা টাইপ করার জন্য কোন যন্ত্র ব্যবহার করা হয়?",
      en:"Which device is used to type text on a computer?",
      optionsBn:["কিবোর্ড","মনিটর","স্পিকার","প্রিন্টার"],
      optionsEn:["Keyboard","Monitor","Speaker","Printer"],
      answer:0,
      explanationBn:"কিবোর্ড দিয়ে কম্পিউটারে লেখা টাইপ করা হয়।",
      explanationEn:"A keyboard is used to type text on a computer."
    },
    {
      id:"gk-new-189",difficulty:"medium",
      bn:"ভারতের প্রথম মহিলা মুখ্যমন্ত্রী কে ছিলেন?",
      en:"Who was India's first woman Chief Minister?",
      optionsBn:["সুচেতা কৃপলানি","ইন্দিরা গান্ধী","মমতা বন্দ্যোপাধ্যায়","জয়ললিতা"],
      optionsEn:["Sucheta Kripalani","Indira Gandhi","Mamata Banerjee","J. Jayalalithaa"],
      answer:0,
      explanationBn:"সুচেতা কৃপলানি উত্তরপ্রদেশের মুখ্যমন্ত্রী হয়ে ভারতের প্রথম মহিলা মুখ্যমন্ত্রী হন।",
      explanationEn:"Sucheta Kripalani became India's first woman Chief Minister in Uttar Pradesh."
    },
    {
      id:"gk-new-190",difficulty:"medium",
      bn:"কোন রাজ্যকে ভারতের চায়ের বাগানের জন্য বিশেষভাবে পরিচিত বলা হয়?",
      en:"Which Indian state is especially famous for its tea gardens?",
      optionsBn:["অসম","রাজস্থান","গোয়া","পাঞ্জাব"],
      optionsEn:["Assam","Rajasthan","Goa","Punjab"],
      answer:0,
      explanationBn:"অসম তার বিস্তৃত চা-বাগানের জন্য বিখ্যাত।",
      explanationEn:"Assam is famous for its extensive tea gardens."
    },
    {
      id:"gk-new-191",difficulty:"medium",
      bn:"ভারতের প্রথম কৃত্রিম উপগ্রহ আর্যভট্ট কোন বছর উৎক্ষেপিত হয়?",
      en:"In which year was India's first satellite Aryabhata launched?",
      optionsBn:["১৯৭৫","১৯৬৯","১৯৮০","১৯৮৪"],
      optionsEn:["1975","1969","1980","1984"],
      answer:0,
      explanationBn:"আর্যভট্ট ১৯৭৫ সালে উৎক্ষেপিত হয়।",
      explanationEn:"Aryabhata was launched in 1975."
    },
    {
      id:"gk-new-192",difficulty:"medium",
      bn:"কোন নদীকে 'বাংলার দুঃখ' বলা হতো?",
      en:"Which river was historically known as the 'Sorrow of Bengal'?",
      optionsBn:["দামোদর","তিস্তা","ময়ূরাক্ষী","রূপনারায়ণ"],
      optionsEn:["Damodar","Teesta","Mayurakshi","Rupnarayan"],
      answer:0,
      explanationBn:"দামোদর নদীর বন্যার কারণে একে 'বাংলার দুঃখ' বলা হতো।",
      explanationEn:"The Damodar was called the 'Sorrow of Bengal' because of its floods."
    },
    {
      id:"gk-new-193",difficulty:"medium",
      bn:"কোন বিজ্ঞানী আপেক্ষিকতার তত্ত্ব দিয়েছিলেন?",
      en:"Which scientist developed the theory of relativity?",
      optionsBn:["আলবার্ট আইনস্টাইন","আইজ্যাক নিউটন","গ্যালিলিও গ্যালিলি","মাইকেল ফ্যারাডে"],
      optionsEn:["Albert Einstein","Isaac Newton","Galileo Galilei","Michael Faraday"],
      answer:0,
      explanationBn:"আলবার্ট আইনস্টাইন আপেক্ষিকতার তত্ত্বের জন্য পরিচিত।",
      explanationEn:"Albert Einstein is known for developing the theory of relativity."
    },
    {
      id:"gk-new-194",difficulty:"medium",
      bn:"ভারতের কোন শহরে চারমিনার অবস্থিত?",
      en:"In which Indian city is the Charminar located?",
      optionsBn:["হায়দরাবাদ","লখনউ","ভোপাল","পাটনা"],
      optionsEn:["Hyderabad","Lucknow","Bhopal","Patna"],
      answer:0,
      explanationBn:"চারমিনার তেলেঙ্গানার হায়দরাবাদে অবস্থিত।",
      explanationEn:"The Charminar is located in Hyderabad, Telangana."
    },
    {
      id:"gk-new-195",difficulty:"medium",
      bn:"কোন রক্তের গ্রুপকে সাধারণত লোহিত রক্তকণিকা দানের ক্ষেত্রে সর্বজনীন দাতা বলা হয়?",
      en:"Which blood group is commonly called the universal red-cell donor?",
      optionsBn:["O নেগেটিভ","AB পজিটিভ","A পজিটিভ","B নেগেটিভ"],
      optionsEn:["O negative","AB positive","A positive","B negative"],
      answer:0,
      explanationBn:"O নেগেটিভ রক্তের লোহিত কণিকা জরুরি পরিস্থিতিতে সর্বজনীন দাতা হিসেবে ব্যবহৃত হতে পারে।",
      explanationEn:"O negative red blood cells can be used as universal donor cells in emergencies."
    },
    {
      id:"gk-new-196",difficulty:"medium",
      bn:"পৃথিবীর বায়ুমণ্ডলে সবচেয়ে বেশি কোন গ্যাস রয়েছে?",
      en:"Which gas is most abundant in Earth's atmosphere?",
      optionsBn:["নাইট্রোজেন","অক্সিজেন","কার্বন ডাই-অক্সাইড","আর্গন"],
      optionsEn:["Nitrogen","Oxygen","Carbon dioxide","Argon"],
      answer:0,
      explanationBn:"পৃথিবীর বায়ুমণ্ডলে প্রায় ৭৮ শতাংশ নাইট্রোজেন রয়েছে।",
      explanationEn:"Nitrogen makes up about 78% of Earth's atmosphere."
    },
    {
      id:"gk-new-197",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে সুপ্রিম কোর্ট প্রতিষ্ঠার বিধান রয়েছে?",
      en:"Which Article provides for the establishment of the Supreme Court of India?",
      optionsBn:["অনুচ্ছেদ ১২৪","অনুচ্ছেদ ৩২","অনুচ্ছেদ ২১৪","অনুচ্ছেদ ৩৬৮"],
      optionsEn:["Article 124","Article 32","Article 214","Article 368"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ১২৪-এ সুপ্রিম কোর্ট প্রতিষ্ঠা ও গঠনের বিধান রয়েছে।",
      explanationEn:"Article 124 provides for the establishment and constitution of the Supreme Court."
    },
    {
      id:"gk-new-198",difficulty:"hard",
      bn:"'রাজতরঙ্গিণী' গ্রন্থের রচয়িতা কে?",
      en:"Who wrote the historical work 'Rajatarangini'?",
      optionsBn:["কলহন","বাণভট্ট","কালিদাস","বিশাখদত্ত"],
      optionsEn:["Kalhana","Banabhatta","Kalidasa","Vishakhadatta"],
      answer:0,
      explanationBn:"কলহন দ্বাদশ শতকে 'রাজতরঙ্গিণী' রচনা করেন।",
      explanationEn:"Kalhana wrote 'Rajatarangini' in the 12th century."
    },
    {
      id:"gk-new-199",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে সংবিধান সংশোধনের পদ্ধতি বলা হয়েছে?",
      en:"Which Article describes the procedure for amending the Indian Constitution?",
      optionsBn:["অনুচ্ছেদ ৩৬৮","অনুচ্ছেদ ৩৫২","অনুচ্ছেদ ২৮০","অনুচ্ছেদ ১৪৮"],
      optionsEn:["Article 368","Article 352","Article 280","Article 148"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ৩৬৮-এ সংবিধান সংশোধনের পদ্ধতি রয়েছে।",
      explanationEn:"Article 368 lays down the procedure for constitutional amendments."
    },
    {
      id:"gk-new-200",difficulty:"hard",
      bn:"ভারতের প্রথম উপগ্রহ উৎক্ষেপণ যান SLV-3-এর প্রকল্প পরিচালক কে ছিলেন?",
      en:"Who was the Project Director of India's first satellite launch vehicle, SLV-3?",
      optionsBn:["এ. পি. জে. আবদুল কালাম","বিক্রম সারাভাই","হোমি ভাবা","সতীশ ধাওয়ান"],
      optionsEn:["A. P. J. Abdul Kalam","Vikram Sarabhai","Homi Bhabha","Satish Dhawan"],
      answer:0,
      explanationBn:"এ. পি. জে. আবদুল কালাম SLV-3 প্রকল্পের নেতৃত্ব দিয়েছিলেন।",
      explanationEn:"A. P. J. Abdul Kalam led the SLV-3 project as its Project Director."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;
  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
// CODER RAJU.in - GK Part 11
(function () {
  const questions = [
    {
      id:"gk-new-201",difficulty:"easy",
      bn:"ভারতের জাতীয় খেলা হিসেবে সরকারিভাবে কোন খেলাকে ঘোষণা করা হয়েছে?",
      en:"Which sport has been officially declared India's national sport?",
      optionsBn:["কোনোটিই নয়","হকি","ক্রিকেট","ফুটবল"],
      optionsEn:["None","Hockey","Cricket","Football"],
      answer:0,
      explanationBn:"ভারত সরকার কোনো খেলাকে আনুষ্ঠানিকভাবে জাতীয় খেলা ঘোষণা করেনি।",
      explanationEn:"The Government of India has not officially declared any sport as the national sport."
    },
    {
      id:"gk-new-202",difficulty:"easy",
      bn:"মানুষের শরীরে মোট কয়টি ফুসফুস থাকে?",
      en:"How many lungs does a human normally have?",
      optionsBn:["২টি","১টি","৩টি","৪টি"],
      optionsEn:["2","1","3","4"],
      answer:0,
      explanationBn:"মানুষের শরীরে সাধারণত দুটি ফুসফুস থাকে।",
      explanationEn:"Humans normally have two lungs."
    },
    {
      id:"gk-new-203",difficulty:"easy",
      bn:"কোন প্রাণীকে জঙ্গলের রাজা বলা হয়?",
      en:"Which animal is popularly called the king of the jungle?",
      optionsBn:["সিংহ","বাঘ","হাতি","চিতাবাঘ"],
      optionsEn:["Lion","Tiger","Elephant","Leopard"],
      answer:0,
      explanationBn:"সিংহকে প্রচলিতভাবে জঙ্গলের রাজা বলা হয়।",
      explanationEn:"The lion is popularly known as the king of the jungle."
    },
    {
      id:"gk-new-204",difficulty:"easy",
      bn:"ভারতের রাজধানী কোনটি?",
      en:"What is the capital of India?",
      optionsBn:["নয়াদিল্লি","মুম্বাই","কলকাতা","চেন্নাই"],
      optionsEn:["New Delhi","Mumbai","Kolkata","Chennai"],
      answer:0,
      explanationBn:"নয়াদিল্লি ভারতের রাজধানী।",
      explanationEn:"New Delhi is the capital of India."
    },
    {
      id:"gk-new-205",difficulty:"easy",
      bn:"সূর্যের আলো থেকে আমাদের শরীরে কোন ভিটামিন তৈরি হতে সাহায্য করে?",
      en:"Which vitamin can the human body produce with the help of sunlight?",
      optionsBn:["ভিটামিন D","ভিটামিন A","ভিটামিন B12","ভিটামিন C"],
      optionsEn:["Vitamin D","Vitamin A","Vitamin B12","Vitamin C"],
      answer:0,
      explanationBn:"সূর্যের UVB রশ্মি ত্বকে ভিটামিন D তৈরিতে সাহায্য করে।",
      explanationEn:"UVB rays from sunlight help the skin produce vitamin D."
    },
    {
      id:"gk-new-206",difficulty:"easy",
      bn:"একটি বর্গক্ষেত্রের কয়টি সমান বাহু থাকে?",
      en:"How many equal sides does a square have?",
      optionsBn:["৪টি","৩টি","৫টি","৬টি"],
      optionsEn:["4","3","5","6"],
      answer:0,
      explanationBn:"বর্গক্ষেত্রের চারটি বাহুই সমান।",
      explanationEn:"All four sides of a square are equal."
    },
    {
      id:"gk-new-207",difficulty:"easy",
      bn:"কোন ধাতু সাধারণ তাপমাত্রায় তরল অবস্থায় থাকে?",
      en:"Which metal is liquid at ordinary room temperature?",
      optionsBn:["পারদ","লোহা","তামা","অ্যালুমিনিয়াম"],
      optionsEn:["Mercury","Iron","Copper","Aluminium"],
      answer:0,
      explanationBn:"পারদ সাধারণ ঘরের তাপমাত্রায় তরল ধাতু।",
      explanationEn:"Mercury is a metal that is liquid at ordinary room temperature."
    },
    {
      id:"gk-new-208",difficulty:"easy",
      bn:"ভারতের জাতীয় ফুল কোনটি?",
      en:"What is the national flower of India?",
      optionsBn:["পদ্ম","গোলাপ","জবা","সূর্যমুখী"],
      optionsEn:["Lotus","Rose","Hibiscus","Sunflower"],
      answer:0,
      explanationBn:"পদ্ম ভারতের জাতীয় ফুল।",
      explanationEn:"The lotus is India's national flower."
    },
    {
      id:"gk-new-209",difficulty:"medium",
      bn:"ভারতের প্রথম মহিলা আইপিএস অফিসার কে ছিলেন?",
      en:"Who was India's first woman IPS officer?",
      optionsBn:["কিরণ বেদী","অন্না রাজাম মালহোত্রা","প্রতিভা পাটিল","মীরা কুমার"],
      optionsEn:["Kiran Bedi","Anna Rajam Malhotra","Pratibha Patil","Meira Kumar"],
      answer:0,
      explanationBn:"কিরণ বেদী ভারতের প্রথম মহিলা IPS অফিসার হন ১৯৭২ সালে।",
      explanationEn:"Kiran Bedi became India's first woman IPS officer in 1972."
    },
    {
      id:"gk-new-210",difficulty:"medium",
      bn:"পশ্চিমবঙ্গের রাজ্য প্রাণী কোনটি?",
      en:"What is the state animal of West Bengal?",
      optionsBn:["মেছো বিড়াল","রয়্যাল বেঙ্গল টাইগার","হাতি","গণ্ডার"],
      optionsEn:["Fishing cat","Royal Bengal tiger","Elephant","Rhinoceros"],
      answer:0,
      explanationBn:"মেছো বিড়াল পশ্চিমবঙ্গের রাজ্য প্রাণী।",
      explanationEn:"The fishing cat is the state animal of West Bengal."
    },
    {
      id:"gk-new-211",difficulty:"medium",
      bn:"ভারতের প্রথম গভর্নর জেনারেল কে ছিলেন?",
      en:"Who was the first Governor-General of independent India?",
      optionsBn:["লর্ড মাউন্টব্যাটেন","সি. রাজাগোপালাচারী","ওয়ারেন হেস্টিংস","লর্ড কার্জন"],
      optionsEn:["Lord Mountbatten","C. Rajagopalachari","Warren Hastings","Lord Curzon"],
      answer:0,
      explanationBn:"লর্ড মাউন্টব্যাটেন স্বাধীন ভারতের প্রথম গভর্নর জেনারেল ছিলেন।",
      explanationEn:"Lord Mountbatten was the first Governor-General of independent India."
    },
    {
      id:"gk-new-212",difficulty:"medium",
      bn:"কোন নদী পশ্চিমবঙ্গের ওপর দিয়ে প্রবাহিত হয়ে বঙ্গোপসাগরে মিশেছে?",
      en:"Which major river flows through West Bengal and reaches the Bay of Bengal?",
      optionsBn:["হুগলি","গোদাবরী","কৃষ্ণা","কাবেরী"],
      optionsEn:["Hooghly","Godavari","Krishna","Kaveri"],
      answer:0,
      explanationBn:"হুগলি নদী পশ্চিমবঙ্গের মধ্য দিয়ে প্রবাহিত হয়ে বঙ্গোপসাগরে মিশেছে।",
      explanationEn:"The Hooghly River flows through West Bengal and reaches the Bay of Bengal."
    },
    {
      id:"gk-new-213",difficulty:"medium",
      bn:"কম্পিউটারের CPU-এর পূর্ণরূপ কী?",
      en:"What is the full form of CPU?",
      optionsBn:["Central Processing Unit","Computer Personal Unit","Central Program Utility","Control Processing User"],
      optionsEn:["Central Processing Unit","Computer Personal Unit","Central Program Utility","Control Processing User"],
      answer:0,
      explanationBn:"CPU-এর পূর্ণরূপ Central Processing Unit।",
      explanationEn:"CPU stands for Central Processing Unit."
    },
    {
      id:"gk-new-214",difficulty:"medium",
      bn:"কোন স্তর পৃথিবীকে সূর্যের ক্ষতিকর অতিবেগুনি রশ্মি থেকে রক্ষা করতে সাহায্য করে?",
      en:"Which atmospheric layer helps protect Earth from harmful ultraviolet radiation?",
      optionsBn:["ওজোন স্তর","ট্রপোস্ফিয়ার","আয়নমণ্ডল","মেসোস্ফিয়ার"],
      optionsEn:["Ozone layer","Troposphere","Ionosphere","Mesosphere"],
      answer:0,
      explanationBn:"ওজোন স্তর সূর্যের ক্ষতিকর অতিবেগুনি রশ্মির একটি বড় অংশ শোষণ করে।",
      explanationEn:"The ozone layer absorbs much of the Sun's harmful ultraviolet radiation."
    },
    {
      id:"gk-new-215",difficulty:"medium",
      bn:"ভারতের কোন রাজ্যে সুন্দরবনের বৃহত্তম অংশ অবস্থিত?",
      en:"In which Indian state is the largest part of the Sundarbans located?",
      optionsBn:["পশ্চিমবঙ্গ","ওড়িশা","অসম","ত্রিপুরা"],
      optionsEn:["West Bengal","Odisha","Assam","Tripura"],
      answer:0,
      explanationBn:"ভারতের সুন্দরবনের বৃহত্তম অংশ পশ্চিমবঙ্গে অবস্থিত।",
      explanationEn:"The largest Indian portion of the Sundarbans is in West Bengal."
    },
    {
      id:"gk-new-216",difficulty:"medium",
      bn:"কোন বিজ্ঞানী টেলিফোন আবিষ্কারের জন্য পরিচিত?",
      en:"Which inventor is commonly credited with inventing the telephone?",
      optionsBn:["আলেকজান্ডার গ্রাহাম বেল","থমাস এডিসন","জেমস ওয়াট","মাইকেল ফ্যারাডে"],
      optionsEn:["Alexander Graham Bell","Thomas Edison","James Watt","Michael Faraday"],
      answer:0,
      explanationBn:"আলেকজান্ডার গ্রাহাম বেল টেলিফোনের জন্য বিশেষভাবে পরিচিত।",
      explanationEn:"Alexander Graham Bell is widely associated with the invention of the telephone."
    },
    {
      id:"gk-new-217",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে রাজ্যগুলির মধ্যে আন্তঃরাজ্য পরিষদের বিধান রয়েছে?",
      en:"Which Article provides for an Inter-State Council in India?",
      optionsBn:["অনুচ্ছেদ ২৬৩","অনুচ্ছেদ ২৮০","অনুচ্ছেদ ৩২৪","অনুচ্ছেদ ৩৫২"],
      optionsEn:["Article 263","Article 280","Article 324","Article 352"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ২৬৩ আন্তঃরাজ্য পরিষদ গঠনের বিধান দেয়।",
      explanationEn:"Article 263 provides for the establishment of an Inter-State Council."
    },
    {
      id:"gk-new-218",difficulty:"hard",
      bn:"'আনন্দমঠ' উপন্যাসের লেখক কে?",
      en:"Who wrote the novel 'Anandamath'?",
      optionsBn:["বঙ্কিমচন্দ্র চট্টোপাধ্যায়","রবীন্দ্রনাথ ঠাকুর","শরৎচন্দ্র চট্টোপাধ্যায়","বিভূতিভূষণ বন্দ্যোপাধ্যায়"],
      optionsEn:["Bankim Chandra Chatterjee","Rabindranath Tagore","Sarat Chandra Chattopadhyay","Bibhutibhushan Bandyopadhyay"],
      answer:0,
      explanationBn:"বঙ্কিমচন্দ্র চট্টোপাধ্যায় 'আনন্দমঠ' উপন্যাস রচনা করেন।",
      explanationEn:"Bankim Chandra Chatterjee wrote the novel 'Anandamath'."
    },
    {
      id:"gk-new-219",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন তফসিলে স্বীকৃত ভাষাগুলির তালিকা রয়েছে?",
      en:"Which Schedule of the Indian Constitution lists the recognised languages?",
      optionsBn:["অষ্টম তফসিল","পঞ্চম তফসিল","ষষ্ঠ তফসিল","দশম তফসিল"],
      optionsEn:["Eighth Schedule","Fifth Schedule","Sixth Schedule","Tenth Schedule"],
      answer:0,
      explanationBn:"অষ্টম তফসিলে ভারতের স্বীকৃত ভাষাগুলির তালিকা রয়েছে।",
      explanationEn:"The Eighth Schedule lists the recognised languages of India."
    },
    {
      id:"gk-new-220",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে ভারতের নিয়ন্ত্রক ও মহাহিসাব নিরীক্ষকের (CAG) পদ রয়েছে?",
      en:"Which Article provides for the Comptroller and Auditor General of India?",
      optionsBn:["অনুচ্ছেদ ১৪৮","অনুচ্ছেদ ১২৪","অনুচ্ছেদ ২৮০","অনুচ্ছেদ ৩২৪"],
      optionsEn:["Article 148","Article 124","Article 280","Article 324"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ১৪৮-এ CAG-এর পদ ও নিয়োগের বিধান রয়েছে।",
      explanationEn:"Article 148 provides for the office of the CAG."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;
  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
// CODER RAJU.in - GK Part 12
(function () {
  const questions = [
    {
      id:"gk-new-221",difficulty:"easy",
      bn:"ভারতের জাতীয় সংগীত 'বন্দে মাতরম্' কে রচনা করেছিলেন?",
      en:"Who wrote India's national song 'Vande Mataram'?",
      optionsBn:["বঙ্কিমচন্দ্র চট্টোপাধ্যায়","রবীন্দ্রনাথ ঠাকুর","কাজী নজরুল ইসলাম","মাইকেল মধুসূদন দত্ত"],
      optionsEn:["Bankim Chandra Chatterjee","Rabindranath Tagore","Kazi Nazrul Islam","Michael Madhusudan Dutt"],
      answer:0,
      explanationBn:"বঙ্কিমচন্দ্র চট্টোপাধ্যায় 'বন্দে মাতরম্' রচনা করেন।",
      explanationEn:"Bankim Chandra Chatterjee wrote 'Vande Mataram'."
    },
    {
      id:"gk-new-222",difficulty:"easy",
      bn:"মানুষের শরীরে কয়টি কিডনি থাকে?",
      en:"How many kidneys does a human normally have?",
      optionsBn:["২টি","১টি","৩টি","৪টি"],
      optionsEn:["2","1","3","4"],
      answer:0,
      explanationBn:"মানুষের শরীরে সাধারণত দুটি কিডনি থাকে।",
      explanationEn:"Humans normally have two kidneys."
    },
    {
      id:"gk-new-223",difficulty:"easy",
      bn:"পৃথিবীর সবচেয়ে কাছের নক্ষত্র কোনটি?",
      en:"Which is the closest star to Earth?",
      optionsBn:["সূর্য","সিরিয়াস","ধ্রুবতারা","প্রক্সিমা সেন্টরি"],
      optionsEn:["The Sun","Sirius","Polaris","Proxima Centauri"],
      answer:0,
      explanationBn:"সূর্য পৃথিবীর সবচেয়ে কাছের নক্ষত্র।",
      explanationEn:"The Sun is the closest star to Earth."
    },
    {
      id:"gk-new-224",difficulty:"easy",
      bn:"কোন উৎস থেকে জলবিদ্যুৎ উৎপাদন করা হয়?",
      en:"What is used to generate hydroelectric power?",
      optionsBn:["প্রবাহিত বা পতিত জল","কয়লা","প্রাকৃতিক গ্যাস","কাঠ"],
      optionsEn:["Flowing or falling water","Coal","Natural gas","Wood"],
      answer:0,
      explanationBn:"প্রবাহিত বা উচ্চতা থেকে পতিত জলের শক্তি ব্যবহার করে জলবিদ্যুৎ তৈরি হয়।",
      explanationEn:"Hydroelectricity is generated using the energy of flowing or falling water."
    },
    {
      id:"gk-new-225",difficulty:"easy",
      bn:"ভারতের জাতীয় ক্যালেন্ডার কোন শকাব্দের উপর ভিত্তি করে তৈরি?",
      en:"India's national calendar is based on which era?",
      optionsBn:["শকাব্দ","বিক্রম সংবৎ","হিজরি","গ্রেগরিয়ান"],
      optionsEn:["Saka Era","Vikram Samvat","Hijri Era","Gregorian Era"],
      answer:0,
      explanationBn:"ভারতের জাতীয় ক্যালেন্ডার শকাব্দের উপর ভিত্তি করে তৈরি।",
      explanationEn:"India's national calendar is based on the Saka Era."
    },
    {
      id:"gk-new-226",difficulty:"easy",
      bn:"কোন যন্ত্র দিয়ে ভূমিকম্পের কম্পন রেকর্ড করা হয়?",
      en:"Which instrument records earthquake vibrations?",
      optionsBn:["সিসমোগ্রাফ","ব্যারোমিটার","থার্মোমিটার","অ্যানিমোমিটার"],
      optionsEn:["Seismograph","Barometer","Thermometer","Anemometer"],
      answer:0,
      explanationBn:"সিসমোগ্রাফ ভূমিকম্পের কম্পন রেকর্ড করে।",
      explanationEn:"A seismograph records earthquake vibrations."
    },
    {
      id:"gk-new-227",difficulty:"easy",
      bn:"ভারতের জাতীয় প্রতীক কোথা থেকে নেওয়া হয়েছে?",
      en:"From where was India's State Emblem adopted?",
      optionsBn:["সারনাথের অশোক স্তম্ভের সিংহশীর্ষ","কুতুব মিনার","লালকেল্লা","সাঁচি স্তূপ"],
      optionsEn:["Lion Capital of Ashoka at Sarnath","Qutub Minar","Red Fort","Sanchi Stupa"],
      answer:0,
      explanationBn:"সারনাথের অশোক স্তম্ভের সিংহশীর্ষ থেকে ভারতের জাতীয় প্রতীক নেওয়া হয়েছে।",
      explanationEn:"India's State Emblem was adopted from the Lion Capital of Ashoka at Sarnath."
    },
    {
      id:"gk-new-228",difficulty:"easy",
      bn:"কোন গ্রহকে লাল গ্রহ বলা হয়?",
      en:"Which planet is known as the Red Planet?",
      optionsBn:["মঙ্গল","বৃহস্পতি","শুক্র","বুধ"],
      optionsEn:["Mars","Jupiter","Venus","Mercury"],
      answer:0,
      explanationBn:"মঙ্গলের পৃষ্ঠে লৌহ অক্সাইড থাকার কারণে একে লাল গ্রহ বলা হয়।",
      explanationEn:"Mars is called the Red Planet because of iron oxide on its surface."
    },
    {
      id:"gk-new-229",difficulty:"medium",
      bn:"ভারতের প্রথম মহিলা রাজ্যপাল কে ছিলেন?",
      en:"Who was the first woman Governor in India?",
      optionsBn:["সরোজিনী নাইডু","বিজয়লক্ষ্মী পণ্ডিত","সুচেতা কৃপলানি","প্রতিভা পাটিল"],
      optionsEn:["Sarojini Naidu","Vijaya Lakshmi Pandit","Sucheta Kripalani","Pratibha Patil"],
      answer:0,
      explanationBn:"সরোজিনী নাইডু উত্তরপ্রদেশের রাজ্যপাল হিসেবে ভারতের প্রথম মহিলা রাজ্যপাল হন।",
      explanationEn:"Sarojini Naidu became India's first woman Governor, serving in Uttar Pradesh."
    },
    {
      id:"gk-new-230",difficulty:"medium",
      bn:"ভারতের কোন রাজ্যকে 'উদীয়মান সূর্যের দেশ' বলা হয়?",
      en:"Which Indian state is known as the 'Land of the Rising Sun'?",
      optionsBn:["অরুণাচল প্রদেশ","আসাম","সিকিম","মণিপুর"],
      optionsEn:["Arunachal Pradesh","Assam","Sikkim","Manipur"],
      answer:0,
      explanationBn:"ভারতের পূর্বতম রাজ্য অরুণাচল প্রদেশকে 'উদীয়মান সূর্যের দেশ' বলা হয়।",
      explanationEn:"Arunachal Pradesh is known as the Land of the Rising Sun."
    },
    {
      id:"gk-new-231",difficulty:"medium",
      bn:"কোন নদীকে ভারতের দীর্ঘতম নদী বলা হয়?",
      en:"Which river is generally recognised as the longest river flowing entirely within India?",
      optionsBn:["গঙ্গা","গোদাবরী","কৃষ্ণা","নর্মদা"],
      optionsEn:["Ganga","Godavari","Krishna","Narmada"],
      answer:0,
      explanationBn:"ভারতের মধ্যে প্রবাহিত নদীগুলির মধ্যে গঙ্গাকে সাধারণত দীর্ঘতম বলা হয়।",
      explanationEn:"The Ganga is generally regarded as the longest river flowing within India."
    },
    {
      id:"gk-new-232",difficulty:"medium",
      bn:"'উইংস অফ ফায়ার' বইটির সহ-লেখক কে ছিলেন?",
      en:"Who co-authored the book 'Wings of Fire'?",
      optionsBn:["এ. পি. জে. আবদুল কালাম ও অরুণ তিওয়ারি","এ. পি. জে. আবদুল কালাম ও বিক্রম সারাভাই","রবীন্দ্রনাথ ঠাকুর ও অমর্ত্য সেন","হোমি ভাবা ও সতীশ ধাওয়ান"],
      optionsEn:["A. P. J. Abdul Kalam and Arun Tiwari","A. P. J. Abdul Kalam and Vikram Sarabhai","Rabindranath Tagore and Amartya Sen","Homi Bhabha and Satish Dhawan"],
      answer:0,
      explanationBn:"'উইংস অফ ফায়ার' এ. পি. জে. আবদুল কালাম ও অরুণ তিওয়ারির লেখা আত্মজীবনীমূলক বই।",
      explanationEn:"'Wings of Fire' is an autobiographical book by A. P. J. Abdul Kalam and Arun Tiwari."
    },
    {
      id:"gk-new-233",difficulty:"medium",
      bn:"কোন ভিটামিনের অভাবে স্কার্ভি রোগ হয়?",
      en:"Deficiency of which vitamin causes scurvy?",
      optionsBn:["ভিটামিন C","ভিটামিন A","ভিটামিন D","ভিটামিন K"],
      optionsEn:["Vitamin C","Vitamin A","Vitamin D","Vitamin K"],
      answer:0,
      explanationBn:"ভিটামিন C-এর অভাবে স্কার্ভি রোগ হতে পারে।",
      explanationEn:"Vitamin C deficiency can cause scurvy."
    },
    {
      id:"gk-new-234",difficulty:"medium",
      bn:"ভারতের কোন শহরে ইন্ডিয়ান ইনস্টিটিউট অফ সায়েন্স অবস্থিত?",
      en:"In which city is the Indian Institute of Science located?",
      optionsBn:["বেঙ্গালুরু","কলকাতা","দিল্লি","হায়দরাবাদ"],
      optionsEn:["Bengaluru","Kolkata","Delhi","Hyderabad"],
      answer:0,
      explanationBn:"ইন্ডিয়ান ইনস্টিটিউট অফ সায়েন্স বেঙ্গালুরুতে অবস্থিত।",
      explanationEn:"The Indian Institute of Science is located in Bengaluru."
    },
    {
      id:"gk-new-235",difficulty:"medium",
      bn:"ভারতের প্রথম মেট্রো রেল পরিষেবা কোন শহরে চালু হয়?",
      en:"In which city did India's first metro rail service begin?",
      optionsBn:["কলকাতা","দিল্লি","মুম্বাই","চেন্নাই"],
      optionsEn:["Kolkata","Delhi","Mumbai","Chennai"],
      answer:0,
      explanationBn:"ভারতের প্রথম মেট্রো রেল পরিষেবা কলকাতায় চালু হয়।",
      explanationEn:"India's first metro rail service began in Kolkata."
    },
    {
      id:"gk-new-236",difficulty:"medium",
      bn:"মানবদেহে ইনসুলিন কোন অঙ্গ থেকে নিঃসৃত হয়?",
      en:"Which organ produces insulin in the human body?",
      optionsBn:["অগ্ন্যাশয়","যকৃৎ","কিডনি","ফুসফুস"],
      optionsEn:["Pancreas","Liver","Kidney","Lungs"],
      answer:0,
      explanationBn:"অগ্ন্যাশয়ের বিটা কোষ ইনসুলিন তৈরি করে।",
      explanationEn:"Beta cells in the pancreas produce insulin."
    },
    {
      id:"gk-new-237",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে রাষ্ট্রপতির অধ্যাদেশ জারির ক্ষমতা রয়েছে?",
      en:"Which Article gives the President of India the power to promulgate ordinances?",
      optionsBn:["অনুচ্ছেদ ১২৩","অনুচ্ছেদ ২১৩","অনুচ্ছেদ ৩৫২","অনুচ্ছেদ ৩৬৮"],
      optionsEn:["Article 123","Article 213","Article 352","Article 368"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ১২৩ রাষ্ট্রপতির অধ্যাদেশ জারির ক্ষমতা নির্ধারণ করে।",
      explanationEn:"Article 123 provides the President's ordinance-making power."
    },
    {
      id:"gk-new-238",difficulty:"hard",
      bn:"'ইন্ডিয়া উইনস ফ্রিডম' বইটির লেখক কে?",
      en:"Who wrote the book 'India Wins Freedom'?",
      optionsBn:["মৌলানা আবুল কালাম আজাদ","জওহরলাল নেহরু","সর্দার বল্লভভাই প্যাটেল","রাজেন্দ্র প্রসাদ"],
      optionsEn:["Maulana Abul Kalam Azad","Jawaharlal Nehru","Sardar Vallabhbhai Patel","Rajendra Prasad"],
      answer:0,
      explanationBn:"মৌলানা আবুল কালাম আজাদ 'ইন্ডিয়া উইনস ফ্রিডম' লিখেছিলেন।",
      explanationEn:"Maulana Abul Kalam Azad wrote 'India Wins Freedom'."
    },
    {
      id:"gk-new-239",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে সুপ্রিম কোর্টের পরামর্শমূলক এখতিয়ার রয়েছে?",
      en:"Which Article provides the Supreme Court of India's advisory jurisdiction?",
      optionsBn:["অনুচ্ছেদ ১৪৩","অনুচ্ছেদ ১৩১","অনুচ্ছেদ ১৩৬","অনুচ্ছেদ ১৪১"],
      optionsEn:["Article 143","Article 131","Article 136","Article 141"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ১৪৩ অনুযায়ী রাষ্ট্রপতি সুপ্রিম কোর্টের পরামর্শ চাইতে পারেন।",
      explanationEn:"Under Article 143, the President may seek the Supreme Court's advisory opinion."
    },
    {
      id:"gk-new-240",difficulty:"hard",
      bn:"ভারতের প্রথম ভারতীয় গভর্নর জেনারেল কে ছিলেন?",
      en:"Who was the first Indian Governor-General of India?",
      optionsBn:["সি. রাজাগোপালাচারী","লর্ড মাউন্টব্যাটেন","ড. রাজেন্দ্র প্রসাদ","জওহরলাল নেহরু"],
      optionsEn:["C. Rajagopalachari","Lord Mountbatten","Dr. Rajendra Prasad","Jawaharlal Nehru"],
      answer:0,
      explanationBn:"সি. রাজাগোপালাচারী ছিলেন স্বাধীন ভারতের প্রথম ও একমাত্র ভারতীয় গভর্নর জেনারেল।",
      explanationEn:"C. Rajagopalachari was the first and only Indian Governor-General of independent India."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;
  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
// CODER RAJU.in - GK Part 13
(function () {
  const questions = [
    {
      id:"gk-new-241",difficulty:"easy",
      bn:"ভারতের জাতীয় পশু কোনটি?",
      en:"What is the national animal of India?",
      optionsBn:["রয়্যাল বেঙ্গল টাইগার","এশীয় সিংহ","হাতি","চিতাবাঘ"],
      optionsEn:["Royal Bengal Tiger","Asiatic Lion","Elephant","Leopard"],
      answer:0,
      explanationBn:"রয়্যাল বেঙ্গল টাইগার ভারতের জাতীয় পশু।",
      explanationEn:"The Royal Bengal Tiger is India's national animal."
    },
    {
      id:"gk-new-242",difficulty:"easy",
      bn:"পৃথিবীর সবচেয়ে উঁচু পর্বতশৃঙ্গ কোনটি?",
      en:"Which is the highest mountain peak on Earth?",
      optionsBn:["মাউন্ট এভারেস্ট","কে২","কাঞ্চনজঙ্ঘা","মাকালু"],
      optionsEn:["Mount Everest","K2","Kangchenjunga","Makalu"],
      answer:0,
      explanationBn:"মাউন্ট এভারেস্ট সমুদ্রপৃষ্ঠ থেকে পৃথিবীর সর্বোচ্চ পর্বতশৃঙ্গ।",
      explanationEn:"Mount Everest is the highest mountain above sea level."
    },
    {
      id:"gk-new-243",difficulty:"easy",
      bn:"কোন রক্তকণিকা শরীরে অক্সিজেন বহন করে?",
      en:"Which blood cells carry oxygen around the body?",
      optionsBn:["লোহিত রক্তকণিকা","শ্বেত রক্তকণিকা","প্লেটলেট","প্লাজমা"],
      optionsEn:["Red blood cells","White blood cells","Platelets","Plasma"],
      answer:0,
      explanationBn:"লোহিত রক্তকণিকার হিমোগ্লোবিন অক্সিজেন বহন করে।",
      explanationEn:"Haemoglobin in red blood cells carries oxygen."
    },
    {
      id:"gk-new-244",difficulty:"easy",
      bn:"ভারতের জাতীয় সঙ্গীত কত সময়ে সম্পূর্ণ গাওয়া হয়?",
      en:"What is the prescribed full duration of India's national anthem?",
      optionsBn:["প্রায় ৫২ সেকেন্ড","প্রায় ৩০ সেকেন্ড","প্রায় ১ মিনিট ৩০ সেকেন্ড","প্রায় ২ মিনিট"],
      optionsEn:["About 52 seconds","About 30 seconds","About 1 minute 30 seconds","About 2 minutes"],
      answer:0,
      explanationBn:"জাতীয় সঙ্গীতের পূর্ণ সংস্করণের নির্ধারিত সময় প্রায় ৫২ সেকেন্ড।",
      explanationEn:"The prescribed full version of the national anthem takes about 52 seconds."
    },
    {
      id:"gk-new-245",difficulty:"easy",
      bn:"কোন গ্যাস আগুন জ্বলতে সাহায্য করে?",
      en:"Which gas supports combustion?",
      optionsBn:["অক্সিজেন","নাইট্রোজেন","হিলিয়াম","কার্বন ডাই-অক্সাইড"],
      optionsEn:["Oxygen","Nitrogen","Helium","Carbon dioxide"],
      answer:0,
      explanationBn:"অক্সিজেন দহনে সাহায্য করে।",
      explanationEn:"Oxygen supports combustion."
    },
    {
      id:"gk-new-246",difficulty:"easy",
      bn:"বাংলা নববর্ষ সাধারণত কোন মাসে শুরু হয়?",
      en:"In which month does the Bengali New Year usually begin?",
      optionsBn:["বৈশাখ","আষাঢ়","কার্তিক","মাঘ"],
      optionsEn:["Boishakh","Ashar","Kartik","Magh"],
      answer:0,
      explanationBn:"বাংলা নববর্ষের প্রথম মাস বৈশাখ।",
      explanationEn:"Boishakh is the first month of the Bengali calendar."
    },
    {
      id:"gk-new-247",difficulty:"easy",
      bn:"কোন যন্ত্র দিয়ে বাতাসের গতিবেগ মাপা হয়?",
      en:"Which instrument measures wind speed?",
      optionsBn:["অ্যানিমোমিটার","ব্যারোমিটার","থার্মোমিটার","সিসমোগ্রাফ"],
      optionsEn:["Anemometer","Barometer","Thermometer","Seismograph"],
      answer:0,
      explanationBn:"অ্যানিমোমিটার দিয়ে বাতাসের গতিবেগ মাপা হয়।",
      explanationEn:"An anemometer measures wind speed."
    },
    {
      id:"gk-new-248",difficulty:"easy",
      bn:"বিশ্ব পরিবেশ দিবস কবে পালিত হয়?",
      en:"When is World Environment Day observed?",
      optionsBn:["৫ জুন","২২ এপ্রিল","১৬ সেপ্টেম্বর","২১ মার্চ"],
      optionsEn:["5 June","22 April","16 September","21 March"],
      answer:0,
      explanationBn:"প্রতি বছর ৫ জুন বিশ্ব পরিবেশ দিবস পালিত হয়।",
      explanationEn:"World Environment Day is observed on 5 June every year."
    },
    {
      id:"gk-new-249",difficulty:"medium",
      bn:"ভারতের প্রথম মহিলা শিক্ষামন্ত্রী কে ছিলেন?",
      en:"Who was India's first woman Union Education Minister?",
      optionsBn:["রাজকুমারী অমৃত কৌর","সরোজিনী নাইডু","বিজয়লক্ষ্মী পণ্ডিত","দুর্গাবাই দেশমুখ"],
      optionsEn:["Rajkumari Amrit Kaur","Sarojini Naidu","Vijaya Lakshmi Pandit","Durgabai Deshmukh"],
      answer:0,
      explanationBn:"রাজকুমারী অমৃত কৌর স্বাধীন ভারতের প্রথম মহিলা কেন্দ্রীয় মন্ত্রীদের একজন ছিলেন, তবে তিনি স্বাস্থ্যমন্ত্রী ছিলেন—শিক্ষামন্ত্রী নন।",
      explanationEn:"Rajkumari Amrit Kaur was a woman Union Minister, but she held the Health portfolio, not Education."
    },
    {
      id:"gk-new-250",difficulty:"medium",
      bn:"ভারতের কোন রাজ্যে রান অব কচ্ছ অবস্থিত?",
      en:"In which Indian state is the Rann of Kutch located?",
      optionsBn:["গুজরাট","রাজস্থান","মহারাষ্ট্র","মধ্যপ্রদেশ"],
      optionsEn:["Gujarat","Rajasthan","Maharashtra","Madhya Pradesh"],
      answer:0,
      explanationBn:"রান অব কচ্ছ প্রধানত গুজরাটে অবস্থিত।",
      explanationEn:"The Rann of Kutch is mainly located in Gujarat."
    },
    {
      id:"gk-new-251",difficulty:"medium",
      bn:"ভারতের প্রথম মহিলা মহাকাশচারী হিসেবে মহাকাশে যাওয়া ভারতীয় বংশোদ্ভূত নারী কে?",
      en:"Who was the first woman of Indian origin to travel to space?",
      optionsBn:["কল্পনা চাওলা","সুনীতা উইলিয়ামস","টেসি থমাস","রিতু করিধাল"],
      optionsEn:["Kalpana Chawla","Sunita Williams","Tessy Thomas","Ritu Karidhal"],
      answer:0,
      explanationBn:"কল্পনা চাওলা ১৯৯৭ সালে প্রথমবার মহাকাশে যান।",
      explanationEn:"Kalpana Chawla first travelled to space in 1997."
    },
    {
      id:"gk-new-252",difficulty:"medium",
      bn:"কোন নদীকে 'দক্ষিণ গঙ্গা' বলা হয়?",
      en:"Which river is often called the 'Dakshin Ganga'?",
      optionsBn:["গোদাবরী","কৃষ্ণা","কাবেরী","নর্মদা"],
      optionsEn:["Godavari","Krishna","Kaveri","Narmada"],
      answer:0,
      explanationBn:"গোদাবরী নদীকে 'দক্ষিণ গঙ্গা' বলা হয়।",
      explanationEn:"The Godavari is often called the Dakshin Ganga."
    },
    {
      id:"gk-new-253",difficulty:"medium",
      bn:"ভারতের কোন রাজ্যে লোকটাক হ্রদ অবস্থিত?",
      en:"In which Indian state is Loktak Lake located?",
      optionsBn:["মণিপুর","মিজোরাম","নাগাল্যান্ড","ত্রিপুরা"],
      optionsEn:["Manipur","Mizoram","Nagaland","Tripura"],
      answer:0,
      explanationBn:"লোকটাক হ্রদ মণিপুরে অবস্থিত।",
      explanationEn:"Loktak Lake is located in Manipur."
    },
    {
      id:"gk-new-254",difficulty:"medium",
      bn:"কোন বিজ্ঞানী পেনিসিলিন আবিষ্কার করেন?",
      en:"Who discovered penicillin?",
      optionsBn:["আলেকজান্ডার ফ্লেমিং","লুই পাস্তুর","রবার্ট কখ","এডওয়ার্ড জেনার"],
      optionsEn:["Alexander Fleming","Louis Pasteur","Robert Koch","Edward Jenner"],
      answer:0,
      explanationBn:"আলেকজান্ডার ফ্লেমিং ১৯২৮ সালে পেনিসিলিন আবিষ্কার করেন।",
      explanationEn:"Alexander Fleming discovered penicillin in 1928."
    },
    {
      id:"gk-new-255",difficulty:"medium",
      bn:"ভারতের জাতীয় বিজ্ঞান দিবস কবে পালিত হয়?",
      en:"When is National Science Day observed in India?",
      optionsBn:["২৮ ফেব্রুয়ারি","৫ জুন","১৫ আগস্ট","১১ মে"],
      optionsEn:["28 February","5 June","15 August","11 May"],
      answer:0,
      explanationBn:"সি. ভি. রমনের রমন প্রভাব আবিষ্কারের স্মরণে ২৮ ফেব্রুয়ারি জাতীয় বিজ্ঞান দিবস পালিত হয়।",
      explanationEn:"National Science Day is observed on 28 February to mark C. V. Raman's discovery of the Raman Effect."
    },
    {
      id:"gk-new-256",difficulty:"medium",
      bn:"ভারতের কোন শহরকে 'হ্রদের শহর' বলা হয়?",
      en:"Which Indian city is popularly known as the City of Lakes?",
      optionsBn:["উদয়পুর","জয়পুর","জোধপুর","বিকানের"],
      optionsEn:["Udaipur","Jaipur","Jodhpur","Bikaner"],
      answer:0,
      explanationBn:"রাজস্থানের উদয়পুর 'হ্রদের শহর' নামে পরিচিত।",
      explanationEn:"Udaipur in Rajasthan is popularly known as the City of Lakes."
    },
    {
      id:"gk-new-257",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে অর্থবিলের সংজ্ঞা দেওয়া হয়েছে?",
      en:"Which Article of the Indian Constitution defines a Money Bill?",
      optionsBn:["অনুচ্ছেদ ১১০","অনুচ্ছেদ ১১২","অনুচ্ছেদ ১২৩","অনুচ্ছেদ ২৮০"],
      optionsEn:["Article 110","Article 112","Article 123","Article 280"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ১১০-এ অর্থবিলের সংজ্ঞা দেওয়া হয়েছে।",
      explanationEn:"Article 110 defines a Money Bill."
    },
    {
      id:"gk-new-258",difficulty:"hard",
      bn:"'অষ্টাধ্যায়ী' গ্রন্থের রচয়িতা কে?",
      en:"Who wrote the Sanskrit grammar text 'Ashtadhyayi'?",
      optionsBn:["পাণিনি","পতঞ্জলি","কৌটিল্য","কালিদাস"],
      optionsEn:["Panini","Patanjali","Kautilya","Kalidasa"],
      answer:0,
      explanationBn:"প্রাচীন ব্যাকরণবিদ পাণিনি 'অষ্টাধ্যায়ী' রচনা করেন।",
      explanationEn:"The ancient grammarian Panini composed the Ashtadhyayi."
    },
    {
      id:"gk-new-259",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে রাজ্যপালের ক্ষমা প্রদানের ক্ষমতা রয়েছে?",
      en:"Which Article gives a state Governor the power to grant pardons?",
      optionsBn:["অনুচ্ছেদ ১৬১","অনুচ্ছেদ ৭২","অনুচ্ছেদ ১২৩","অনুচ্ছেদ ৩৫৬"],
      optionsEn:["Article 161","Article 72","Article 123","Article 356"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ১৬১ রাজ্যপালের ক্ষমা প্রদানের ক্ষমতা নির্ধারণ করে।",
      explanationEn:"Article 161 provides the Governor's power to grant pardons."
    },
    {
      id:"gk-new-260",difficulty:"hard",
      bn:"ভারতের প্রথম লোকসভা নির্বাচন কোন সময়ে অনুষ্ঠিত হয়েছিল?",
      en:"When was India's first Lok Sabha general election held?",
      optionsBn:["১৯৫১–৫২","১৯৪৭–৪৮","১৯৫৫–৫৬","১৯৬০–৬১"],
      optionsEn:["1951–52","1947–48","1955–56","1960–61"],
      answer:0,
      explanationBn:"ভারতের প্রথম সাধারণ নির্বাচন ১৯৫১–৫২ সালে অনুষ্ঠিত হয়।",
      explanationEn:"India's first general election was held in 1951–52."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;
  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
// CODER RAJU.in - GK Part 14
(function () {
  const questions = [
    {
      id:"gk-new-261",difficulty:"easy",
      bn:"ভারতের জাতীয় পাখি কোনটি?",
      en:"What is the national bird of India?",
      optionsBn:["ময়ূর","টিয়া","কোকিল","ঈগল"],
      optionsEn:["Peacock","Parrot","Cuckoo","Eagle"],
      answer:0,
      explanationBn:"ময়ূর ভারতের জাতীয় পাখি।",
      explanationEn:"The peacock is India's national bird."
    },
    {
      id:"gk-new-262",difficulty:"easy",
      bn:"সূর্য কোন দিক থেকে ওঠে?",
      en:"In which direction does the Sun rise?",
      optionsBn:["পূর্ব","পশ্চিম","উত্তর","দক্ষিণ"],
      optionsEn:["East","West","North","South"],
      answer:0,
      explanationBn:"সূর্য পূর্ব দিকে উদিত হয়।",
      explanationEn:"The Sun rises in the east."
    },
    {
      id:"gk-new-263",difficulty:"easy",
      bn:"এক সপ্তাহে কত দিন থাকে?",
      en:"How many days are there in a week?",
      optionsBn:["৭","৫","৬","৮"],
      optionsEn:["7","5","6","8"],
      answer:0,
      explanationBn:"এক সপ্তাহে সাত দিন থাকে।",
      explanationEn:"There are seven days in a week."
    },
    {
      id:"gk-new-264",difficulty:"easy",
      bn:"পৃথিবীর একমাত্র প্রাকৃতিক উপগ্রহ কোনটি?",
      en:"What is Earth's only natural satellite?",
      optionsBn:["চাঁদ","মঙ্গল","সূর্য","শুক্র"],
      optionsEn:["Moon","Mars","Sun","Venus"],
      answer:0,
      explanationBn:"চাঁদ পৃথিবীর প্রাকৃতিক উপগ্রহ।",
      explanationEn:"The Moon is Earth's natural satellite."
    },
    {
      id:"gk-new-265",difficulty:"easy",
      bn:"মানুষের শরীরের সবচেয়ে বড় অঙ্গ কোনটি?",
      en:"What is the largest organ of the human body?",
      optionsBn:["ত্বক","হৃদপিণ্ড","যকৃত","ফুসফুস"],
      optionsEn:["Skin","Heart","Liver","Lungs"],
      answer:0,
      explanationBn:"ত্বক মানুষের শরীরের সবচেয়ে বড় অঙ্গ।",
      explanationEn:"The skin is the largest organ of the human body."
    },
    {
      id:"gk-new-266",difficulty:"easy",
      bn:"ভারতের স্বাধীনতা দিবস কবে?",
      en:"When is India's Independence Day?",
      optionsBn:["১৫ আগস্ট","২৬ জানুয়ারি","২ অক্টোবর","১৪ নভেম্বর"],
      optionsEn:["15 August","26 January","2 October","14 November"],
      answer:0,
      explanationBn:"প্রতি বছর ১৫ আগস্ট স্বাধীনতা দিবস পালিত হয়।",
      explanationEn:"India celebrates Independence Day on 15 August."
    },
    {
      id:"gk-new-267",difficulty:"medium",
      bn:"কোন গ্রহকে লাল গ্রহ বলা হয়?",
      en:"Which planet is known as the Red Planet?",
      optionsBn:["মঙ্গল","বৃহস্পতি","শনি","বুধ"],
      optionsEn:["Mars","Jupiter","Saturn","Mercury"],
      answer:0,
      explanationBn:"পৃষ্ঠের লৌহ অক্সাইডের কারণে মঙ্গলকে লাল গ্রহ বলা হয়।",
      explanationEn:"Mars is called the Red Planet because of iron oxide on its surface."
    },
    {
      id:"gk-new-268",difficulty:"medium",
      bn:"ভারতের প্রথম রাষ্ট্রপতি কে ছিলেন?",
      en:"Who was the first President of India?",
      optionsBn:["ড. রাজেন্দ্র প্রসাদ","ড. সর্বপল্লী রাধাকৃষ্ণন","জওহরলাল নেহরু","জাকির হুসেন"],
      optionsEn:["Dr. Rajendra Prasad","Dr. Sarvepalli Radhakrishnan","Jawaharlal Nehru","Zakir Husain"],
      answer:0,
      explanationBn:"ড. রাজেন্দ্র প্রসাদ ছিলেন ভারতের প্রথম রাষ্ট্রপতি।",
      explanationEn:"Dr. Rajendra Prasad was India's first President."
    },
    {
      id:"gk-new-269",difficulty:"medium",
      bn:"কোন ভিটামিনের অভাবে রাতকানা রোগ হয়?",
      en:"Deficiency of which vitamin can cause night blindness?",
      optionsBn:["ভিটামিন A","ভিটামিন B12","ভিটামিন C","ভিটামিন D"],
      optionsEn:["Vitamin A","Vitamin B12","Vitamin C","Vitamin D"],
      answer:0,
      explanationBn:"ভিটামিন A-এর অভাবে রাতকানা রোগ হতে পারে।",
      explanationEn:"Vitamin A deficiency can cause night blindness."
    },
    {
      id:"gk-new-270",difficulty:"medium",
      bn:"ভারতের জাতীয় জলজ প্রাণী কোনটি?",
      en:"What is the national aquatic animal of India?",
      optionsBn:["গাঙ্গেয় ডলফিন","নীল তিমি","কুমির","সামুদ্রিক কচ্ছপ"],
      optionsEn:["Ganges river dolphin","Blue whale","Crocodile","Sea turtle"],
      answer:0,
      explanationBn:"গাঙ্গেয় ডলফিন ভারতের জাতীয় জলজ প্রাণী।",
      explanationEn:"The Ganges river dolphin is India's national aquatic animal."
    },
    {
      id:"gk-new-271",difficulty:"medium",
      bn:"ভারতের সংবিধান কবে গৃহীত হয়?",
      en:"When was the Constitution of India adopted?",
      optionsBn:["২৬ নভেম্বর ১৯৪৯","১৫ আগস্ট ১৯৪৭","২৬ জানুয়ারি ১৯৫০","২ অক্টোবর ১৯৪৯"],
      optionsEn:["26 November 1949","15 August 1947","26 January 1950","2 October 1949"],
      answer:0,
      explanationBn:"২৬ নভেম্বর ১৯৪৯ সালে সংবিধান গৃহীত হয়।",
      explanationEn:"The Constitution was adopted on 26 November 1949."
    },
    {
      id:"gk-new-272",difficulty:"medium",
      bn:"কোন নদী নর্মদা ও তাপ্তীর মতো পশ্চিম দিকে প্রবাহিত হয়?",
      en:"Which of these rivers, like the Narmada and Tapi, flows westward?",
      optionsBn:["মাহী","গোদাবরী","কৃষ্ণা","মহানদী"],
      optionsEn:["Mahi","Godavari","Krishna","Mahanadi"],
      answer:0,
      explanationBn:"মাহী নদী পশ্চিম দিকে প্রবাহিত হয়ে আরব সাগরে মেশে।",
      explanationEn:"The Mahi flows westward and drains into the Arabian Sea."
    },
    {
      id:"gk-new-273",difficulty:"medium",
      bn:"কম্পিউটারের মস্তিষ্ক বলা হয় কাকে?",
      en:"What is commonly called the brain of a computer?",
      optionsBn:["CPU","মনিটর","কীবোর্ড","মাউস"],
      optionsEn:["CPU","Monitor","Keyboard","Mouse"],
      answer:0,
      explanationBn:"CPU কম্পিউটারের নির্দেশ প্রক্রিয়াকরণ করে, তাই একে কম্পিউটারের মস্তিষ্ক বলা হয়।",
      explanationEn:"The CPU processes instructions and is commonly called the computer's brain."
    },
    {
      id:"gk-new-274",difficulty:"medium",
      bn:"ভারতের প্রথম মেট্রো রেল পরিষেবা কোন শহরে চালু হয়?",
      en:"In which city did India's first metro rail service begin?",
      optionsBn:["কলকাতা","দিল্লি","মুম্বাই","চেন্নাই"],
      optionsEn:["Kolkata","Delhi","Mumbai","Chennai"],
      answer:0,
      explanationBn:"ভারতের প্রথম মেট্রো রেল পরিষেবা কলকাতায় চালু হয়।",
      explanationEn:"India's first metro rail service began in Kolkata."
    },
    {
      id:"gk-new-275",difficulty:"hard",
      bn:"ভারতের সংবিধানের খসড়া কমিটির সভাপতি কে ছিলেন?",
      en:"Who chaired the Drafting Committee of the Indian Constitution?",
      optionsBn:["ড. বি. আর. আম্বেদকর","ড. রাজেন্দ্র প্রসাদ","জওহরলাল নেহরু","কে. এম. মুন্সি"],
      optionsEn:["Dr. B. R. Ambedkar","Dr. Rajendra Prasad","Jawaharlal Nehru","K. M. Munshi"],
      answer:0,
      explanationBn:"ড. বি. আর. আম্বেদকর সংবিধানের খসড়া কমিটির সভাপতি ছিলেন।",
      explanationEn:"Dr. B. R. Ambedkar chaired the Constitution's Drafting Committee."
    },
    {
      id:"gk-new-276",difficulty:"hard",
      bn:"'ইন্ডিকা' গ্রন্থের রচয়িতা কে?",
      en:"Who wrote the book 'Indica'?",
      optionsBn:["মেগাস্থিনিস","ফা-হিয়েন","হিউয়েন সাং","আল-বিরুনি"],
      optionsEn:["Megasthenes","Faxian","Xuanzang","Al-Biruni"],
      answer:0,
      explanationBn:"গ্রিক দূত মেগাস্থিনিস 'ইন্ডিকা' রচনা করেন।",
      explanationEn:"The Greek ambassador Megasthenes wrote Indica."
    },
    {
      id:"gk-new-277",difficulty:"hard",
      bn:"ভারতের কোন রাজ্যে কাজিরাঙা জাতীয় উদ্যান অবস্থিত?",
      en:"In which Indian state is Kaziranga National Park located?",
      optionsBn:["অসম","মেঘালয়","সিকিম","অরুণাচল প্রদেশ"],
      optionsEn:["Assam","Meghalaya","Sikkim","Arunachal Pradesh"],
      answer:0,
      explanationBn:"কাজিরাঙা জাতীয় উদ্যান অসমে অবস্থিত।",
      explanationEn:"Kaziranga National Park is located in Assam."
    },
    {
      id:"gk-new-278",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অংশে মৌলিক কর্তব্য রয়েছে?",
      en:"In which Part of the Indian Constitution are Fundamental Duties listed?",
      optionsBn:["চতুর্থ-ক অংশ","তৃতীয় অংশ","চতুর্থ অংশ","পঞ্চম অংশ"],
      optionsEn:["Part IVA","Part III","Part IV","Part V"],
      answer:0,
      explanationBn:"মৌলিক কর্তব্য সংবিধানের চতুর্থ-ক অংশে রয়েছে।",
      explanationEn:"Fundamental Duties are listed in Part IVA of the Constitution."
    },
    {
      id:"gk-new-279",difficulty:"hard",
      bn:"ভারতের প্রথম মহিলা সুপ্রিম কোর্টের বিচারপতি কে ছিলেন?",
      en:"Who was the first woman judge of the Supreme Court of India?",
      optionsBn:["বিচারপতি এম. ফাতিমা বিবি","বিচারপতি ইন্দু মালহোত্রা","বিচারপতি রুমা পাল","বিচারপতি জ্ঞান সুধা মিশ্র"],
      optionsEn:["Justice M. Fathima Beevi","Justice Indu Malhotra","Justice Ruma Pal","Justice Gyan Sudha Misra"],
      answer:0,
      explanationBn:"এম. ফাতিমা বিবি ১৯৮৯ সালে সুপ্রিম কোর্টের প্রথম মহিলা বিচারপতি হন।",
      explanationEn:"M. Fathima Beevi became the first woman judge of the Supreme Court in 1989."
    },
    {
      id:"gk-new-280",difficulty:"hard",
      bn:"ভারতের পরিকল্পনা কমিশনের পরিবর্তে কোন সংস্থা গঠিত হয়?",
      en:"Which institution replaced India's Planning Commission?",
      optionsBn:["নীতি আয়োগ","অর্থ কমিশন","নির্বাচন কমিশন","ইউপিএসসি"],
      optionsEn:["NITI Aayog","Finance Commission","Election Commission","UPSC"],
      answer:0,
      explanationBn:"২০১৫ সালে পরিকল্পনা কমিশনের পরিবর্তে নীতি আয়োগ গঠিত হয়।",
      explanationEn:"NITI Aayog was established in 2015 to replace the Planning Commission."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;
  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
// CODER RAJU.in - GK Part 15
(function () {
  const questions = [
    {
      id:"gk-new-281",difficulty:"easy",
      bn:"ভারতের জাতীয় ফল কোনটি?",
      en:"What is the national fruit of India?",
      optionsBn:["আপেল","আম","কলা","কমলালেবু"],
      optionsEn:["Apple","Mango","Banana","Orange"],
      answer:1,
      explanationBn:"আম ভারতের জাতীয় ফল হিসেবে স্বীকৃত।",
      explanationEn:"Mango is recognised as India's national fruit."
    },
    {
      id:"gk-new-282",difficulty:"easy",
      bn:"পৃথিবীর বৃহত্তম মহাসাগর কোনটি?",
      en:"Which is the largest ocean on Earth?",
      optionsBn:["আটলান্টিক মহাসাগর","ভারত মহাসাগর","প্রশান্ত মহাসাগর","আর্কটিক মহাসাগর"],
      optionsEn:["Atlantic Ocean","Indian Ocean","Pacific Ocean","Arctic Ocean"],
      answer:2,
      explanationBn:"প্রশান্ত মহাসাগর পৃথিবীর বৃহত্তম মহাসাগর।",
      explanationEn:"The Pacific Ocean is the largest ocean on Earth."
    },
    {
      id:"gk-new-283",difficulty:"easy",
      bn:"ভারতের জাতীয় ফুল কোনটি?",
      en:"What is the national flower of India?",
      optionsBn:["গোলাপ","সূর্যমুখী","জবা","পদ্ম"],
      optionsEn:["Rose","Sunflower","Hibiscus","Lotus"],
      answer:3,
      explanationBn:"পদ্ম ভারতের জাতীয় ফুল।",
      explanationEn:"The lotus is India's national flower."
    },
    {
      id:"gk-new-284",difficulty:"easy",
      bn:"মানুষের শরীরে রক্ত পাম্প করে কোন অঙ্গ?",
      en:"Which organ pumps blood through the human body?",
      optionsBn:["ফুসফুস","হৃদপিণ্ড","কিডনি","যকৃত"],
      optionsEn:["Lungs","Heart","Kidneys","Liver"],
      answer:1,
      explanationBn:"হৃদপিণ্ড সারা শরীরে রক্ত পাম্প করে।",
      explanationEn:"The heart pumps blood throughout the body."
    },
    {
      id:"gk-new-285",difficulty:"easy",
      bn:"পৃথিবীর সবচেয়ে কাছের নক্ষত্র কোনটি?",
      en:"Which is the nearest star to Earth?",
      optionsBn:["সূর্য","সিরিয়াস","ধ্রুবতারা","প্রক্সিমা সেন্টরি"],
      optionsEn:["The Sun","Sirius","Polaris","Proxima Centauri"],
      answer:0,
      explanationBn:"সূর্য পৃথিবীর সবচেয়ে কাছের নক্ষত্র।",
      explanationEn:"The Sun is the nearest star to Earth."
    },
    {
      id:"gk-new-286",difficulty:"easy",
      bn:"ভারতের প্রজাতন্ত্র দিবস কবে পালিত হয়?",
      en:"When is Republic Day celebrated in India?",
      optionsBn:["১৫ আগস্ট","২ অক্টোবর","২৬ জানুয়ারি","১৪ নভেম্বর"],
      optionsEn:["15 August","2 October","26 January","14 November"],
      answer:2,
      explanationBn:"প্রতি বছর ২৬ জানুয়ারি ভারতের প্রজাতন্ত্র দিবস পালিত হয়।",
      explanationEn:"India celebrates Republic Day on 26 January."
    },
    {
      id:"gk-new-287",difficulty:"medium",
      bn:"কোন গ্রহের বলয় সবচেয়ে স্পষ্টভাবে দেখা যায়?",
      en:"Which planet is best known for its prominent rings?",
      optionsBn:["মঙ্গল","শুক্র","বুধ","শনি"],
      optionsEn:["Mars","Venus","Mercury","Saturn"],
      answer:3,
      explanationBn:"শনির চারপাশের বলয় তাকে বিশেষভাবে পরিচিত করেছে।",
      explanationEn:"Saturn is famous for its prominent ring system."
    },
    {
      id:"gk-new-288",difficulty:"medium",
      bn:"ভারতের প্রথম প্রধানমন্ত্রী কে ছিলেন?",
      en:"Who was the first Prime Minister of India?",
      optionsBn:["সর্দার বল্লভভাই প্যাটেল","জওহরলাল নেহরু","লালবাহাদুর শাস্ত্রী","রাজেন্দ্র প্রসাদ"],
      optionsEn:["Sardar Vallabhbhai Patel","Jawaharlal Nehru","Lal Bahadur Shastri","Rajendra Prasad"],
      answer:1,
      explanationBn:"জওহরলাল নেহরু ছিলেন স্বাধীন ভারতের প্রথম প্রধানমন্ত্রী।",
      explanationEn:"Jawaharlal Nehru was independent India's first Prime Minister."
    },
    {
      id:"gk-new-289",difficulty:"medium",
      bn:"উদ্ভিদ সালোকসংশ্লেষের সময় কোন গ্যাস গ্রহণ করে?",
      en:"Which gas do plants absorb during photosynthesis?",
      optionsBn:["অক্সিজেন","নাইট্রোজেন","কার্বন ডাই-অক্সাইড","হাইড্রোজেন"],
      optionsEn:["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"],
      answer:2,
      explanationBn:"উদ্ভিদ সালোকসংশ্লেষের সময় কার্বন ডাই-অক্সাইড গ্রহণ করে।",
      explanationEn:"Plants absorb carbon dioxide during photosynthesis."
    },
    {
      id:"gk-new-290",difficulty:"medium",
      bn:"ভারতের কোন রাজ্য চা উৎপাদনের জন্য বিশেষভাবে বিখ্যাত?",
      en:"Which Indian state is especially famous for tea production?",
      optionsBn:["পাঞ্জাব","অসম","গুজরাট","হরিয়ানা"],
      optionsEn:["Punjab","Assam","Gujarat","Haryana"],
      answer:1,
      explanationBn:"অসম তার চা উৎপাদনের জন্য বিশেষভাবে বিখ্যাত।",
      explanationEn:"Assam is especially famous for its tea production."
    },
    {
      id:"gk-new-291",difficulty:"medium",
      bn:"বিশ্বের বৃহত্তম উষ্ণ মরুভূমি কোনটি?",
      en:"Which is the world's largest hot desert?",
      optionsBn:["গোবি","থর","কালাহারি","সাহারা"],
      optionsEn:["Gobi","Thar","Kalahari","Sahara"],
      answer:3,
      explanationBn:"সাহারা বিশ্বের বৃহত্তম উষ্ণ মরুভূমি।",
      explanationEn:"The Sahara is the world's largest hot desert."
    },
    {
      id:"gk-new-292",difficulty:"medium",
      bn:"ভারতের প্রথম মহিলা রাষ্ট্রপতি কে ছিলেন?",
      en:"Who was the first woman President of India?",
      optionsBn:["প্রতিভা পাটিল","ইন্দিরা গান্ধী","সরোজিনী নাইডু","সুষমা স্বরাজ"],
      optionsEn:["Pratibha Patil","Indira Gandhi","Sarojini Naidu","Sushma Swaraj"],
      answer:0,
      explanationBn:"প্রতিভা পাটিল ২০০৭ সালে ভারতের প্রথম মহিলা রাষ্ট্রপতি হন।",
      explanationEn:"Pratibha Patil became India's first woman President in 2007."
    },
    {
      id:"gk-new-293",difficulty:"medium",
      bn:"কম্পিউটারের স্থায়ী নির্দেশ সংরক্ষণের জন্য কোন মেমরি ব্যবহৃত হয়?",
      en:"Which type of memory stores permanent instructions in a computer?",
      optionsBn:["RAM","Cache","ROM","Register"],
      optionsEn:["RAM","Cache","ROM","Register"],
      answer:2,
      explanationBn:"ROM-এ স্থায়ী নির্দেশ বা ফার্মওয়্যার সংরক্ষিত থাকতে পারে।",
      explanationEn:"ROM can store permanent instructions or firmware."
    },
    {
      id:"gk-new-294",difficulty:"medium",
      bn:"পৃথিবীর বায়ুমণ্ডলে সবচেয়ে বেশি কোন গ্যাস রয়েছে?",
      en:"Which gas is most abundant in Earth's atmosphere?",
      optionsBn:["অক্সিজেন","নাইট্রোজেন","কার্বন ডাই-অক্সাইড","আর্গন"],
      optionsEn:["Oxygen","Nitrogen","Carbon dioxide","Argon"],
      answer:1,
      explanationBn:"পৃথিবীর বায়ুমণ্ডলে প্রায় ৭৮ শতাংশ নাইট্রোজেন রয়েছে।",
      explanationEn:"Nitrogen makes up about 78% of Earth's atmosphere."
    },
    {
      id:"gk-new-295",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে সমতার অধিকার উল্লেখ রয়েছে?",
      en:"Which Article of the Indian Constitution guarantees equality before the law?",
      optionsBn:["অনুচ্ছেদ ১৪","অনুচ্ছেদ ১৯","অনুচ্ছেদ ২১","অনুচ্ছেদ ৩২"],
      optionsEn:["Article 14","Article 19","Article 21","Article 32"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ১৪ আইনের দৃষ্টিতে সমতা এবং আইনের সমান সুরক্ষা নিশ্চিত করে।",
      explanationEn:"Article 14 guarantees equality before the law and equal protection of the laws."
    },
    {
      id:"gk-new-296",difficulty:"hard",
      bn:"'গীতগোবিন্দ' গ্রন্থের রচয়িতা কে?",
      en:"Who composed the 'Gita Govinda'?",
      optionsBn:["কালিদাস","জয়দেব","বাণভট্ট","ভারতচন্দ্র"],
      optionsEn:["Kalidasa","Jayadeva","Banabhatta","Bharatchandra"],
      answer:1,
      explanationBn:"কবি জয়দেব 'গীতগোবিন্দ' রচনা করেন।",
      explanationEn:"The poet Jayadeva composed the Gita Govinda."
    },
    {
      id:"gk-new-297",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে রাষ্ট্রপতির শাসন জারির বিধান রয়েছে?",
      en:"Which Article provides for President's Rule in an Indian state?",
      optionsBn:["অনুচ্ছেদ ৩৫২","অনুচ্ছেদ ৩৬০","অনুচ্ছেদ ৩৫৬","অনুচ্ছেদ ৩৬৮"],
      optionsEn:["Article 352","Article 360","Article 356","Article 368"],
      answer:2,
      explanationBn:"অনুচ্ছেদ ৩৫৬-এ রাজ্যে সাংবিধানিক যন্ত্রের ব্যর্থতার ক্ষেত্রে রাষ্ট্রপতির শাসনের বিধান রয়েছে।",
      explanationEn:"Article 356 provides for President's Rule in a state in case of failure of constitutional machinery."
    },
    {
      id:"gk-new-298",difficulty:"hard",
      bn:"ভারতের প্রথম কৃত্রিম উপগ্রহের নাম কী?",
      en:"What was the name of India's first artificial satellite?",
      optionsBn:["ভাস্কর","রোহিণী","ইনস্যাট-১এ","আর্যভট্ট"],
      optionsEn:["Bhaskara","Rohini","INSAT-1A","Aryabhata"],
      answer:3,
      explanationBn:"আর্যভট্ট ছিল ভারতের প্রথম কৃত্রিম উপগ্রহ; এটি ১৯৭৫ সালে উৎক্ষেপিত হয়।",
      explanationEn:"Aryabhata was India's first artificial satellite, launched in 1975."
    },
    {
      id:"gk-new-299",difficulty:"hard",
      bn:"ভারতের নির্বাচন কমিশনের উল্লেখ সংবিধানের কোন অনুচ্ছেদে রয়েছে?",
      en:"Which Article of the Indian Constitution provides for the Election Commission?",
      optionsBn:["অনুচ্ছেদ ৩২৪","অনুচ্ছেদ ২৮০","অনুচ্ছেদ ১৪৮","অনুচ্ছেদ ৩১৫"],
      optionsEn:["Article 324","Article 280","Article 148","Article 315"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ৩২৪ নির্বাচন কমিশনের তত্ত্বাবধান, নির্দেশনা ও নিয়ন্ত্রণের ক্ষমতা নির্ধারণ করে।",
      explanationEn:"Article 324 provides for the superintendence, direction and control of elections by the Election Commission."
    },
    {
      id:"gk-new-300",difficulty:"hard",
      bn:"ভারতের প্রথম মহিলা আইপিএস অফিসার কে ছিলেন?",
      en:"Who was India's first woman IPS officer?",
      optionsBn:["কিরণ বেদী","অঞ্জু গুপ্তা","মীরা বোরওয়ানকর","সঞ্জুক্তা পরাশর"],
      optionsEn:["Kiran Bedi","Anju Gupta","Meeran Borwankar","Sanjukta Parashar"],
      answer:0,
      explanationBn:"কিরণ বেদী ১৯৭২ সালে ভারতের প্রথম মহিলা আইপিএস অফিসার হন।",
      explanationEn:"Kiran Bedi became India's first woman IPS officer in 1972."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;
  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
// CODER RAJU.in - GK Part 16
(function () {
  const questions = [
    {
      id:"gk-new-301",difficulty:"easy",
      bn:"ভারতের জাতীয় বৃক্ষ কোনটি?",
      en:"What is the national tree of India?",
      optionsBn:["বটগাছ","নিমগাছ","আমগাছ","শালগাছ"],
      optionsEn:["Banyan tree","Neem tree","Mango tree","Sal tree"],
      answer:0,
      explanationBn:"বটগাছ ভারতের জাতীয় বৃক্ষ।",
      explanationEn:"The banyan tree is India's national tree."
    },
    {
      id:"gk-new-302",difficulty:"easy",
      bn:"এক বছরে সাধারণত কত মাস থাকে?",
      en:"How many months are there in a year?",
      optionsBn:["১০","১১","১২","১৩"],
      optionsEn:["10","11","12","13"],
      answer:2,
      explanationBn:"এক বছরে বারো মাস থাকে।",
      explanationEn:"There are twelve months in a year."
    },
    {
      id:"gk-new-303",difficulty:"easy",
      bn:"জলের রাসায়নিক সংকেত কী?",
      en:"What is the chemical formula of water?",
      optionsBn:["CO₂","H₂O","O₂","NaCl"],
      optionsEn:["CO₂","H₂O","O₂","NaCl"],
      answer:1,
      explanationBn:"জলের রাসায়নিক সংকেত H₂O।",
      explanationEn:"The chemical formula of water is H₂O."
    },
    {
      id:"gk-new-304",difficulty:"easy",
      bn:"ভারতের রাজধানী কোনটি?",
      en:"What is the capital of India?",
      optionsBn:["মুম্বাই","কলকাতা","চেন্নাই","নয়াদিল্লি"],
      optionsEn:["Mumbai","Kolkata","Chennai","New Delhi"],
      answer:3,
      explanationBn:"নয়াদিল্লি ভারতের রাজধানী।",
      explanationEn:"New Delhi is the capital of India."
    },
    {
      id:"gk-new-305",difficulty:"easy",
      bn:"কোন প্রাণীকে মরুভূমির জাহাজ বলা হয়?",
      en:"Which animal is called the ship of the desert?",
      optionsBn:["ঘোড়া","উট","হাতি","গাধা"],
      optionsEn:["Horse","Camel","Elephant","Donkey"],
      answer:1,
      explanationBn:"উট মরুভূমিতে চলাচলের উপযোগী হওয়ায় তাকে মরুভূমির জাহাজ বলা হয়।",
      explanationEn:"The camel is called the ship of the desert because it is adapted to desert travel."
    },
    {
      id:"gk-new-306",difficulty:"easy",
      bn:"ভারতের জাতীয় সংগীত 'জন গণ মন'-এর রচয়িতা কে?",
      en:"Who wrote India's national anthem, 'Jana Gana Mana'?",
      optionsBn:["কাজী নজরুল ইসলাম","বঙ্কিমচন্দ্র চট্টোপাধ্যায়","রবীন্দ্রনাথ ঠাকুর","দ্বিজেন্দ্রলাল রায়"],
      optionsEn:["Kazi Nazrul Islam","Bankim Chandra Chatterjee","Rabindranath Tagore","Dwijendralal Ray"],
      answer:2,
      explanationBn:"রবীন্দ্রনাথ ঠাকুর 'জন গণ মন' রচনা করেন।",
      explanationEn:"Rabindranath Tagore wrote 'Jana Gana Mana'."
    },
    {
      id:"gk-new-307",difficulty:"medium",
      bn:"সৌরজগতের বৃহত্তম গ্রহ কোনটি?",
      en:"Which is the largest planet in the Solar System?",
      optionsBn:["শনি","বৃহস্পতি","পৃথিবী","নেপচুন"],
      optionsEn:["Saturn","Jupiter","Earth","Neptune"],
      answer:1,
      explanationBn:"বৃহস্পতি সৌরজগতের বৃহত্তম গ্রহ।",
      explanationEn:"Jupiter is the largest planet in the Solar System."
    },
    {
      id:"gk-new-308",difficulty:"medium",
      bn:"ভারতের প্রথম উপরাষ্ট্রপতি কে ছিলেন?",
      en:"Who was the first Vice President of India?",
      optionsBn:["ড. জাকির হুসেন","ভি. ভি. গিরি","ড. রাজেন্দ্র প্রসাদ","ড. সর্বপল্লী রাধাকৃষ্ণন"],
      optionsEn:["Dr. Zakir Husain","V. V. Giri","Dr. Rajendra Prasad","Dr. Sarvepalli Radhakrishnan"],
      answer:3,
      explanationBn:"ড. সর্বপল্লী রাধাকৃষ্ণন ছিলেন ভারতের প্রথম উপরাষ্ট্রপতি।",
      explanationEn:"Dr. Sarvepalli Radhakrishnan was India's first Vice President."
    },
    {
      id:"gk-new-309",difficulty:"medium",
      bn:"মানবদেহে রক্ত পরিশোধনের প্রধান কাজ কোন অঙ্গ করে?",
      en:"Which organs primarily filter waste from the blood?",
      optionsBn:["ফুসফুস","কিডনি","পাকস্থলী","হৃদপিণ্ড"],
      optionsEn:["Lungs","Kidneys","Stomach","Heart"],
      answer:1,
      explanationBn:"কিডনি রক্ত থেকে বর্জ্য পদার্থ ছেঁকে প্রস্রাব তৈরি করে।",
      explanationEn:"The kidneys filter waste from the blood and produce urine."
    },
    {
      id:"gk-new-310",difficulty:"medium",
      bn:"ভারতের কোন রাজ্যে সুন্দরবন অবস্থিত?",
      en:"In which Indian state is the Sundarbans located?",
      optionsBn:["ওড়িশা","অসম","পশ্চিমবঙ্গ","বিহার"],
      optionsEn:["Odisha","Assam","West Bengal","Bihar"],
      answer:2,
      explanationBn:"ভারতের সুন্দরবনের প্রধান অংশ পশ্চিমবঙ্গে অবস্থিত।",
      explanationEn:"The Indian part of the Sundarbans is mainly located in West Bengal."
    },
    {
      id:"gk-new-311",difficulty:"medium",
      bn:"পৃথিবীর সবচেয়ে কঠিন প্রাকৃতিক পদার্থ কোনটি?",
      en:"What is the hardest naturally occurring substance?",
      optionsBn:["লোহা","কোয়ার্টজ","গ্রাফাইট","হীরা"],
      optionsEn:["Iron","Quartz","Graphite","Diamond"],
      answer:3,
      explanationBn:"প্রাকৃতিক পদার্থের মধ্যে হীরা অত্যন্ত কঠিন।",
      explanationEn:"Diamond is the hardest naturally occurring mineral."
    },
    {
      id:"gk-new-312",difficulty:"medium",
      bn:"ভারতের কোন শহরকে গোলাপি শহর বলা হয়?",
      en:"Which Indian city is known as the Pink City?",
      optionsBn:["জয়পুর","উদয়পুর","আগ্রা","লখনউ"],
      optionsEn:["Jaipur","Udaipur","Agra","Lucknow"],
      answer:0,
      explanationBn:"রাজস্থানের জয়পুর গোলাপি শহর নামে পরিচিত।",
      explanationEn:"Jaipur in Rajasthan is known as the Pink City."
    },
    {
      id:"gk-new-313",difficulty:"medium",
      bn:"বিশ্বের বৃহত্তম স্তন্যপায়ী প্রাণী কোনটি?",
      en:"What is the largest mammal in the world?",
      optionsBn:["আফ্রিকান হাতি","জিরাফ","নীল তিমি","জলহস্তী"],
      optionsEn:["African elephant","Giraffe","Blue whale","Hippopotamus"],
      answer:2,
      explanationBn:"নীল তিমি পৃথিবীর বৃহত্তম স্তন্যপায়ী প্রাণী।",
      explanationEn:"The blue whale is the largest mammal in the world."
    },
    {
      id:"gk-new-314",difficulty:"medium",
      bn:"কম্পিউটারে তথ্যের ক্ষুদ্রতম একক কী?",
      en:"What is the smallest unit of information in computing?",
      optionsBn:["বাইট","বিট","কিলোবাইট","মেগাবাইট"],
      optionsEn:["Byte","Bit","Kilobyte","Megabyte"],
      answer:1,
      explanationBn:"বিট হলো ডিজিটাল তথ্যের ক্ষুদ্রতম মৌলিক একক।",
      explanationEn:"A bit is the smallest basic unit of digital information."
    },
    {
      id:"gk-new-315",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে জীবন ও ব্যক্তিস্বাধীনতার অধিকার রয়েছে?",
      en:"Which Article of the Indian Constitution protects life and personal liberty?",
      optionsBn:["অনুচ্ছেদ ১৪","অনুচ্ছেদ ১৯","অনুচ্ছেদ ২১","অনুচ্ছেদ ২৫"],
      optionsEn:["Article 14","Article 19","Article 21","Article 25"],
      answer:2,
      explanationBn:"অনুচ্ছেদ ২১ জীবন ও ব্যক্তিস্বাধীনতার সুরক্ষা দেয়।",
      explanationEn:"Article 21 protects life and personal liberty."
    },
    {
      id:"gk-new-316",difficulty:"hard",
      bn:"'অর্থশাস্ত্র' গ্রন্থের রচয়িতা হিসেবে কাকে গণ্য করা হয়?",
      en:"Who is traditionally credited with writing the Arthashastra?",
      optionsBn:["কৌটিল্য","কালিদাস","পাণিনি","বাণভট্ট"],
      optionsEn:["Kautilya","Kalidasa","Panini","Banabhatta"],
      answer:0,
      explanationBn:"কৌটিল্য বা চাণক্যকে 'অর্থশাস্ত্র'-এর রচয়িতা হিসেবে গণ্য করা হয়।",
      explanationEn:"Kautilya, also known as Chanakya, is traditionally credited with the Arthashastra."
    },
    {
      id:"gk-new-317",difficulty:"hard",
      bn:"ভারতের প্রথম পারমাণবিক পরীক্ষার স্থান কোথায়?",
      en:"Where was India's first nuclear test conducted?",
      optionsBn:["শ্রীহরিকোটা","পোখরান","তারাপুর","কালপাক্কম"],
      optionsEn:["Sriharikota","Pokhran","Tarapur","Kalpakkam"],
      answer:1,
      explanationBn:"১৯৭৪ সালে রাজস্থানের পোখরানে ভারতের প্রথম পারমাণবিক পরীক্ষা হয়।",
      explanationEn:"India's first nuclear test was conducted at Pokhran, Rajasthan, in 1974."
    },
    {
      id:"gk-new-318",difficulty:"hard",
      bn:"ভারতের সুপ্রিম কোর্টের প্রধান বিচারপতিকে কে নিয়োগ করেন?",
      en:"Who appoints the Chief Justice of India?",
      optionsBn:["প্রধানমন্ত্রী","লোকসভার স্পিকার","রাষ্ট্রপতি","রাজ্যপাল"],
      optionsEn:["Prime Minister","Speaker of the Lok Sabha","President","Governor"],
      answer:2,
      explanationBn:"ভারতের রাষ্ট্রপতি প্রধান বিচারপতিকে নিয়োগ করেন।",
      explanationEn:"The President of India appoints the Chief Justice of India."
    },
    {
      id:"gk-new-319",difficulty:"hard",
      bn:"ভারতের প্রথম মহিলা মুখ্যমন্ত্রী কে ছিলেন?",
      en:"Who was India's first woman Chief Minister?",
      optionsBn:["ইন্দিরা গান্ধী","সুচেতা কৃপালনী","মমতা বন্দ্যোপাধ্যায়","জয়ললিতা"],
      optionsEn:["Indira Gandhi","Sucheta Kripalani","Mamata Banerjee","J. Jayalalithaa"],
      answer:1,
      explanationBn:"সুচেতা কৃপালনী ১৯৬৩ সালে উত্তরপ্রদেশের মুখ্যমন্ত্রী হন।",
      explanationEn:"Sucheta Kripalani became Chief Minister of Uttar Pradesh in 1963."
    },
    {
      id:"gk-new-320",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন তফসিলে স্বীকৃত ভাষাগুলির তালিকা রয়েছে?",
      en:"Which Schedule of the Indian Constitution lists the recognised languages?",
      optionsBn:["পঞ্চম তফসিল","সপ্তম তফসিল","দশম তফসিল","অষ্টম তফসিল"],
      optionsEn:["Fifth Schedule","Seventh Schedule","Tenth Schedule","Eighth Schedule"],
      answer:3,
      explanationBn:"অষ্টম তফসিলে সংবিধান-স্বীকৃত ২২টি ভাষার তালিকা রয়েছে।",
      explanationEn:"The Eighth Schedule lists the 22 constitutionally recognised languages."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;
  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
// CODER RAJU.in - GK Part 17
(function () {
  const questions = [
    {
      id:"gk-new-321",difficulty:"easy",
      bn:"ভারতের জাতীয় নদী কোনটি?",
      en:"Which is the national river of India?",
      optionsBn:["যমুনা","গঙ্গা","ব্রহ্মপুত্র","গোদাবরী"],
      optionsEn:["Yamuna","Ganga","Brahmaputra","Godavari"],
      answer:1,
      explanationBn:"গঙ্গা নদীকে ভারতের জাতীয় নদী ঘোষণা করা হয়েছে।",
      explanationEn:"The Ganga has been declared India's national river."
    },
    {
      id:"gk-new-322",difficulty:"easy",
      bn:"একটি অধিবর্ষে কত দিন থাকে?",
      en:"How many days are there in a leap year?",
      optionsBn:["৩৬৪","৩৬৫","৩৬৬","৩৬৭"],
      optionsEn:["364","365","366","367"],
      answer:2,
      explanationBn:"অধিবর্ষে ৩৬৬ দিন থাকে।",
      explanationEn:"A leap year has 366 days."
    },
    {
      id:"gk-new-323",difficulty:"easy",
      bn:"কোন প্রাণীকে জঙ্গলের রাজা বলা হয়?",
      en:"Which animal is popularly called the king of the jungle?",
      optionsBn:["বাঘ","হাতি","হরিণ","সিংহ"],
      optionsEn:["Tiger","Elephant","Deer","Lion"],
      answer:3,
      explanationBn:"সিংহকে জনপ্রিয়ভাবে জঙ্গলের রাজা বলা হয়।",
      explanationEn:"The lion is popularly called the king of the jungle."
    },
    {
      id:"gk-new-324",difficulty:"easy",
      bn:"ভারতের জাতীয় ক্যালেন্ডার কোন যুগের উপর ভিত্তি করে তৈরি?",
      en:"India's national calendar is based on which era?",
      optionsBn:["বিক্রম সংবৎ","শকাব্দ","হিজরি","গ্রেগরিয়ান"],
      optionsEn:["Vikram Samvat","Saka Era","Hijri","Gregorian"],
      answer:1,
      explanationBn:"ভারতের জাতীয় ক্যালেন্ডার শকাব্দের উপর ভিত্তি করে তৈরি।",
      explanationEn:"India's national calendar is based on the Saka Era."
    },
    {
      id:"gk-new-325",difficulty:"easy",
      bn:"মানুষের স্বাভাবিক শরীরের তাপমাত্রা প্রায় কত?",
      en:"What is the approximate normal human body temperature?",
      optionsBn:["৩০°C","৩৫°C","৩৭°C","৪২°C"],
      optionsEn:["30°C","35°C","37°C","42°C"],
      answer:2,
      explanationBn:"সাধারণভাবে মানুষের শরীরের স্বাভাবিক তাপমাত্রা প্রায় ৩৭°C ধরা হয়।",
      explanationEn:"A commonly used average normal body temperature is about 37°C."
    },
    {
      id:"gk-new-326",difficulty:"easy",
      bn:"পৃথিবীর সবচেয়ে বড় স্থলজ প্রাণী কোনটি?",
      en:"What is the largest land animal on Earth?",
      optionsBn:["জিরাফ","আফ্রিকান হাতি","গণ্ডার","জলহস্তী"],
      optionsEn:["Giraffe","African elephant","Rhinoceros","Hippopotamus"],
      answer:1,
      explanationBn:"আফ্রিকান হাতি পৃথিবীর বৃহত্তম স্থলজ প্রাণী।",
      explanationEn:"The African elephant is the largest land animal."
    },
    {
      id:"gk-new-327",difficulty:"medium",
      bn:"ভারতের কোন রাজ্যকে 'ঈশ্বরের নিজের দেশ' বলা হয়?",
      en:"Which Indian state is known as 'God's Own Country'?",
      optionsBn:["গোয়া","তামিলনাড়ু","কেরালা","কর্ণাটক"],
      optionsEn:["Goa","Tamil Nadu","Kerala","Karnataka"],
      answer:2,
      explanationBn:"কেরালা 'God's Own Country' নামে পরিচিত।",
      explanationEn:"Kerala is popularly known as 'God's Own Country'."
    },
    {
      id:"gk-new-328",difficulty:"medium",
      bn:"ভারতের প্রথম মহিলা আইএএস অফিসার কে ছিলেন?",
      en:"Who was India's first woman IAS officer?",
      optionsBn:["আন্না রাজাম মালহোত্রা","কিরণ বেদী","দুর্গা শক্তি নাগপাল","অরুণা সুন্দররাজন"],
      optionsEn:["Anna Rajam Malhotra","Kiran Bedi","Durga Shakti Nagpal","Aruna Sundararajan"],
      answer:0,
      explanationBn:"আন্না রাজাম মালহোত্রা ছিলেন ভারতের প্রথম মহিলা আইএএস অফিসার।",
      explanationEn:"Anna Rajam Malhotra was India's first woman IAS officer."
    },
    {
      id:"gk-new-329",difficulty:"medium",
      bn:"কোন ধাতু সাধারণ তাপমাত্রায় তরল অবস্থায় থাকে?",
      en:"Which metal is liquid at ordinary room temperature?",
      optionsBn:["লোহা","পারদ","তামা","অ্যালুমিনিয়াম"],
      optionsEn:["Iron","Mercury","Copper","Aluminium"],
      answer:1,
      explanationBn:"পারদ সাধারণ ঘরের তাপমাত্রায় তরল থাকে।",
      explanationEn:"Mercury is liquid at ordinary room temperature."
    },
    {
      id:"gk-new-330",difficulty:"medium",
      bn:"ভারতের কোন রাজ্যে চিলিকা হ্রদ অবস্থিত?",
      en:"In which Indian state is Chilika Lake located?",
      optionsBn:["পশ্চিমবঙ্গ","অন্ধ্রপ্রদেশ","ওড়িশা","কেরালা"],
      optionsEn:["West Bengal","Andhra Pradesh","Odisha","Kerala"],
      answer:2,
      explanationBn:"চিলিকা হ্রদ ওড়িশায় অবস্থিত।",
      explanationEn:"Chilika Lake is located in Odisha."
    },
    {
      id:"gk-new-331",difficulty:"medium",
      bn:"কোন ভিটামিনকে অ্যাসকরবিক অ্যাসিড বলা হয়?",
      en:"Which vitamin is also known as ascorbic acid?",
      optionsBn:["ভিটামিন A","ভিটামিন B","ভিটামিন D","ভিটামিন C"],
      optionsEn:["Vitamin A","Vitamin B","Vitamin D","Vitamin C"],
      answer:3,
      explanationBn:"ভিটামিন C-এর রাসায়নিক নাম অ্যাসকরবিক অ্যাসিড।",
      explanationEn:"The chemical name of Vitamin C is ascorbic acid."
    },
    {
      id:"gk-new-332",difficulty:"medium",
      bn:"ভারতের কোন শহরে গেটওয়ে অফ ইন্ডিয়া অবস্থিত?",
      en:"In which city is the Gateway of India located?",
      optionsBn:["মুম্বাই","দিল্লি","কলকাতা","হায়দরাবাদ"],
      optionsEn:["Mumbai","Delhi","Kolkata","Hyderabad"],
      answer:0,
      explanationBn:"গেটওয়ে অফ ইন্ডিয়া মহারাষ্ট্রের মুম্বাইয়ে অবস্থিত।",
      explanationEn:"The Gateway of India is located in Mumbai, Maharashtra."
    },
    {
      id:"gk-new-333",difficulty:"medium",
      bn:"কোন বিজ্ঞানী আপেক্ষিকতা তত্ত্ব প্রদান করেন?",
      en:"Which scientist developed the theory of relativity?",
      optionsBn:["আইজ্যাক নিউটন","আলবার্ট আইনস্টাইন","গ্যালিলিও গ্যালিলি","নিকোলা টেসলা"],
      optionsEn:["Isaac Newton","Albert Einstein","Galileo Galilei","Nikola Tesla"],
      answer:1,
      explanationBn:"আলবার্ট আইনস্টাইন আপেক্ষিকতা তত্ত্বের জন্য বিখ্যাত।",
      explanationEn:"Albert Einstein is famous for developing the theory of relativity."
    },
    {
      id:"gk-new-334",difficulty:"medium",
      bn:"ভারতের কোন রাজ্যে সাঁচি স্তূপ অবস্থিত?",
      en:"In which Indian state is the Sanchi Stupa located?",
      optionsBn:["উত্তরপ্রদেশ","বিহার","মধ্যপ্রদেশ","রাজস্থান"],
      optionsEn:["Uttar Pradesh","Bihar","Madhya Pradesh","Rajasthan"],
      answer:2,
      explanationBn:"সাঁচি স্তূপ মধ্যপ্রদেশে অবস্থিত।",
      explanationEn:"The Sanchi Stupa is located in Madhya Pradesh."
    },
    {
      id:"gk-new-335",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে সুপ্রিম কোর্টের প্রতিষ্ঠার বিধান রয়েছে?",
      en:"Which Article provides for the establishment of the Supreme Court of India?",
      optionsBn:["অনুচ্ছেদ ১২৪","অনুচ্ছেদ ২১৪","অনুচ্ছেদ ৩২৪","অনুচ্ছেদ ৩৬৮"],
      optionsEn:["Article 124","Article 214","Article 324","Article 368"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ১২৪ সুপ্রিম কোর্টের প্রতিষ্ঠা ও গঠন সম্পর্কে বিধান দেয়।",
      explanationEn:"Article 124 provides for the establishment and constitution of the Supreme Court."
    },
    {
      id:"gk-new-336",difficulty:"hard",
      bn:"'রাজতরঙ্গিণী' গ্রন্থের রচয়িতা কে?",
      en:"Who wrote the historical text 'Rajatarangini'?",
      optionsBn:["বিলহন","কলহন","বাণভট্ট","ক্ষেমেন্দ্র"],
      optionsEn:["Bilhana","Kalhana","Banabhatta","Kshemendra"],
      answer:1,
      explanationBn:"কাশ্মীরের ইতিহাস নিয়ে কলহন 'রাজতরঙ্গিণী' রচনা করেন।",
      explanationEn:"Kalhana wrote Rajatarangini, a historical account of Kashmir."
    },
    {
      id:"gk-new-337",difficulty:"hard",
      bn:"ভারতের কোন রাজ্যে জিম করবেট জাতীয় উদ্যান অবস্থিত?",
      en:"In which Indian state is Jim Corbett National Park located?",
      optionsBn:["হিমাচল প্রদেশ","উত্তরপ্রদেশ","উত্তরাখণ্ড","সিকিম"],
      optionsEn:["Himachal Pradesh","Uttar Pradesh","Uttarakhand","Sikkim"],
      answer:2,
      explanationBn:"জিম করবেট জাতীয় উদ্যান উত্তরাখণ্ডে অবস্থিত।",
      explanationEn:"Jim Corbett National Park is located in Uttarakhand."
    },
    {
      id:"gk-new-338",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন সংশোধনীর মাধ্যমে ভোটদানের বয়স ২১ থেকে ১৮ করা হয়?",
      en:"Which Constitutional Amendment reduced India's voting age from 21 to 18?",
      optionsBn:["৪২তম","৪৪তম","৫২তম","৬১তম"],
      optionsEn:["42nd","44th","52nd","61st"],
      answer:3,
      explanationBn:"৬১তম সংবিধান সংশোধনী আইনের মাধ্যমে ভোটদানের বয়স ১৮ করা হয়।",
      explanationEn:"The 61st Constitutional Amendment reduced the voting age to 18."
    },
    {
      id:"gk-new-339",difficulty:"hard",
      bn:"ভারতের প্রথম মহিলা লোকসভার স্পিকার কে ছিলেন?",
      en:"Who was the first woman Speaker of the Lok Sabha?",
      optionsBn:["সুমিত্রা মহাজন","মীরা কুমার","প্রতিভা পাটিল","সরোজিনী নাইডু"],
      optionsEn:["Sumitra Mahajan","Meira Kumar","Pratibha Patil","Sarojini Naidu"],
      answer:1,
      explanationBn:"মীরা কুমার ২০০৯ সালে লোকসভার প্রথম মহিলা স্পিকার হন।",
      explanationEn:"Meira Kumar became the first woman Speaker of the Lok Sabha in 2009."
    },
    {
      id:"gk-new-340",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে অর্থ কমিশন গঠনের কথা বলা হয়েছে?",
      en:"Which Article provides for the Finance Commission of India?",
      optionsBn:["অনুচ্ছেদ ২৮০","অনুচ্ছেদ ৩২৪","অনুচ্ছেদ ১১০","অনুচ্ছেদ ১৪৮"],
      optionsEn:["Article 280","Article 324","Article 110","Article 148"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ২৮০-এ অর্থ কমিশন গঠনের বিধান রয়েছে।",
      explanationEn:"Article 280 provides for the Finance Commission."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;
  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
// CODER RAJU.in - GK Part 18
(function () {
  const questions = [
    {
      id:"gk-new-341",difficulty:"easy",
      bn:"ভারতের জাতীয় খেলা হিসেবে সরকারিভাবে কোন খেলাকে ঘোষণা করা হয়েছে?",
      en:"Which sport has officially been declared India's national game?",
      optionsBn:["হকি","ক্রিকেট","কাবাডি","কোনোটিই নয়"],
      optionsEn:["Hockey","Cricket","Kabaddi","None"],
      answer:3,
      explanationBn:"ভারত সরকার কোনো খেলাকেই আনুষ্ঠানিকভাবে জাতীয় খেলা ঘোষণা করেনি।",
      explanationEn:"The Government of India has not officially declared any sport as the national game."
    },
    {
      id:"gk-new-342",difficulty:"easy",
      bn:"ভারতের জাতীয় প্রতীক কোথা থেকে নেওয়া হয়েছে?",
      en:"India's national emblem is adapted from which monument?",
      optionsBn:["কুতুব মিনার","সারনাথের অশোক স্তম্ভের সিংহশীর্ষ","তাজমহল","লালকেল্লা"],
      optionsEn:["Qutub Minar","Lion Capital of Ashoka at Sarnath","Taj Mahal","Red Fort"],
      answer:1,
      explanationBn:"সারনাথের অশোক স্তম্ভের সিংহশীর্ষ ভারতের জাতীয় প্রতীকের ভিত্তি।",
      explanationEn:"India's national emblem is based on the Lion Capital of Ashoka at Sarnath."
    },
    {
      id:"gk-new-343",difficulty:"easy",
      bn:"কোন পাখি সাধারণত রাতে শিকার করে?",
      en:"Which bird commonly hunts at night?",
      optionsBn:["ময়ূর","কাক","পেঁচা","কবুতর"],
      optionsEn:["Peacock","Crow","Owl","Pigeon"],
      answer:2,
      explanationBn:"পেঁচা নিশাচর পাখি এবং সাধারণত রাতে শিকার করে।",
      explanationEn:"Owls are nocturnal birds and commonly hunt at night."
    },
    {
      id:"gk-new-344",difficulty:"easy",
      bn:"ভারতের জাতীয় গান 'বন্দে মাতরম্'-এর রচয়িতা কে?",
      en:"Who wrote India's national song, 'Vande Mataram'?",
      optionsBn:["রবীন্দ্রনাথ ঠাকুর","বঙ্কিমচন্দ্র চট্টোপাধ্যায়","কাজী নজরুল ইসলাম","শরৎচন্দ্র চট্টোপাধ্যায়"],
      optionsEn:["Rabindranath Tagore","Bankim Chandra Chatterjee","Kazi Nazrul Islam","Sarat Chandra Chattopadhyay"],
      answer:1,
      explanationBn:"বঙ্কিমচন্দ্র চট্টোপাধ্যায় 'বন্দে মাতরম্' রচনা করেন।",
      explanationEn:"Bankim Chandra Chatterjee wrote 'Vande Mataram'."
    },
    {
      id:"gk-new-345",difficulty:"easy",
      bn:"একটি ত্রিভুজের কয়টি বাহু থাকে?",
      en:"How many sides does a triangle have?",
      optionsBn:["২","৩","৪","৫"],
      optionsEn:["2","3","4","5"],
      answer:1,
      explanationBn:"ত্রিভুজের তিনটি বাহু থাকে।",
      explanationEn:"A triangle has three sides."
    },
    {
      id:"gk-new-346",difficulty:"easy",
      bn:"পৃথিবীর সবচেয়ে বড় মহাদেশ কোনটি?",
      en:"Which is the largest continent on Earth?",
      optionsBn:["আফ্রিকা","ইউরোপ","এশিয়া","উত্তর আমেরিকা"],
      optionsEn:["Africa","Europe","Asia","North America"],
      answer:2,
      explanationBn:"আয়তনের দিক থেকে এশিয়া পৃথিবীর বৃহত্তম মহাদেশ।",
      explanationEn:"Asia is the largest continent by area."
    },
    {
      id:"gk-new-347",difficulty:"medium",
      bn:"ভারতের কোন শহরকে ভারতের সিলিকন ভ্যালি বলা হয়?",
      en:"Which Indian city is known as the Silicon Valley of India?",
      optionsBn:["হায়দরাবাদ","পুনে","চেন্নাই","বেঙ্গালুরু"],
      optionsEn:["Hyderabad","Pune","Chennai","Bengaluru"],
      answer:3,
      explanationBn:"বেঙ্গালুরু ভারতের তথ্যপ্রযুক্তি শিল্পের প্রধান কেন্দ্রগুলির একটি।",
      explanationEn:"Bengaluru is a major centre of India's technology industry."
    },
    {
      id:"gk-new-348",difficulty:"medium",
      bn:"মানবদেহের সবচেয়ে বড় অভ্যন্তরীণ অঙ্গ কোনটি?",
      en:"What is the largest internal organ in the human body?",
      optionsBn:["হৃদপিণ্ড","যকৃত","ফুসফুস","কিডনি"],
      optionsEn:["Heart","Liver","Lungs","Kidney"],
      answer:1,
      explanationBn:"যকৃত মানবদেহের সবচেয়ে বড় অভ্যন্তরীণ অঙ্গ।",
      explanationEn:"The liver is the largest internal organ in the human body."
    },
    {
      id:"gk-new-349",difficulty:"medium",
      bn:"ভারতের কোন রাজ্যে হর্নবিল উৎসব পালিত হয়?",
      en:"In which Indian state is the Hornbill Festival celebrated?",
      optionsBn:["অসম","মণিপুর","নাগাল্যান্ড","মেঘালয়"],
      optionsEn:["Assam","Manipur","Nagaland","Meghalaya"],
      answer:2,
      explanationBn:"নাগাল্যান্ডে প্রতি বছর হর্নবিল উৎসব পালিত হয়।",
      explanationEn:"The Hornbill Festival is celebrated annually in Nagaland."
    },
    {
      id:"gk-new-350",difficulty:"medium",
      bn:"কোন যন্ত্র দিয়ে ভূমিকম্পের কম্পন রেকর্ড করা হয়?",
      en:"Which instrument records earthquake vibrations?",
      optionsBn:["ব্যারোমিটার","অ্যানিমোমিটার","হাইগ্রোমিটার","সিসমোগ্রাফ"],
      optionsEn:["Barometer","Anemometer","Hygrometer","Seismograph"],
      answer:3,
      explanationBn:"সিসমোগ্রাফ ভূমিকম্পের কম্পন রেকর্ড করে।",
      explanationEn:"A seismograph records earthquake vibrations."
    },
    {
      id:"gk-new-351",difficulty:"medium",
      bn:"ভারতের কোন নদীর উপর হিরাকুদ বাঁধ নির্মিত হয়েছে?",
      en:"On which river is the Hirakud Dam built?",
      optionsBn:["মহানদী","গঙ্গা","কৃষ্ণা","কাবেরী"],
      optionsEn:["Mahanadi","Ganga","Krishna","Kaveri"],
      answer:0,
      explanationBn:"ওড়িশার মহানদীর উপর হিরাকুদ বাঁধ নির্মিত হয়েছে।",
      explanationEn:"The Hirakud Dam is built across the Mahanadi in Odisha."
    },
    {
      id:"gk-new-352",difficulty:"medium",
      bn:"কোন গ্রহকে সকালের তারা বা সন্ধ্যাতারা বলা হয়?",
      en:"Which planet is often called the Morning Star or Evening Star?",
      optionsBn:["মঙ্গল","শুক্র","বুধ","শনি"],
      optionsEn:["Mars","Venus","Mercury","Saturn"],
      answer:1,
      explanationBn:"শুক্র গ্রহকে উজ্জ্বলভাবে দেখা যাওয়ার কারণে সকালের তারা বা সন্ধ্যাতারা বলা হয়।",
      explanationEn:"Venus is often called the Morning Star or Evening Star because of its brightness."
    },
    {
      id:"gk-new-353",difficulty:"medium",
      bn:"ভারতের প্রথম মহিলা রাজ্যপাল কে ছিলেন?",
      en:"Who was the first woman Governor of an Indian state?",
      optionsBn:["বিজয়লক্ষ্মী পণ্ডিত","প্রতিভা পাটিল","সরোজিনী নাইডু","সুচেতা কৃপালনী"],
      optionsEn:["Vijaya Lakshmi Pandit","Pratibha Patil","Sarojini Naidu","Sucheta Kripalani"],
      answer:2,
      explanationBn:"সরোজিনী নাইডু উত্তরপ্রদেশের রাজ্যপাল হিসেবে ভারতের প্রথম মহিলা রাজ্যপাল হন।",
      explanationEn:"Sarojini Naidu became India's first woman Governor, serving in Uttar Pradesh."
    },
    {
      id:"gk-new-354",difficulty:"medium",
      bn:"কোন মৌলিক কণার বৈদ্যুতিক আধান ঋণাত্মক?",
      en:"Which fundamental particle carries a negative electric charge?",
      optionsBn:["প্রোটন","নিউট্রন","ফোটন","ইলেকট্রন"],
      optionsEn:["Proton","Neutron","Photon","Electron"],
      answer:3,
      explanationBn:"ইলেকট্রনের বৈদ্যুতিক আধান ঋণাত্মক।",
      explanationEn:"An electron carries a negative electric charge."
    },
    {
      id:"gk-new-355",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে রাষ্ট্রপতির অধ্যাদেশ জারির ক্ষমতা রয়েছে?",
      en:"Which Article gives the President of India the power to promulgate ordinances?",
      optionsBn:["অনুচ্ছেদ ১২৩","অনুচ্ছেদ ১৬১","অনুচ্ছেদ ২১৩","অনুচ্ছেদ ৩৫৬"],
      optionsEn:["Article 123","Article 161","Article 213","Article 356"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ১২৩ রাষ্ট্রপতির অধ্যাদেশ জারির ক্ষমতা নির্ধারণ করে।",
      explanationEn:"Article 123 provides the President's power to promulgate ordinances."
    },
    {
      id:"gk-new-356",difficulty:"hard",
      bn:"'আইন-ই-আকবরী' গ্রন্থের রচয়িতা কে?",
      en:"Who wrote the 'Ain-i-Akbari'?",
      optionsBn:["আবুল ফজল","আমির খসরু","বদায়ুনি","ফিরদৌসি"],
      optionsEn:["Abul Fazl","Amir Khusrau","Badauni","Ferdowsi"],
      answer:0,
      explanationBn:"আবুল ফজল 'আইন-ই-আকবরী' রচনা করেন।",
      explanationEn:"Abul Fazl wrote the Ain-i-Akbari."
    },
    {
      id:"gk-new-357",difficulty:"hard",
      bn:"ভারতের কোন রাজ্যে নালন্দা বিশ্ববিদ্যালয়ের প্রাচীন ধ্বংসাবশেষ অবস্থিত?",
      en:"In which Indian state are the ancient ruins of Nalanda University located?",
      optionsBn:["উত্তরপ্রদেশ","বিহার","মধ্যপ্রদেশ","ঝাড়খণ্ড"],
      optionsEn:["Uttar Pradesh","Bihar","Madhya Pradesh","Jharkhand"],
      answer:1,
      explanationBn:"প্রাচীন নালন্দা মহাবিহারের ধ্বংসাবশেষ বিহারে অবস্থিত।",
      explanationEn:"The ruins of ancient Nalanda Mahavihara are located in Bihar."
    },
    {
      id:"gk-new-358",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অংশে রাষ্ট্র পরিচালনার নির্দেশমূলক নীতি রয়েছে?",
      en:"In which Part of the Indian Constitution are the Directive Principles of State Policy found?",
      optionsBn:["দ্বিতীয় অংশ","তৃতীয় অংশ","চতুর্থ অংশ","পঞ্চম অংশ"],
      optionsEn:["Part II","Part III","Part IV","Part V"],
      answer:2,
      explanationBn:"রাষ্ট্র পরিচালনার নির্দেশমূলক নীতি সংবিধানের চতুর্থ অংশে রয়েছে।",
      explanationEn:"The Directive Principles of State Policy are contained in Part IV."
    },
    {
      id:"gk-new-359",difficulty:"hard",
      bn:"ভারতের প্রথম কৃত্রিম উপগ্রহ আর্যভট্ট কোন সালে উৎক্ষেপিত হয়?",
      en:"In which year was India's first satellite, Aryabhata, launched?",
      optionsBn:["১৯৬৯","১৯৭২","১৯৮০","১৯৭৫"],
      optionsEn:["1969","1972","1980","1975"],
      answer:3,
      explanationBn:"আর্যভট্ট ১৯ এপ্রিল ১৯৭৫ সালে উৎক্ষেপিত হয়েছিল।",
      explanationEn:"Aryabhata was launched on 19 April 1975."
    },
    {
      id:"gk-new-360",difficulty:"hard",
      bn:"ভারতের সংবিধানের কোন অনুচ্ছেদে সুপ্রিম কোর্টের রিট জারির ক্ষমতা রয়েছে?",
      en:"Which Article empowers the Supreme Court of India to issue writs?",
      optionsBn:["অনুচ্ছেদ ৩২","অনুচ্ছেদ ২২৬","অনুচ্ছেদ ১৪৩","অনুচ্ছেদ ১৩৬"],
      optionsEn:["Article 32","Article 226","Article 143","Article 136"],
      answer:0,
      explanationBn:"অনুচ্ছেদ ৩২ মৌলিক অধিকার বলবৎ করার জন্য সুপ্রিম কোর্টে যাওয়ার অধিকার দেয় এবং রিট জারির ক্ষমতা প্রদান করে।",
      explanationEn:"Article 32 allows people to approach the Supreme Court for enforcement of Fundamental Rights and empowers it to issue writs."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;
  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
(function () {
  const questions = [
    {
      id: "gk-new-361",
      difficulty: "easy",
      bn: "ভারতের জাতীয় পশু কোনটি?",
      en: "What is the national animal of India?",
      optionsBn: ["সিংহ", "বাঘ", "হাতি", "হরিণ"],
      optionsEn: ["Lion", "Tiger", "Elephant", "Deer"],
      answer: 1,
      explanationBn: "বাঘ ভারতের জাতীয় পশু।",
      explanationEn: "The tiger is the national animal of India."
    },
    {
      id: "gk-new-362",
      difficulty: "easy",
      bn: "পৃথিবীর সবচেয়ে বড় মহাসাগর কোনটি?",
      en: "Which is the largest ocean on Earth?",
      optionsBn: ["আটলান্টিক", "ভারত মহাসাগর", "প্রশান্ত মহাসাগর", "আর্কটিক"],
      optionsEn: ["Atlantic", "Indian Ocean", "Pacific Ocean", "Arctic"],
      answer: 2,
      explanationBn: "প্রশান্ত মহাসাগর পৃথিবীর বৃহত্তম মহাসাগর।",
      explanationEn: "The Pacific Ocean is the largest ocean on Earth."
    },
    {
      id: "gk-new-363",
      difficulty: "medium",
      bn: "ভারতের প্রথম মহিলা রাষ্ট্রপতি কে ছিলেন?",
      en: "Who was the first woman President of India?",
      optionsBn: ["ইন্দিরা গান্ধী", "প্রতিভা পাটিল", "দ্রৌপদী মুর্মু", "সরোজিনী নাইডু"],
      optionsEn: ["Indira Gandhi", "Pratibha Patil", "Droupadi Murmu", "Sarojini Naidu"],
      answer: 1,
      explanationBn: "প্রতিভা পাটিল ২০০৭ সালে ভারতের প্রথম মহিলা রাষ্ট্রপতি হন।",
      explanationEn: "Pratibha Patil became India's first woman President in 2007."
    },
    {
      id: "gk-new-364",
      difficulty: "easy",
      bn: "মানবদেহে রক্ত পাম্প করে কোন অঙ্গ?",
      en: "Which organ pumps blood in the human body?",
      optionsBn: ["ফুসফুস", "যকৃত", "হৃৎপিণ্ড", "বৃক্ক"],
      optionsEn: ["Lungs", "Liver", "Heart", "Kidney"],
      answer: 2,
      explanationBn: "হৃৎপিণ্ড সারা শরীরে রক্ত পাম্প করে।",
      explanationEn: "The heart pumps blood throughout the body."
    },
    {
      id: "gk-new-365",
      difficulty: "medium",
      bn: "ভারতের সংবিধান কবে গৃহীত হয়েছিল?",
      en: "When was the Constitution of India adopted?",
      optionsBn: ["১৫ আগস্ট ১৯৪৭", "২৬ জানুয়ারি ১৯৫০", "২৬ নভেম্বর ১৯৪৯", "২ অক্টোবর ১৯৪৮"],
      optionsEn: ["15 August 1947", "26 January 1950", "26 November 1949", "2 October 1948"],
      answer: 2,
      explanationBn: "২৬ নভেম্বর ১৯৪৯ সালে সংবিধান গৃহীত হয়েছিল।",
      explanationEn: "The Constitution of India was adopted on 26 November 1949."
    },
    {
      id: "gk-new-366",
      difficulty: "easy",
      bn: "সূর্যের সবচেয়ে কাছের গ্রহ কোনটি?",
      en: "Which planet is closest to the Sun?",
      optionsBn: ["শুক্র", "পৃথিবী", "বুধ", "মঙ্গল"],
      optionsEn: ["Venus", "Earth", "Mercury", "Mars"],
      answer: 2,
      explanationBn: "বুধ সূর্যের সবচেয়ে কাছের গ্রহ।",
      explanationEn: "Mercury is the closest planet to the Sun."
    },
    {
      id: "gk-new-367",
      difficulty: "medium",
      bn: "ভারতের প্রথম উপগ্রহের নাম কী?",
      en: "What was the name of India's first satellite?",
      optionsBn: ["ভাস্কর", "আর্যভট্ট", "রোহিণী", "ইনস্যাট-১এ"],
      optionsEn: ["Bhaskara", "Aryabhata", "Rohini", "INSAT-1A"],
      answer: 1,
      explanationBn: "আর্যভট্ট ছিল ভারতের প্রথম উপগ্রহ, উৎক্ষেপণ হয় ১৯৭৫ সালে।",
      explanationEn: "Aryabhata was India's first satellite, launched in 1975."
    },
    {
      id: "gk-new-368",
      difficulty: "easy",
      bn: "কম্পিউটারের মস্তিষ্ক বলা হয় কাকে?",
      en: "What is known as the brain of a computer?",
      optionsBn: ["মনিটর", "কীবোর্ড", "CPU", "মাউস"],
      optionsEn: ["Monitor", "Keyboard", "CPU", "Mouse"],
      answer: 2,
      explanationBn: "CPU কম্পিউটারের নির্দেশনা প্রক্রিয়াকরণ করে।",
      explanationEn: "The CPU processes instructions and is often called the computer's brain."
    },
    {
      id: "gk-new-369",
      difficulty: "medium",
      bn: "ভারতের জাতীয় জলজ প্রাণী কোনটি?",
      en: "What is India's national aquatic animal?",
      optionsBn: ["নীল তিমি", "গঙ্গার শুশুক", "কুমির", "সামুদ্রিক কচ্ছপ"],
      optionsEn: ["Blue whale", "Ganges river dolphin", "Crocodile", "Sea turtle"],
      answer: 1,
      explanationBn: "গঙ্গার শুশুক ভারতের জাতীয় জলজ প্রাণী।",
      explanationEn: "The Ganges river dolphin is India's national aquatic animal."
    },
    {
      id: "gk-new-370",
      difficulty: "easy",
      bn: "জাপানের রাজধানী কোনটি?",
      en: "What is the capital of Japan?",
      optionsBn: ["ওসাকা", "কিয়োটো", "টোকিও", "হিরোশিমা"],
      optionsEn: ["Osaka", "Kyoto", "Tokyo", "Hiroshima"],
      answer: 2,
      explanationBn: "টোকিও জাপানের রাজধানী।",
      explanationEn: "Tokyo is the capital of Japan."
    },
    {
      id: "gk-new-371",
      difficulty: "medium",
      bn: "ভারতের প্রথম মহিলা আইপিএস অফিসার কে?",
      en: "Who was India's first woman IPS officer?",
      optionsBn: ["কিরণ বেদী", "অন্না রাজম মালহোত্রা", "মীরা কুমার", "সুচেতা কৃপালনী"],
      optionsEn: ["Kiran Bedi", "Anna Rajam Malhotra", "Meira Kumar", "Sucheta Kripalani"],
      answer: 0,
      explanationBn: "কিরণ বেদী ১৯৭২ সালে ভারতের প্রথম মহিলা IPS অফিসার হন।",
      explanationEn: "Kiran Bedi became India's first woman IPS officer in 1972."
    },
    {
      id: "gk-new-372",
      difficulty: "easy",
      bn: "পানির রাসায়নিক সংকেত কী?",
      en: "What is the chemical formula of water?",
      optionsBn: ["CO₂", "O₂", "H₂O", "NaCl"],
      optionsEn: ["CO₂", "O₂", "H₂O", "NaCl"],
      answer: 2,
      explanationBn: "পানির রাসায়নিক সংকেত H₂O।",
      explanationEn: "The chemical formula of water is H₂O."
    },
    {
      id: "gk-new-373",
      difficulty: "medium",
      bn: "ভারতের কোন রাজ্য চা উৎপাদনের জন্য বিশেষভাবে বিখ্যাত?",
      en: "Which Indian state is especially famous for tea production?",
      optionsBn: ["রাজস্থান", "আসাম", "গুজরাট", "হরিয়ানা"],
      optionsEn: ["Rajasthan", "Assam", "Gujarat", "Haryana"],
      answer: 1,
      explanationBn: "আসাম তার চা বাগান ও চা উৎপাদনের জন্য বিখ্যাত।",
      explanationEn: "Assam is famous for its tea gardens and tea production."
    },
    {
      id: "gk-new-374",
      difficulty: "easy",
      bn: "এক সপ্তাহে কয় দিন থাকে?",
      en: "How many days are there in a week?",
      optionsBn: ["৫", "৬", "৭", "৮"],
      optionsEn: ["5", "6", "7", "8"],
      answer: 2,
      explanationBn: "এক সপ্তাহে সাত দিন থাকে।",
      explanationEn: "There are seven days in a week."
    },
    {
      id: "gk-new-375",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অনুচ্ছেদে অর্থ কমিশনের উল্লেখ রয়েছে?",
      en: "Which Article of the Indian Constitution deals with the Finance Commission?",
      optionsBn: ["অনুচ্ছেদ ২৮০", "অনুচ্ছেদ ৩২৪", "অনুচ্ছেদ ৩৫৬", "অনুচ্ছেদ ১৪৮"],
      optionsEn: ["Article 280", "Article 324", "Article 356", "Article 148"],
      answer: 0,
      explanationBn: "অনুচ্ছেদ ২৮০-তে অর্থ কমিশন গঠনের বিধান রয়েছে।",
      explanationEn: "Article 280 provides for the constitution of the Finance Commission."
    },
    {
      id: "gk-new-376",
      difficulty: "medium",
      bn: "বিশ্বের সর্বোচ্চ পর্বতশৃঙ্গ কোনটি?",
      en: "Which is the highest mountain peak in the world?",
      optionsBn: ["K2", "কাঞ্চনজঙ্ঘা", "মাউন্ট এভারেস্ট", "মাকালু"],
      optionsEn: ["K2", "Kanchenjunga", "Mount Everest", "Makalu"],
      answer: 2,
      explanationBn: "সমুদ্রপৃষ্ঠ থেকে উচ্চতার বিচারে মাউন্ট এভারেস্ট বিশ্বের সর্বোচ্চ শৃঙ্গ।",
      explanationEn: "Mount Everest is the world's highest peak above sea level."
    },
    {
      id: "gk-new-377",
      difficulty: "easy",
      bn: "উদ্ভিদ খাদ্য তৈরির জন্য কোন গ্যাস গ্রহণ করে?",
      en: "Which gas do plants absorb to make food?",
      optionsBn: ["অক্সিজেন", "কার্বন ডাই-অক্সাইড", "নাইট্রোজেন", "হাইড্রোজেন"],
      optionsEn: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
      answer: 1,
      explanationBn: "সালোকসংশ্লেষের সময় উদ্ভিদ কার্বন ডাই-অক্সাইড গ্রহণ করে।",
      explanationEn: "Plants absorb carbon dioxide during photosynthesis."
    },
    {
      id: "gk-new-378",
      difficulty: "medium",
      bn: "ভারতের জাতীয় ক্যালেন্ডার কোন যুগের উপর ভিত্তি করে তৈরি?",
      en: "The Indian national calendar is based on which era?",
      optionsBn: ["বিক্রম সংবৎ", "কলিযুগ", "শকাব্দ", "হিজরি"],
      optionsEn: ["Vikram Samvat", "Kali Yuga", "Saka Era", "Hijri"],
      answer: 2,
      explanationBn: "ভারতের জাতীয় ক্যালেন্ডার শকাব্দের উপর ভিত্তি করে তৈরি।",
      explanationEn: "The Indian national calendar is based on the Saka Era."
    },
    {
      id: "gk-new-379",
      difficulty: "easy",
      bn: "বাংলা ভাষার প্রধান লিপি কোনটি?",
      en: "Which script is primarily used to write Bengali?",
      optionsBn: ["দেবনাগরী", "বাংলা লিপি", "রোমান", "গুরুমুখী"],
      optionsEn: ["Devanagari", "Bengali script", "Roman", "Gurmukhi"],
      answer: 1,
      explanationBn: "বাংলা ভাষা সাধারণত বাংলা লিপিতে লেখা হয়।",
      explanationEn: "Bengali is primarily written in the Bengali script."
    },
    {
      id: "gk-new-380",
      difficulty: "hard",
      bn: "ভারতের নির্বাচন কমিশনের উল্লেখ সংবিধানের কোন অনুচ্ছেদে রয়েছে?",
      en: "Which Article of the Indian Constitution provides for the Election Commission?",
      optionsBn: ["অনুচ্ছেদ ২৮০", "অনুচ্ছেদ ৩২৪", "অনুচ্ছেদ ৩৬৮", "অনুচ্ছেদ ২১"],
      optionsEn: ["Article 280", "Article 324", "Article 368", "Article 21"],
      answer: 1,
      explanationBn: "অনুচ্ছেদ ৩২৪-এ নির্বাচন কমিশনের বিধান রয়েছে।",
      explanationEn: "Article 324 provides for the Election Commission."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;

  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
(function () {
  const questions = [
    {
      id: "gk-new-381",
      difficulty: "easy",
      bn: "পশ্চিমবঙ্গের রাজ্য প্রাণী কোনটি?",
      en: "What is the state animal of West Bengal?",
      optionsBn: ["রয়েল বেঙ্গল টাইগার", "মেছো বিড়াল", "হাতি", "গণ্ডার"],
      optionsEn: ["Royal Bengal Tiger", "Fishing Cat", "Elephant", "Rhinoceros"],
      answer: 1,
      explanationBn: "মেছো বিড়াল পশ্চিমবঙ্গের রাজ্য প্রাণী।",
      explanationEn: "The fishing cat is the state animal of West Bengal."
    },
    {
      id: "gk-new-382",
      difficulty: "medium",
      bn: "ভারতের প্রথম মহিলা মুখ্যমন্ত্রী কে ছিলেন?",
      en: "Who was India's first woman Chief Minister?",
      optionsBn: ["মমতা বন্দ্যোপাধ্যায়", "জয়ললিতা", "সুচেতা কৃপালনী", "মায়াবতী"],
      optionsEn: ["Mamata Banerjee", "Jayalalithaa", "Sucheta Kripalani", "Mayawati"],
      answer: 2,
      explanationBn: "সুচেতা কৃপালনী ১৯৬৩ সালে উত্তরপ্রদেশের মুখ্যমন্ত্রী হন।",
      explanationEn: "Sucheta Kripalani became Chief Minister of Uttar Pradesh in 1963."
    },
    {
      id: "gk-new-383",
      difficulty: "easy",
      bn: "পৃথিবীর প্রাকৃতিক উপগ্রহ কোনটি?",
      en: "What is Earth's natural satellite?",
      optionsBn: ["মঙ্গল", "চাঁদ", "সূর্য", "শুক্র"],
      optionsEn: ["Mars", "Moon", "Sun", "Venus"],
      answer: 1,
      explanationBn: "চাঁদ পৃথিবীর একমাত্র প্রাকৃতিক উপগ্রহ।",
      explanationEn: "The Moon is Earth's natural satellite."
    },
    {
      id: "gk-new-384",
      difficulty: "medium",
      bn: "ভারতের প্রথম প্রধান নির্বাচন কমিশনার কে ছিলেন?",
      en: "Who was the first Chief Election Commissioner of India?",
      optionsBn: ["টি. এন. শেষন", "সুকুমার সেন", "এম. এস. গিল", "রাজীব কুমার"],
      optionsEn: ["T. N. Seshan", "Sukumar Sen", "M. S. Gill", "Rajiv Kumar"],
      answer: 1,
      explanationBn: "সুকুমার সেন ভারতের প্রথম প্রধান নির্বাচন কমিশনার ছিলেন।",
      explanationEn: "Sukumar Sen was India's first Chief Election Commissioner."
    },
    {
      id: "gk-new-385",
      difficulty: "easy",
      bn: "মানুষ শ্বাস নেওয়ার সময় কোন গ্যাস গ্রহণ করে?",
      en: "Which gas do humans take in when breathing?",
      optionsBn: ["কার্বন ডাই-অক্সাইড", "হিলিয়াম", "অক্সিজেন", "নাইট্রোজেন"],
      optionsEn: ["Carbon dioxide", "Helium", "Oxygen", "Nitrogen"],
      answer: 2,
      explanationBn: "মানুষ শ্বাসের মাধ্যমে অক্সিজেন গ্রহণ করে।",
      explanationEn: "Humans take in oxygen when breathing."
    },
    {
      id: "gk-new-386",
      difficulty: "medium",
      bn: "ভারতের কোন শহরকে গোলাপি শহর বলা হয়?",
      en: "Which Indian city is known as the Pink City?",
      optionsBn: ["উদয়পুর", "জয়পুর", "জোধপুর", "আগ্রা"],
      optionsEn: ["Udaipur", "Jaipur", "Jodhpur", "Agra"],
      answer: 1,
      explanationBn: "রাজস্থানের জয়পুর গোলাপি শহর নামে পরিচিত।",
      explanationEn: "Jaipur in Rajasthan is known as the Pink City."
    },
    {
      id: "gk-new-387",
      difficulty: "easy",
      bn: "এক বছরে সাধারণত কত মাস থাকে?",
      en: "How many months are there in a year?",
      optionsBn: ["১০", "১১", "১২", "১৩"],
      optionsEn: ["10", "11", "12", "13"],
      answer: 2,
      explanationBn: "এক বছরে ১২ মাস থাকে।",
      explanationEn: "There are 12 months in a year."
    },
    {
      id: "gk-new-388",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অংশে মৌলিক অধিকার রয়েছে?",
      en: "Which Part of the Indian Constitution contains Fundamental Rights?",
      optionsBn: ["প্রথম অংশ", "দ্বিতীয় অংশ", "তৃতীয় অংশ", "চতুর্থ অংশ"],
      optionsEn: ["Part I", "Part II", "Part III", "Part IV"],
      answer: 2,
      explanationBn: "সংবিধানের তৃতীয় অংশে মৌলিক অধিকার রয়েছে।",
      explanationEn: "Fundamental Rights are contained in Part III of the Constitution."
    },
    {
      id: "gk-new-389",
      difficulty: "medium",
      bn: "ভারতের কোন নদীকে বিহারের দুঃখ বলা হয়?",
      en: "Which river is known as the Sorrow of Bihar?",
      optionsBn: ["গঙ্গা", "কোসি", "যমুনা", "দামোদর"],
      optionsEn: ["Ganga", "Kosi", "Yamuna", "Damodar"],
      answer: 1,
      explanationBn: "কোসি নদীর বন্যার কারণে একে বিহারের দুঃখ বলা হয়।",
      explanationEn: "The Kosi is called the Sorrow of Bihar because of its recurring floods."
    },
    {
      id: "gk-new-390",
      difficulty: "easy",
      bn: "কম্পিউটারে লেখা টাইপ করতে কোন যন্ত্র ব্যবহার করা হয়?",
      en: "Which device is used to type text on a computer?",
      optionsBn: ["মাউস", "প্রিন্টার", "কীবোর্ড", "স্পিকার"],
      optionsEn: ["Mouse", "Printer", "Keyboard", "Speaker"],
      answer: 2,
      explanationBn: "কীবোর্ড দিয়ে কম্পিউটারে লেখা টাইপ করা হয়।",
      explanationEn: "A keyboard is used to type text on a computer."
    },
    {
      id: "gk-new-391",
      difficulty: "medium",
      bn: "ভারতের প্রথম মহিলা মহাকাশচারী কে ছিলেন?",
      en: "Who was the first woman of Indian origin in space?",
      optionsBn: ["সুনীতা উইলিয়ামস", "কল্পনা চাওলা", "টেসি থমাস", "রিতু করিধাল"],
      optionsEn: ["Sunita Williams", "Kalpana Chawla", "Tessy Thomas", "Ritu Karidhal"],
      answer: 1,
      explanationBn: "কল্পনা চাওলা মহাকাশে যাওয়া ভারতীয় বংশোদ্ভূত প্রথম মহিলা ছিলেন।",
      explanationEn: "Kalpana Chawla was the first woman of Indian origin to travel to space."
    },
    {
      id: "gk-new-392",
      difficulty: "easy",
      bn: "আলো কোন গতিতে চলে?",
      en: "How does light travel?",
      optionsBn: ["শব্দের চেয়ে ধীরে", "অত্যন্ত দ্রুত", "শব্দের সমান গতিতে", "একেবারেই চলে না"],
      optionsEn: ["Slower than sound", "Extremely fast", "At the speed of sound", "It does not travel"],
      answer: 1,
      explanationBn: "শূন্যস্থানে আলো প্রতি সেকেন্ডে প্রায় ৩ লক্ষ কিলোমিটার চলে।",
      explanationEn: "In a vacuum, light travels at about 300,000 kilometres per second."
    },
    {
      id: "gk-new-393",
      difficulty: "medium",
      bn: "ভারতের জাতীয় বৃক্ষ কোনটি?",
      en: "What is the national tree of India?",
      optionsBn: ["আমগাছ", "বটগাছ", "নিমগাছ", "নারকেল গাছ"],
      optionsEn: ["Mango tree", "Banyan tree", "Neem tree", "Coconut tree"],
      answer: 1,
      explanationBn: "বটগাছ ভারতের জাতীয় বৃক্ষ।",
      explanationEn: "The banyan tree is the national tree of India."
    },
    {
      id: "gk-new-394",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অনুচ্ছেদে রাষ্ট্রপতির অধ্যাদেশ জারির ক্ষমতা রয়েছে?",
      en: "Which Article gives the President of India the power to promulgate ordinances?",
      optionsBn: ["অনুচ্ছেদ ১২৩", "অনুচ্ছেদ ৩৫২", "অনুচ্ছেদ ৭২", "অনুচ্ছেদ ৩২৪"],
      optionsEn: ["Article 123", "Article 352", "Article 72", "Article 324"],
      answer: 0,
      explanationBn: "অনুচ্ছেদ ১২৩ রাষ্ট্রপতিকে অধ্যাদেশ জারির ক্ষমতা দেয়।",
      explanationEn: "Article 123 gives the President the power to promulgate ordinances."
    },
    {
      id: "gk-new-395",
      difficulty: "easy",
      bn: "বাংলার নবজাগরণের অন্যতম প্রধান ব্যক্তিত্ব কে?",
      en: "Who was a major figure of the Bengal Renaissance?",
      optionsBn: ["ঈশ্বরচন্দ্র বিদ্যাসাগর", "আকবর", "শিবাজি", "টিপু সুলতান"],
      optionsEn: ["Ishwar Chandra Vidyasagar", "Akbar", "Shivaji", "Tipu Sultan"],
      answer: 0,
      explanationBn: "ঈশ্বরচন্দ্র বিদ্যাসাগর বাংলার নবজাগরণের অন্যতম প্রধান ব্যক্তিত্ব ছিলেন।",
      explanationEn: "Ishwar Chandra Vidyasagar was a major figure of the Bengal Renaissance."
    },
    {
      id: "gk-new-396",
      difficulty: "medium",
      bn: "ভারতের কোন রাজ্যে কাজিরাঙা জাতীয় উদ্যান অবস্থিত?",
      en: "In which Indian state is Kaziranga National Park located?",
      optionsBn: ["পশ্চিমবঙ্গ", "আসাম", "মেঘালয়", "ত্রিপুরা"],
      optionsEn: ["West Bengal", "Assam", "Meghalaya", "Tripura"],
      answer: 1,
      explanationBn: "কাজিরাঙা জাতীয় উদ্যান আসামে অবস্থিত।",
      explanationEn: "Kaziranga National Park is located in Assam."
    },
    {
      id: "gk-new-397",
      difficulty: "easy",
      bn: "সূর্য কোন দিক থেকে ওঠে?",
      en: "In which direction does the Sun rise?",
      optionsBn: ["পশ্চিম", "উত্তর", "পূর্ব", "দক্ষিণ"],
      optionsEn: ["West", "North", "East", "South"],
      answer: 2,
      explanationBn: "সূর্য পূর্ব দিকে ওঠে বলে আমরা দেখি।",
      explanationEn: "The Sun appears to rise in the east."
    },
    {
      id: "gk-new-398",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অনুচ্ছেদে সুপ্রিম কোর্ট প্রতিষ্ঠার বিধান রয়েছে?",
      en: "Which Article provides for the establishment of the Supreme Court of India?",
      optionsBn: ["অনুচ্ছেদ ১২৪", "অনুচ্ছেদ ১৪৮", "অনুচ্ছেদ ২১৪", "অনুচ্ছেদ ৩২৪"],
      optionsEn: ["Article 124", "Article 148", "Article 214", "Article 324"],
      answer: 0,
      explanationBn: "অনুচ্ছেদ ১২৪-এ সুপ্রিম কোর্ট প্রতিষ্ঠা ও গঠনের বিধান রয়েছে।",
      explanationEn: "Article 124 provides for the establishment and constitution of the Supreme Court."
    },
    {
      id: "gk-new-399",
      difficulty: "medium",
      bn: "ভারতের কোন শহরকে ভারতের সিলিকন ভ্যালি বলা হয়?",
      en: "Which Indian city is known as the Silicon Valley of India?",
      optionsBn: ["হায়দরাবাদ", "পুনে", "বেঙ্গালুরু", "চেন্নাই"],
      optionsEn: ["Hyderabad", "Pune", "Bengaluru", "Chennai"],
      answer: 2,
      explanationBn: "বেঙ্গালুরু ভারতের তথ্যপ্রযুক্তি শিল্পের অন্যতম প্রধান কেন্দ্র।",
      explanationEn: "Bengaluru is a major centre of India's technology industry."
    },
    {
      id: "gk-new-400",
      difficulty: "easy",
      bn: "ভারতের জাতীয় সংগীতের রচয়িতা কে?",
      en: "Who wrote India's national anthem?",
      optionsBn: ["কাজী নজরুল ইসলাম", "রবীন্দ্রনাথ ঠাকুর", "বঙ্কিমচন্দ্র চট্টোপাধ্যায়", "সুকান্ত ভট্টাচার্য"],
      optionsEn: ["Kazi Nazrul Islam", "Rabindranath Tagore", "Bankim Chandra Chatterjee", "Sukanta Bhattacharya"],
      answer: 1,
      explanationBn: "রবীন্দ্রনাথ ঠাকুর 'জন গণ মন' রচনা করেছিলেন।",
      explanationEn: "Rabindranath Tagore wrote 'Jana Gana Mana'."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;

  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
(function () {
  const questions = [
    {
      id: "gk-new-401",
      difficulty: "easy",
      bn: "ভারতের জাতীয় ফল কোনটি?",
      en: "What is the national fruit of India?",
      optionsBn: ["কলা", "আম", "আপেল", "কমলা"],
      optionsEn: ["Banana", "Mango", "Apple", "Orange"],
      answer: 1,
      explanationBn: "আম ভারতের জাতীয় ফল।",
      explanationEn: "Mango is the national fruit of India."
    },
    {
      id: "gk-new-402",
      difficulty: "medium",
      bn: "পলাশীর যুদ্ধ কত সালে হয়েছিল?",
      en: "In which year was the Battle of Plassey fought?",
      optionsBn: ["১৭৫৭", "১৭৬৪", "১৭৭৩", "১৮৫৭"],
      optionsEn: ["1757", "1764", "1773", "1857"],
      answer: 0,
      explanationBn: "১৭৫৭ সালে পলাশীর যুদ্ধ হয়েছিল।",
      explanationEn: "The Battle of Plassey was fought in 1757."
    },
    {
      id: "gk-new-403",
      difficulty: "easy",
      bn: "মানবদেহের সবচেয়ে বড় অঙ্গ কোনটি?",
      en: "What is the largest organ of the human body?",
      optionsBn: ["হৃৎপিণ্ড", "যকৃত", "ত্বক", "ফুসফুস"],
      optionsEn: ["Heart", "Liver", "Skin", "Lungs"],
      answer: 2,
      explanationBn: "ত্বক মানবদেহের সবচেয়ে বড় অঙ্গ।",
      explanationEn: "The skin is the largest organ of the human body."
    },
    {
      id: "gk-new-404",
      difficulty: "medium",
      bn: "ভারতের প্রথম প্রধানমন্ত্রী কে ছিলেন?",
      en: "Who was the first Prime Minister of India?",
      optionsBn: ["সর্দার বল্লভভাই প্যাটেল", "জওহরলাল নেহরু", "লাল বাহাদুর শাস্ত্রী", "রাজেন্দ্র প্রসাদ"],
      optionsEn: ["Sardar Vallabhbhai Patel", "Jawaharlal Nehru", "Lal Bahadur Shastri", "Rajendra Prasad"],
      answer: 1,
      explanationBn: "জওহরলাল নেহরু ছিলেন ভারতের প্রথম প্রধানমন্ত্রী।",
      explanationEn: "Jawaharlal Nehru was India's first Prime Minister."
    },
    {
      id: "gk-new-405",
      difficulty: "easy",
      bn: "পৃথিবীর সবচেয়ে বড় স্তন্যপায়ী প্রাণী কোনটি?",
      en: "What is the largest mammal on Earth?",
      optionsBn: ["হাতি", "জিরাফ", "নীল তিমি", "জলহস্তী"],
      optionsEn: ["Elephant", "Giraffe", "Blue whale", "Hippopotamus"],
      answer: 2,
      explanationBn: "নীল তিমি পৃথিবীর সবচেয়ে বড় স্তন্যপায়ী প্রাণী।",
      explanationEn: "The blue whale is the largest mammal on Earth."
    },
    {
      id: "gk-new-406",
      difficulty: "medium",
      bn: "ভারতের জাতীয় নদী কোনটি?",
      en: "Which river is the national river of India?",
      optionsBn: ["যমুনা", "গঙ্গা", "ব্রহ্মপুত্র", "গোদাবরী"],
      optionsEn: ["Yamuna", "Ganga", "Brahmaputra", "Godavari"],
      answer: 1,
      explanationBn: "গঙ্গা নদীকে ২০০৮ সালে ভারতের জাতীয় নদী ঘোষণা করা হয়।",
      explanationEn: "The Ganga was declared India's national river in 2008."
    },
    {
      id: "gk-new-407",
      difficulty: "easy",
      bn: "সৌরজগতের সবচেয়ে বড় গ্রহ কোনটি?",
      en: "Which is the largest planet in the Solar System?",
      optionsBn: ["পৃথিবী", "শনি", "বৃহস্পতি", "নেপচুন"],
      optionsEn: ["Earth", "Saturn", "Jupiter", "Neptune"],
      answer: 2,
      explanationBn: "বৃহস্পতি সৌরজগতের সবচেয়ে বড় গ্রহ।",
      explanationEn: "Jupiter is the largest planet in the Solar System."
    },
    {
      id: "gk-new-408",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অনুচ্ছেদে জীবন ও ব্যক্তিস্বাধীনতার অধিকার রয়েছে?",
      en: "Which Article of the Indian Constitution protects life and personal liberty?",
      optionsBn: ["অনুচ্ছেদ ১৪", "অনুচ্ছেদ ১৯", "অনুচ্ছেদ ২১", "অনুচ্ছেদ ৩২"],
      optionsEn: ["Article 14", "Article 19", "Article 21", "Article 32"],
      answer: 2,
      explanationBn: "অনুচ্ছেদ ২১ জীবন ও ব্যক্তিস্বাধীনতার সুরক্ষা দেয়।",
      explanationEn: "Article 21 protects life and personal liberty."
    },
    {
      id: "gk-new-409",
      difficulty: "medium",
      bn: "দার্জিলিং কোন রাজ্যে অবস্থিত?",
      en: "Darjeeling is located in which state?",
      optionsBn: ["সিকিম", "আসাম", "পশ্চিমবঙ্গ", "বিহার"],
      optionsEn: ["Sikkim", "Assam", "West Bengal", "Bihar"],
      answer: 2,
      explanationBn: "দার্জিলিং পশ্চিমবঙ্গের একটি বিখ্যাত পাহাড়ি শহর।",
      explanationEn: "Darjeeling is a famous hill town in West Bengal."
    },
    {
      id: "gk-new-410",
      difficulty: "easy",
      bn: "কম্পিউটারের স্থায়ী স্মৃতির উদাহরণ কোনটি?",
      en: "Which is an example of non-volatile computer memory?",
      optionsBn: ["RAM", "ROM", "ক্যাশ", "রেজিস্টার"],
      optionsEn: ["RAM", "ROM", "Cache", "Register"],
      answer: 1,
      explanationBn: "ROM বিদ্যুৎ বন্ধ হলেও তথ্য ধরে রাখতে পারে।",
      explanationEn: "ROM retains its data even when power is turned off."
    },
    {
      id: "gk-new-411",
      difficulty: "medium",
      bn: "ভারতের প্রথম কৃত্রিম উপগ্রহ কোন দেশ থেকে উৎক্ষেপণ করা হয়েছিল?",
      en: "From which country was India's first satellite launched?",
      optionsBn: ["আমেরিকা", "রাশিয়া", "ফ্রান্স", "জাপান"],
      optionsEn: ["United States", "Soviet Union", "France", "Japan"],
      answer: 1,
      explanationBn: "আর্যভট্ট ১৯৭৫ সালে সোভিয়েত ইউনিয়ন থেকে উৎক্ষেপণ করা হয়েছিল।",
      explanationEn: "Aryabhata was launched from the Soviet Union in 1975."
    },
    {
      id: "gk-new-412",
      difficulty: "easy",
      bn: "রামধনুতে সাধারণত কয়টি রং দেখা যায়?",
      en: "How many colours are traditionally identified in a rainbow?",
      optionsBn: ["৫", "৬", "৭", "৮"],
      optionsEn: ["5", "6", "7", "8"],
      answer: 2,
      explanationBn: "রামধনুতে প্রচলিতভাবে সাতটি রং চিহ্নিত করা হয়।",
      explanationEn: "Seven colours are traditionally identified in a rainbow."
    },
    {
      id: "gk-new-413",
      difficulty: "medium",
      bn: "ভারতের জাতীয় গানের নাম কী?",
      en: "What is the name of India's national song?",
      optionsBn: ["জন গণ মন", "বন্দে মাতরম্", "সারে জাহাঁ সে আচ্ছা", "আমার সোনার বাংলা"],
      optionsEn: ["Jana Gana Mana", "Vande Mataram", "Saare Jahan Se Achha", "Amar Sonar Bangla"],
      answer: 1,
      explanationBn: "বঙ্কিমচন্দ্র চট্টোপাধ্যায় রচিত বন্দে মাতরম্ ভারতের জাতীয় গান।",
      explanationEn: "Vande Mataram, written by Bankim Chandra Chatterjee, is India's national song."
    },
    {
      id: "gk-new-414",
      difficulty: "easy",
      bn: "মৌমাছি কোন খাদ্য তৈরি করে?",
      en: "What food do honeybees produce?",
      optionsBn: ["দুধ", "মধু", "মাখন", "চিনি"],
      optionsEn: ["Milk", "Honey", "Butter", "Sugar"],
      answer: 1,
      explanationBn: "মৌমাছি ফুলের মধুরস থেকে মধু তৈরি করে।",
      explanationEn: "Honeybees make honey from flower nectar."
    },
    {
      id: "gk-new-415",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অনুচ্ছেদে সাংবিধানিক প্রতিকারের অধিকার রয়েছে?",
      en: "Which Article guarantees the Right to Constitutional Remedies?",
      optionsBn: ["অনুচ্ছেদ ২১", "অনুচ্ছেদ ২৫", "অনুচ্ছেদ ৩২", "অনুচ্ছেদ ৪০"],
      optionsEn: ["Article 21", "Article 25", "Article 32", "Article 40"],
      answer: 2,
      explanationBn: "অনুচ্ছেদ ৩২ মৌলিক অধিকার কার্যকর করার জন্য সাংবিধানিক প্রতিকারের অধিকার দেয়।",
      explanationEn: "Article 32 provides the Right to Constitutional Remedies for enforcing Fundamental Rights."
    },
    {
      id: "gk-new-416",
      difficulty: "medium",
      bn: "কোন গ্রহকে লাল গ্রহ বলা হয়?",
      en: "Which planet is known as the Red Planet?",
      optionsBn: ["শুক্র", "মঙ্গল", "বুধ", "শনি"],
      optionsEn: ["Venus", "Mars", "Mercury", "Saturn"],
      answer: 1,
      explanationBn: "পৃষ্ঠের লৌহ অক্সাইডের কারণে মঙ্গলকে লাল গ্রহ বলা হয়।",
      explanationEn: "Mars is called the Red Planet because of iron oxide on its surface."
    },
    {
      id: "gk-new-417",
      difficulty: "easy",
      bn: "ভারতের রাজধানী কোনটি?",
      en: "What is the capital of India?",
      optionsBn: ["মুম্বাই", "কলকাতা", "নয়াদিল্লি", "চেন্নাই"],
      optionsEn: ["Mumbai", "Kolkata", "New Delhi", "Chennai"],
      answer: 2,
      explanationBn: "নয়াদিল্লি ভারতের রাজধানী।",
      explanationEn: "New Delhi is the capital of India."
    },
    {
      id: "gk-new-418",
      difficulty: "medium",
      bn: "ভারতের প্রথম মহিলা রাজ্যপাল কে ছিলেন?",
      en: "Who was the first woman Governor of an Indian state?",
      optionsBn: ["ইন্দিরা গান্ধী", "সরোজিনী নাইডু", "বিজয়লক্ষ্মী পণ্ডিত", "প্রতিভা পাটিল"],
      optionsEn: ["Indira Gandhi", "Sarojini Naidu", "Vijaya Lakshmi Pandit", "Pratibha Patil"],
      answer: 1,
      explanationBn: "সরোজিনী নাইডু উত্তরপ্রদেশের প্রথম মহিলা রাজ্যপাল ছিলেন।",
      explanationEn: "Sarojini Naidu was the first woman Governor of Uttar Pradesh."
    },
    {
      id: "gk-new-419",
      difficulty: "easy",
      bn: "মানুষের শরীরে মোট কয়টি ফুসফুস থাকে?",
      en: "How many lungs does a human normally have?",
      optionsBn: ["১টি", "২টি", "৩টি", "৪টি"],
      optionsEn: ["One", "Two", "Three", "Four"],
      answer: 1,
      explanationBn: "মানুষের শরীরে সাধারণত দুটি ফুসফুস থাকে।",
      explanationEn: "Humans normally have two lungs."
    },
    {
      id: "gk-new-420",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অনুচ্ছেদে ভারতের নিয়ন্ত্রক ও মহাহিসাব নিরীক্ষকের উল্লেখ রয়েছে?",
      en: "Which Article deals with the Comptroller and Auditor General of India?",
      optionsBn: ["অনুচ্ছেদ ১৪৮", "অনুচ্ছেদ ২৮০", "অনুচ্ছেদ ৩২৪", "অনুচ্ছেদ ১২৪"],
      optionsEn: ["Article 148", "Article 280", "Article 324", "Article 124"],
      answer: 0,
      explanationBn: "অনুচ্ছেদ ১৪৮-এ CAG পদের বিধান রয়েছে।",
      explanationEn: "Article 148 provides for the office of the CAG."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;

  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
(function () {
  const questions = [
    {
      id: "gk-new-421",
      difficulty: "easy",
      bn: "পশ্চিমবঙ্গের রাজধানী কোনটি?",
      en: "What is the capital of West Bengal?",
      optionsBn: ["শিলিগুড়ি", "কলকাতা", "দুর্গাপুর", "হাওড়া"],
      optionsEn: ["Siliguri", "Kolkata", "Durgapur", "Howrah"],
      answer: 1,
      explanationBn: "কলকাতা পশ্চিমবঙ্গের রাজধানী।",
      explanationEn: "Kolkata is the capital of West Bengal."
    },
    {
      id: "gk-new-422",
      difficulty: "medium",
      bn: "ভারতের প্রথম মহিলা লোকসভা স্পিকার কে ছিলেন?",
      en: "Who was the first woman Speaker of the Lok Sabha?",
      optionsBn: ["সুষমা স্বরাজ", "মীরা কুমার", "প্রতিভা পাটিল", "সরোজিনী নাইডু"],
      optionsEn: ["Sushma Swaraj", "Meira Kumar", "Pratibha Patil", "Sarojini Naidu"],
      answer: 1,
      explanationBn: "মীরা কুমার ২০০৯ সালে প্রথম মহিলা লোকসভা স্পিকার হন।",
      explanationEn: "Meira Kumar became the first woman Speaker of the Lok Sabha in 2009."
    },
    {
      id: "gk-new-423",
      difficulty: "easy",
      bn: "পৃথিবীর সবচেয়ে কঠিন প্রাকৃতিক পদার্থ কোনটি?",
      en: "What is the hardest naturally occurring substance?",
      optionsBn: ["লোহা", "সোনা", "হীরা", "তামা"],
      optionsEn: ["Iron", "Gold", "Diamond", "Copper"],
      answer: 2,
      explanationBn: "প্রাকৃতিক হীরা মোহস কঠিনতা স্কেলে সর্বোচ্চ স্থান পায়।",
      explanationEn: "Natural diamond ranks highest on the Mohs hardness scale."
    },
    {
      id: "gk-new-424",
      difficulty: "medium",
      bn: "ভারতের কোন রাজ্যকে 'মশলার বাগান' বলা হয়?",
      en: "Which Indian state is often called the Garden of Spices?",
      optionsBn: ["পাঞ্জাব", "কেরালা", "হরিয়ানা", "রাজস্থান"],
      optionsEn: ["Punjab", "Kerala", "Haryana", "Rajasthan"],
      answer: 1,
      explanationBn: "কেরালা বিভিন্ন মশলার উৎপাদনের জন্য বিখ্যাত।",
      explanationEn: "Kerala is famous for producing a wide variety of spices."
    },
    {
      id: "gk-new-425",
      difficulty: "easy",
      bn: "একটি ত্রিভুজের কয়টি বাহু থাকে?",
      en: "How many sides does a triangle have?",
      optionsBn: ["২", "৩", "৪", "৫"],
      optionsEn: ["2", "3", "4", "5"],
      answer: 1,
      explanationBn: "ত্রিভুজের তিনটি বাহু থাকে।",
      explanationEn: "A triangle has three sides."
    },
    {
      id: "gk-new-426",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অনুচ্ছেদে সুপ্রিম কোর্টের পরামর্শমূলক এখতিয়ার রয়েছে?",
      en: "Which Article gives the Supreme Court of India advisory jurisdiction?",
      optionsBn: ["অনুচ্ছেদ ১৩১", "অনুচ্ছেদ ১৩৬", "অনুচ্ছেদ ১৪৩", "অনুচ্ছেদ ২২৬"],
      optionsEn: ["Article 131", "Article 136", "Article 143", "Article 226"],
      answer: 2,
      explanationBn: "অনুচ্ছেদ ১৪৩ অনুযায়ী রাষ্ট্রপতি সুপ্রিম কোর্টের পরামর্শ চাইতে পারেন।",
      explanationEn: "Under Article 143, the President may seek the Supreme Court's advisory opinion."
    },
    {
      id: "gk-new-427",
      difficulty: "medium",
      bn: "ভারতের প্রথম রেলগাড়ি কোন দুটি স্থানের মধ্যে চলেছিল?",
      en: "Between which two places did India's first passenger train run?",
      optionsBn: ["কলকাতা ও হাওড়া", "বোম্বে ও থানে", "দিল্লি ও আগ্রা", "চেন্নাই ও বেঙ্গালুরু"],
      optionsEn: ["Calcutta and Howrah", "Bombay and Thane", "Delhi and Agra", "Chennai and Bengaluru"],
      answer: 1,
      explanationBn: "১৮৫৩ সালে বোম্বে থেকে থানে পর্যন্ত প্রথম যাত্রীবাহী ট্রেন চলেছিল।",
      explanationEn: "India's first passenger train ran from Bombay to Thane in 1853."
    },
    {
      id: "gk-new-428",
      difficulty: "easy",
      bn: "উদ্ভিদের কোন অংশ সাধারণত মাটি থেকে জল শোষণ করে?",
      en: "Which part of a plant usually absorbs water from the soil?",
      optionsBn: ["পাতা", "ফুল", "মূল", "ফল"],
      optionsEn: ["Leaf", "Flower", "Root", "Fruit"],
      answer: 2,
      explanationBn: "উদ্ভিদের মূল মাটি থেকে জল ও খনিজ পদার্থ শোষণ করে।",
      explanationEn: "Plant roots absorb water and minerals from the soil."
    },
    {
      id: "gk-new-429",
      difficulty: "medium",
      bn: "সুন্দরবন কোন প্রাণীর জন্য বিশেষভাবে বিখ্যাত?",
      en: "The Sundarbans are especially famous for which animal?",
      optionsBn: ["এশীয় সিংহ", "রয়েল বেঙ্গল টাইগার", "একশৃঙ্গ গণ্ডার", "লাল পান্ডা"],
      optionsEn: ["Asiatic lion", "Royal Bengal Tiger", "One-horned rhinoceros", "Red panda"],
      answer: 1,
      explanationBn: "সুন্দরবন রয়েল বেঙ্গল টাইগারের গুরুত্বপূর্ণ আবাসস্থল।",
      explanationEn: "The Sundarbans are an important habitat of the Royal Bengal Tiger."
    },
    {
      id: "gk-new-430",
      difficulty: "easy",
      bn: "সূর্যের আলো থেকে শরীরে কোন ভিটামিন তৈরি হতে সাহায্য করে?",
      en: "Which vitamin can the body produce with help from sunlight?",
      optionsBn: ["ভিটামিন A", "ভিটামিন B12", "ভিটামিন C", "ভিটামিন D"],
      optionsEn: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
      answer: 3,
      explanationBn: "সূর্যের UVB রশ্মি ত্বকে ভিটামিন D তৈরিতে সাহায্য করে।",
      explanationEn: "Sunlight's UVB rays help the skin produce vitamin D."
    },
    {
      id: "gk-new-431",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অনুচ্ছেদে রাজ্যপালের পদ সম্পর্কে বলা হয়েছে?",
      en: "Which Article provides for the office of the Governor of a state?",
      optionsBn: ["অনুচ্ছেদ ১৫৩", "অনুচ্ছেদ ১৬১", "অনুচ্ছেদ ১৬৮", "অনুচ্ছেদ ১৭৪"],
      optionsEn: ["Article 153", "Article 161", "Article 168", "Article 174"],
      answer: 0,
      explanationBn: "অনুচ্ছেদ ১৫৩-তে প্রতিটি রাজ্যের জন্য রাজ্যপালের বিধান রয়েছে।",
      explanationEn: "Article 153 provides for a Governor for each state."
    },
    {
      id: "gk-new-432",
      difficulty: "medium",
      bn: "কোন শহরকে ভারতের গোলাপি শহর বলা হয়?",
      en: "Which city is known as the Pink City of India?",
      optionsBn: ["জয়পুর", "জোধপুর", "ভোপাল", "লখনউ"],
      optionsEn: ["Jaipur", "Jodhpur", "Bhopal", "Lucknow"],
      answer: 0,
      explanationBn: "জয়পুর তার গোলাপি রঙের ঐতিহাসিক ভবনের জন্য পরিচিত।",
      explanationEn: "Jaipur is known for its historic pink-coloured buildings."
    },
    {
      id: "gk-new-433",
      difficulty: "easy",
      bn: "শব্দ কোন মাধ্যমে চলতে পারে না?",
      en: "Through which medium can sound not travel?",
      optionsBn: ["বায়ু", "জল", "লোহা", "শূন্যস্থান"],
      optionsEn: ["Air", "Water", "Iron", "Vacuum"],
      answer: 3,
      explanationBn: "শব্দ চলাচলের জন্য বস্তুগত মাধ্যম প্রয়োজন; শূন্যস্থানে শব্দ চলে না।",
      explanationEn: "Sound needs a material medium and cannot travel through a vacuum."
    },
    {
      id: "gk-new-434",
      difficulty: "medium",
      bn: "ভারতের জাতীয় প্রতীকের মূল স্তম্ভটি কোথা থেকে নেওয়া হয়েছে?",
      en: "From where was the main pillar of India's national emblem adopted?",
      optionsBn: ["সাঁচি", "সারনাথ", "অজন্তা", "এলোরা"],
      optionsEn: ["Sanchi", "Sarnath", "Ajanta", "Ellora"],
      answer: 1,
      explanationBn: "জাতীয় প্রতীক সারনাথের অশোকস্তম্ভের সিংহশীর্ষ থেকে নেওয়া হয়েছে।",
      explanationEn: "The national emblem is adapted from the Lion Capital of Ashoka at Sarnath."
    },
    {
      id: "gk-new-435",
      difficulty: "easy",
      bn: "ভারতের স্বাধীনতা দিবস কবে পালিত হয়?",
      en: "When is India's Independence Day celebrated?",
      optionsBn: ["২৬ জানুয়ারি", "১৫ আগস্ট", "২ অক্টোবর", "১৪ নভেম্বর"],
      optionsEn: ["26 January", "15 August", "2 October", "14 November"],
      answer: 1,
      explanationBn: "প্রতি বছর ১৫ আগস্ট ভারতের স্বাধীনতা দিবস পালিত হয়।",
      explanationEn: "India celebrates Independence Day on 15 August every year."
    },
    {
      id: "gk-new-436",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অনুচ্ছেদে অর্থবিলের সংজ্ঞা দেওয়া হয়েছে?",
      en: "Which Article defines a Money Bill in the Indian Constitution?",
      optionsBn: ["অনুচ্ছেদ ১০৮", "অনুচ্ছেদ ১১০", "অনুচ্ছেদ ১১২", "অনুচ্ছেদ ১২৩"],
      optionsEn: ["Article 108", "Article 110", "Article 112", "Article 123"],
      answer: 1,
      explanationBn: "অনুচ্ছেদ ১১০-তে অর্থবিলের সংজ্ঞা দেওয়া হয়েছে।",
      explanationEn: "Article 110 defines a Money Bill."
    },
    {
      id: "gk-new-437",
      difficulty: "medium",
      bn: "ভারতের কোন রাজ্যকে 'ঈশ্বরের নিজের দেশ' বলা হয়?",
      en: "Which Indian state is popularly called God's Own Country?",
      optionsBn: ["গোয়া", "কেরালা", "সিকিম", "মণিপুর"],
      optionsEn: ["Goa", "Kerala", "Sikkim", "Manipur"],
      answer: 1,
      explanationBn: "কেরালার পর্যটন প্রচারে 'God's Own Country' পরিচিতিটি ব্যবহৃত হয়।",
      explanationEn: "God's Own Country is a popular tourism slogan associated with Kerala."
    },
    {
      id: "gk-new-438",
      difficulty: "easy",
      bn: "মানবদেহে রক্তের লাল রংয়ের জন্য কোন পদার্থ দায়ী?",
      en: "Which substance gives blood its red colour?",
      optionsBn: ["ক্লোরোফিল", "হিমোগ্লোবিন", "ইনসুলিন", "ক্যালসিয়াম"],
      optionsEn: ["Chlorophyll", "Haemoglobin", "Insulin", "Calcium"],
      answer: 1,
      explanationBn: "লোহাযুক্ত হিমোগ্লোবিন রক্তকে লাল রং দেয়।",
      explanationEn: "Iron-containing haemoglobin gives blood its red colour."
    },
    {
      id: "gk-new-439",
      difficulty: "medium",
      bn: "ভারতের প্রথম ভারতীয় গভর্নর-জেনারেল কে ছিলেন?",
      en: "Who was the first Indian Governor-General of India?",
      optionsBn: ["জওহরলাল নেহরু", "ড. রাজেন্দ্র প্রসাদ", "সি. রাজাগোপালাচারী", "সর্দার প্যাটেল"],
      optionsEn: ["Jawaharlal Nehru", "Dr. Rajendra Prasad", "C. Rajagopalachari", "Sardar Patel"],
      answer: 2,
      explanationBn: "সি. রাজাগোপালাচারী ছিলেন স্বাধীন ভারতের প্রথম ও একমাত্র ভারতীয় গভর্নর-জেনারেল।",
      explanationEn: "C. Rajagopalachari was the first and only Indian Governor-General of independent India."
    },
    {
      id: "gk-new-440",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অনুচ্ছেদে সুপ্রিম কোর্টের রিট জারির ক্ষমতা রয়েছে?",
      en: "Which Article gives the Supreme Court power to issue writs?",
      optionsBn: ["অনুচ্ছেদ ৩২", "অনুচ্ছেদ ২২৬", "অনুচ্ছেদ ১৩৬", "অনুচ্ছেদ ১৪৩"],
      optionsEn: ["Article 32", "Article 226", "Article 136", "Article 143"],
      answer: 0,
      explanationBn: "অনুচ্ছেদ ৩২ অনুযায়ী সুপ্রিম কোর্ট মৌলিক অধিকার কার্যকর করতে রিট জারি করতে পারে।",
      explanationEn: "Under Article 32, the Supreme Court can issue writs to enforce Fundamental Rights."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;

  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
(function () {
  const questions = [
    {
      id: "gk-new-441",
      difficulty: "easy",
      bn: "ভারতের জাতীয় পাখি কোনটি?",
      en: "What is the national bird of India?",
      optionsBn: ["টিয়া", "ময়ূর", "কাক", "ঈগল"],
      optionsEn: ["Parrot", "Peacock", "Crow", "Eagle"],
      answer: 1,
      explanationBn: "ময়ূর ভারতের জাতীয় পাখি।",
      explanationEn: "The peacock is the national bird of India."
    },
    {
      id: "gk-new-442",
      difficulty: "medium",
      bn: "ভারতের প্রথম মহিলা রাজ্যপাল কোন রাজ্যের দায়িত্বে ছিলেন?",
      en: "Which state did India's first woman Governor serve?",
      optionsBn: ["বিহার", "উত্তরপ্রদেশ", "পশ্চিমবঙ্গ", "মহারাষ্ট্র"],
      optionsEn: ["Bihar", "Uttar Pradesh", "West Bengal", "Maharashtra"],
      answer: 1,
      explanationBn: "সরোজিনী নাইডু উত্তরপ্রদেশের রাজ্যপাল ছিলেন।",
      explanationEn: "Sarojini Naidu served as Governor of Uttar Pradesh."
    },
    {
      id: "gk-new-443",
      difficulty: "easy",
      bn: "পৃথিবীর বায়ুমণ্ডলে সবচেয়ে বেশি কোন গ্যাস রয়েছে?",
      en: "Which gas is most abundant in Earth's atmosphere?",
      optionsBn: ["অক্সিজেন", "কার্বন ডাই-অক্সাইড", "নাইট্রোজেন", "হাইড্রোজেন"],
      optionsEn: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
      answer: 2,
      explanationBn: "বায়ুমণ্ডলের প্রায় ৭৮ শতাংশ নাইট্রোজেন।",
      explanationEn: "Nitrogen makes up about 78% of Earth's atmosphere."
    },
    {
      id: "gk-new-444",
      difficulty: "medium",
      bn: "ভারতের পরিকল্পনা কমিশনের পরিবর্তে কোন সংস্থা গঠিত হয়?",
      en: "Which organisation replaced India's Planning Commission?",
      optionsBn: ["অর্থ কমিশন", "নীতি আয়োগ", "নির্বাচন কমিশন", "ইউপিএসসি"],
      optionsEn: ["Finance Commission", "NITI Aayog", "Election Commission", "UPSC"],
      answer: 1,
      explanationBn: "২০১৫ সালে পরিকল্পনা কমিশনের পরিবর্তে নীতি আয়োগ গঠিত হয়।",
      explanationEn: "NITI Aayog was established in 2015 to replace the Planning Commission."
    },
    {
      id: "gk-new-445",
      difficulty: "easy",
      bn: "মানবদেহে কয়টি কিডনি সাধারণত থাকে?",
      en: "How many kidneys does a human normally have?",
      optionsBn: ["একটি", "দুটি", "তিনটি", "চারটি"],
      optionsEn: ["One", "Two", "Three", "Four"],
      answer: 1,
      explanationBn: "মানুষের শরীরে সাধারণত দুটি কিডনি থাকে।",
      explanationEn: "A human normally has two kidneys."
    },
    {
      id: "gk-new-446",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অনুচ্ছেদে রাজ্যসভার গঠনের কথা বলা হয়েছে?",
      en: "Which Article deals with the composition of the Rajya Sabha?",
      optionsBn: ["অনুচ্ছেদ ৭৯", "অনুচ্ছেদ ৮০", "অনুচ্ছেদ ৮১", "অনুচ্ছেদ ৮৩"],
      optionsEn: ["Article 79", "Article 80", "Article 81", "Article 83"],
      answer: 1,
      explanationBn: "অনুচ্ছেদ ৮০-তে রাজ্যসভার গঠন ও সদস্যসংখ্যার বিধান রয়েছে।",
      explanationEn: "Article 80 deals with the composition of the Rajya Sabha."
    },
    {
      id: "gk-new-447",
      difficulty: "medium",
      bn: "ভারতের কোন রাজ্যে চিলিকা হ্রদ অবস্থিত?",
      en: "In which Indian state is Chilika Lake located?",
      optionsBn: ["ওড়িশা", "কেরালা", "গুজরাট", "আসাম"],
      optionsEn: ["Odisha", "Kerala", "Gujarat", "Assam"],
      answer: 0,
      explanationBn: "চিলিকা হ্রদ ওড়িশার উপকূলে অবস্থিত।",
      explanationEn: "Chilika Lake is located on the coast of Odisha."
    },
    {
      id: "gk-new-448",
      difficulty: "easy",
      bn: "কোন যন্ত্র দিয়ে তাপমাত্রা মাপা হয়?",
      en: "Which instrument is used to measure temperature?",
      optionsBn: ["ব্যারোমিটার", "থার্মোমিটার", "অ্যানিমোমিটার", "হাইগ্রোমিটার"],
      optionsEn: ["Barometer", "Thermometer", "Anemometer", "Hygrometer"],
      answer: 1,
      explanationBn: "থার্মোমিটার দিয়ে তাপমাত্রা মাপা হয়।",
      explanationEn: "A thermometer is used to measure temperature."
    },
    {
      id: "gk-new-449",
      difficulty: "medium",
      bn: "ভারতের প্রথম পারমাণবিক পরীক্ষা কোন স্থানে হয়েছিল?",
      en: "Where was India's first nuclear test conducted?",
      optionsBn: ["শ্রীহরিকোটা", "পোখরান", "তারাপুর", "কল্পাক্কম"],
      optionsEn: ["Sriharikota", "Pokhran", "Tarapur", "Kalpakkam"],
      answer: 1,
      explanationBn: "১৯৭৪ সালে রাজস্থানের পোখরানে ভারতের প্রথম পারমাণবিক পরীক্ষা হয়েছিল।",
      explanationEn: "India's first nuclear test was conducted at Pokhran, Rajasthan, in 1974."
    },
    {
      id: "gk-new-450",
      difficulty: "easy",
      bn: "বাংলা নববর্ষ সাধারণত কোন তারিখে পালিত হয়?",
      en: "On which date is Bengali New Year generally celebrated?",
      optionsBn: ["১ জানুয়ারি", "১৪ এপ্রিল", "১৫ আগস্ট", "২৫ ডিসেম্বর"],
      optionsEn: ["1 January", "14 April", "15 August", "25 December"],
      answer: 1,
      explanationBn: "বাংলাদেশে পহেলা বৈশাখ ১৪ এপ্রিল পালিত হয়; পশ্চিমবঙ্গে প্রচলিত পঞ্জিকা অনুযায়ী তারিখে পার্থক্য হতে পারে।",
      explanationEn: "Pohela Boishakh is celebrated on 14 April in Bangladesh; the date can differ in West Bengal according to the traditional calendar."
    },
    {
      id: "gk-new-451",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অনুচ্ছেদে সুপ্রিম কোর্টের বিশেষ অনুমতিতে আপিলের বিধান রয়েছে?",
      en: "Which Article provides for special leave to appeal to the Supreme Court?",
      optionsBn: ["অনুচ্ছেদ ১৩১", "অনুচ্ছেদ ১৩৬", "অনুচ্ছেদ ১৪৩", "অনুচ্ছেদ ২২৬"],
      optionsEn: ["Article 131", "Article 136", "Article 143", "Article 226"],
      answer: 1,
      explanationBn: "অনুচ্ছেদ ১৩৬ সুপ্রিম কোর্টকে বিশেষ অনুমতিতে আপিল গ্রহণের ক্ষমতা দেয়।",
      explanationEn: "Article 136 gives the Supreme Court power to grant special leave to appeal."
    },
    {
      id: "gk-new-452",
      difficulty: "medium",
      bn: "কোন ধাতু সাধারণ তাপমাত্রায় তরল অবস্থায় থাকে?",
      en: "Which metal is liquid at ordinary room temperature?",
      optionsBn: ["লোহা", "পারদ", "তামা", "অ্যালুমিনিয়াম"],
      optionsEn: ["Iron", "Mercury", "Copper", "Aluminium"],
      answer: 1,
      explanationBn: "পারদ সাধারণ ঘরের তাপমাত্রায় তরল ধাতু।",
      explanationEn: "Mercury is a metal that is liquid at ordinary room temperature."
    },
    {
      id: "gk-new-453",
      difficulty: "easy",
      bn: "ভারতের প্রজাতন্ত্র দিবস কবে পালিত হয়?",
      en: "When is Republic Day celebrated in India?",
      optionsBn: ["১৫ আগস্ট", "২৬ জানুয়ারি", "২ অক্টোবর", "১৪ নভেম্বর"],
      optionsEn: ["15 August", "26 January", "2 October", "14 November"],
      answer: 1,
      explanationBn: "প্রতি বছর ২৬ জানুয়ারি ভারতের প্রজাতন্ত্র দিবস পালিত হয়।",
      explanationEn: "India celebrates Republic Day on 26 January every year."
    },
    {
      id: "gk-new-454",
      difficulty: "medium",
      bn: "ভারতের কোন রাজ্য একশৃঙ্গ গণ্ডারের জন্য বিখ্যাত?",
      en: "Which Indian state is famous for the one-horned rhinoceros?",
      optionsBn: ["আসাম", "পাঞ্জাব", "গোয়া", "হরিয়ানা"],
      optionsEn: ["Assam", "Punjab", "Goa", "Haryana"],
      answer: 0,
      explanationBn: "আসামের কাজিরাঙা জাতীয় উদ্যান একশৃঙ্গ গণ্ডারের জন্য বিখ্যাত।",
      explanationEn: "Assam's Kaziranga National Park is famous for the one-horned rhinoceros."
    },
    {
      id: "gk-new-455",
      difficulty: "easy",
      bn: "মানুষের শরীরে হাড়ের সংখ্যা সাধারণত কত?",
      en: "How many bones are there in a typical adult human body?",
      optionsBn: ["১০৬", "২০৬", "৩০৬", "৪০৬"],
      optionsEn: ["106", "206", "306", "406"],
      answer: 1,
      explanationBn: "একজন প্রাপ্তবয়স্ক মানুষের শরীরে সাধারণত ২০৬টি হাড় থাকে।",
      explanationEn: "A typical adult human body has 206 bones."
    },
    {
      id: "gk-new-456",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অনুচ্ছেদে রাজ্য পাবলিক সার্ভিস কমিশনের উল্লেখ রয়েছে?",
      en: "Which Article provides for State Public Service Commissions?",
      optionsBn: ["অনুচ্ছেদ ৩১৫", "অনুচ্ছেদ ৩২০", "অনুচ্ছেদ ৩২৪", "অনুচ্ছেদ ৩৩৮"],
      optionsEn: ["Article 315", "Article 320", "Article 324", "Article 338"],
      answer: 0,
      explanationBn: "অনুচ্ছেদ ৩১৫-তে কেন্দ্র ও রাজ্যের পাবলিক সার্ভিস কমিশনের বিধান রয়েছে।",
      explanationEn: "Article 315 provides for Public Service Commissions for the Union and the states."
    },
    {
      id: "gk-new-457",
      difficulty: "medium",
      bn: "ভারতের কোন শহরকে 'নবাবদের শহর' বলা হয়?",
      en: "Which Indian city is popularly known as the City of Nawabs?",
      optionsBn: ["লখনউ", "জয়পুর", "পাটনা", "ভোপাল"],
      optionsEn: ["Lucknow", "Jaipur", "Patna", "Bhopal"],
      answer: 0,
      explanationBn: "লখনউ নবাবি সংস্কৃতি ও ঐতিহ্যের জন্য পরিচিত।",
      explanationEn: "Lucknow is known for its Nawabi culture and heritage."
    },
    {
      id: "gk-new-458",
      difficulty: "easy",
      bn: "পৃথিবী সূর্যকে একবার প্রদক্ষিণ করতে প্রায় কত সময় নেয়?",
      en: "Approximately how long does Earth take to orbit the Sun once?",
      optionsBn: ["২৪ ঘণ্টা", "৩০ দিন", "৩৬৫ দিন", "১০০ দিন"],
      optionsEn: ["24 hours", "30 days", "365 days", "100 days"],
      answer: 2,
      explanationBn: "পৃথিবী সূর্যকে একবার প্রদক্ষিণ করতে প্রায় ৩৬৫ দিন ৬ ঘণ্টা সময় নেয়।",
      explanationEn: "Earth takes about 365 days and 6 hours to orbit the Sun once."
    },
    {
      id: "gk-new-459",
      difficulty: "medium",
      bn: "ভারতের প্রথম মহিলা রাষ্ট্রপতি কোন সালে নির্বাচিত হন?",
      en: "In which year was India's first woman President elected?",
      optionsBn: ["১৯৯৭", "২০০২", "২০০৭", "২০১২"],
      optionsEn: ["1997", "2002", "2007", "2012"],
      answer: 2,
      explanationBn: "প্রতিভা পাটিল ২০০৭ সালে ভারতের রাষ্ট্রপতি নির্বাচিত হন।",
      explanationEn: "Pratibha Patil was elected President of India in 2007."
    },
    {
      id: "gk-new-460",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অনুচ্ছেদে জাতীয় জরুরি অবস্থার বিধান রয়েছে?",
      en: "Which Article provides for a National Emergency in India?",
      optionsBn: ["অনুচ্ছেদ ৩৫২", "অনুচ্ছেদ ৩৫৬", "অনুচ্ছেদ ৩৬০", "অনুচ্ছেদ ৩৬৮"],
      optionsEn: ["Article 352", "Article 356", "Article 360", "Article 368"],
      answer: 0,
      explanationBn: "অনুচ্ছেদ ৩৫২-তে জাতীয় জরুরি অবস্থার বিধান রয়েছে।",
      explanationEn: "Article 352 provides for a National Emergency."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;

  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
(function () {
  const questions = [
    {
      id: "gk-new-461",
      difficulty: "easy",
      bn: "ভারতের জাতীয় ফুল কোনটি?",
      en: "What is the national flower of India?",
      optionsBn: ["গোলাপ", "পদ্ম", "জবা", "সূর্যমুখী"],
      optionsEn: ["Rose", "Lotus", "Hibiscus", "Sunflower"],
      answer: 1,
      explanationBn: "পদ্ম ভারতের জাতীয় ফুল।",
      explanationEn: "The lotus is the national flower of India."
    },
    {
      id: "gk-new-462",
      difficulty: "medium",
      bn: "ভারতের প্রথম উপ-রাষ্ট্রপতি কে ছিলেন?",
      en: "Who was the first Vice President of India?",
      optionsBn: ["ড. রাজেন্দ্র প্রসাদ", "ড. সর্বপল্লী রাধাকৃষ্ণন", "জাকির হুসেন", "ভি. ভি. গিরি"],
      optionsEn: ["Dr. Rajendra Prasad", "Dr. Sarvepalli Radhakrishnan", "Zakir Husain", "V. V. Giri"],
      answer: 1,
      explanationBn: "ড. সর্বপল্লী রাধাকৃষ্ণন ছিলেন ভারতের প্রথম উপ-রাষ্ট্রপতি।",
      explanationEn: "Dr. Sarvepalli Radhakrishnan was India's first Vice President."
    },
    {
      id: "gk-new-463",
      difficulty: "easy",
      bn: "কোন প্রাণীকে মরুভূমির জাহাজ বলা হয়?",
      en: "Which animal is called the Ship of the Desert?",
      optionsBn: ["ঘোড়া", "উট", "হাতি", "গাধা"],
      optionsEn: ["Horse", "Camel", "Elephant", "Donkey"],
      answer: 1,
      explanationBn: "উট মরুভূমিতে চলাচলের উপযোগী হওয়ায় একে মরুভূমির জাহাজ বলা হয়।",
      explanationEn: "The camel is called the Ship of the Desert because it is adapted to desert travel."
    },
    {
      id: "gk-new-464",
      difficulty: "medium",
      bn: "ভারতের কোন রাজ্যে হর্নবিল উৎসব পালিত হয়?",
      en: "In which Indian state is the Hornbill Festival celebrated?",
      optionsBn: ["মণিপুর", "নাগাল্যান্ড", "মিজোরাম", "ত্রিপুরা"],
      optionsEn: ["Manipur", "Nagaland", "Mizoram", "Tripura"],
      answer: 1,
      explanationBn: "নাগাল্যান্ডে প্রতি বছর হর্নবিল উৎসব পালিত হয়।",
      explanationEn: "The Hornbill Festival is celebrated annually in Nagaland."
    },
    {
      id: "gk-new-465",
      difficulty: "easy",
      bn: "পানির স্ফুটনাঙ্ক সমুদ্রপৃষ্ঠে প্রায় কত?",
      en: "What is the approximate boiling point of water at sea level?",
      optionsBn: ["৫০°C", "৭৫°C", "১০০°C", "১৫০°C"],
      optionsEn: ["50°C", "75°C", "100°C", "150°C"],
      answer: 2,
      explanationBn: "স্বাভাবিক বায়ুচাপে পানি প্রায় ১০০°C তাপমাত্রায় ফুটে।",
      explanationEn: "At normal atmospheric pressure, water boils at about 100°C."
    },
    {
      id: "gk-new-466",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অনুচ্ছেদে কেন্দ্রীয় মন্ত্রিপরিষদের রাষ্ট্রপতিকে সাহায্য ও পরামর্শ দেওয়ার কথা বলা হয়েছে?",
      en: "Which Article provides for the Council of Ministers to aid and advise the President?",
      optionsBn: ["অনুচ্ছেদ ৭৪", "অনুচ্ছেদ ৭৫", "অনুচ্ছেদ ৭৮", "অনুচ্ছেদ ৮০"],
      optionsEn: ["Article 74", "Article 75", "Article 78", "Article 80"],
      answer: 0,
      explanationBn: "অনুচ্ছেদ ৭৪-তে রাষ্ট্রপতিকে সাহায্য ও পরামর্শ দেওয়ার জন্য মন্ত্রিপরিষদের বিধান রয়েছে।",
      explanationEn: "Article 74 provides for a Council of Ministers to aid and advise the President."
    },
    {
      id: "gk-new-467",
      difficulty: "medium",
      bn: "ভারতের কোন নদী পশ্চিম দিকে প্রবাহিত হয়ে আরব সাগরে পড়ে?",
      en: "Which Indian river flows westward into the Arabian Sea?",
      optionsBn: ["গঙ্গা", "যমুনা", "নর্মদা", "গোদাবরী"],
      optionsEn: ["Ganga", "Yamuna", "Narmada", "Godavari"],
      answer: 2,
      explanationBn: "নর্মদা নদী পশ্চিম দিকে প্রবাহিত হয়ে আরব সাগরে পড়ে।",
      explanationEn: "The Narmada flows westward and empties into the Arabian Sea."
    },
    {
      id: "gk-new-468",
      difficulty: "easy",
      bn: "কম্পিউটারে ছবি ও লেখা দেখানোর জন্য কোন যন্ত্র ব্যবহার করা হয়?",
      en: "Which device displays images and text from a computer?",
      optionsBn: ["কীবোর্ড", "মনিটর", "মাউস", "স্ক্যানার"],
      optionsEn: ["Keyboard", "Monitor", "Mouse", "Scanner"],
      answer: 1,
      explanationBn: "মনিটর কম্পিউটারের দৃশ্যমান আউটপুট দেখায়।",
      explanationEn: "A monitor displays the visual output of a computer."
    },
    {
      id: "gk-new-469",
      difficulty: "medium",
      bn: "ভারতের কোন শহরে গেটওয়ে অফ ইন্ডিয়া অবস্থিত?",
      en: "In which city is the Gateway of India located?",
      optionsBn: ["দিল্লি", "মুম্বাই", "কলকাতা", "চেন্নাই"],
      optionsEn: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
      answer: 1,
      explanationBn: "গেটওয়ে অফ ইন্ডিয়া মহারাষ্ট্রের মুম্বাই শহরে অবস্থিত।",
      explanationEn: "The Gateway of India is located in Mumbai, Maharashtra."
    },
    {
      id: "gk-new-470",
      difficulty: "easy",
      bn: "মানুষের রক্তে অক্সিজেন বহন করে কোন উপাদান?",
      en: "Which component of blood carries oxygen?",
      optionsBn: ["প্লেটলেট", "হিমোগ্লোবিন", "প্লাজমা", "শ্বেত রক্তকণিকা"],
      optionsEn: ["Platelets", "Haemoglobin", "Plasma", "White blood cells"],
      answer: 1,
      explanationBn: "লোহিত রক্তকণিকার হিমোগ্লোবিন অক্সিজেন বহন করে।",
      explanationEn: "Haemoglobin in red blood cells carries oxygen."
    },
    {
      id: "gk-new-471",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অনুচ্ছেদে পঞ্চায়েত ব্যবস্থা সম্পর্কিত নির্দেশ রয়েছে?",
      en: "Which Article directs the state to organise village panchayats?",
      optionsBn: ["অনুচ্ছেদ ৪০", "অনুচ্ছেদ ৪৪", "অনুচ্ছেদ ৪৮", "অনুচ্ছেদ ৫১"],
      optionsEn: ["Article 40", "Article 44", "Article 48", "Article 51"],
      answer: 0,
      explanationBn: "অনুচ্ছেদ ৪০ গ্রাম পঞ্চায়েত সংগঠনের নির্দেশ দেয়।",
      explanationEn: "Article 40 directs the state to organise village panchayats."
    },
    {
      id: "gk-new-472",
      difficulty: "medium",
      bn: "ভারতের কোন রাজ্যকে সূর্যোদয়ের রাজ্য বলা হয়?",
      en: "Which Indian state is popularly called the Land of the Rising Sun?",
      optionsBn: ["অসম", "অরুণাচল প্রদেশ", "সিকিম", "মেঘালয়"],
      optionsEn: ["Assam", "Arunachal Pradesh", "Sikkim", "Meghalaya"],
      answer: 1,
      explanationBn: "ভারতের পূর্ব প্রান্তে অবস্থিত অরুণাচল প্রদেশে দেশের প্রথম দিকের সূর্যোদয় দেখা যায়।",
      explanationEn: "Arunachal Pradesh, in India's far east, is among the first places in the country to see sunrise."
    },
    {
      id: "gk-new-473",
      difficulty: "easy",
      bn: "উদ্ভিদের সবুজ রঙের জন্য কোন রঞ্জক পদার্থ দায়ী?",
      en: "Which pigment gives plants their green colour?",
      optionsBn: ["হিমোগ্লোবিন", "মেলানিন", "ক্লোরোফিল", "ক্যারোটিন"],
      optionsEn: ["Haemoglobin", "Melanin", "Chlorophyll", "Carotene"],
      answer: 2,
      explanationBn: "ক্লোরোফিল উদ্ভিদের সবুজ রঙের জন্য দায়ী এবং সালোকসংশ্লেষে সাহায্য করে।",
      explanationEn: "Chlorophyll gives plants their green colour and helps in photosynthesis."
    },
    {
      id: "gk-new-474",
      difficulty: "medium",
      bn: "ভারতের প্রথম মহিলা আইএএস কর্মকর্তা কে ছিলেন?",
      en: "Who was the first woman IAS officer of India?",
      optionsBn: ["কিরণ বেদী", "অন্না রাজম মালহোত্রা", "মীরা কুমার", "ইলা ভট্ট"],
      optionsEn: ["Kiran Bedi", "Anna Rajam Malhotra", "Meira Kumar", "Ela Bhatt"],
      answer: 1,
      explanationBn: "অন্না রাজম মালহোত্রা ১৯৫১ সালে IAS-এ যোগ দেন এবং প্রথম মহিলা IAS কর্মকর্তা হিসেবে পরিচিত।",
      explanationEn: "Anna Rajam Malhotra joined the IAS in 1951 and is recognised as its first woman officer."
    },
    {
      id: "gk-new-475",
      difficulty: "easy",
      bn: "একটি অধিবর্ষে কত দিন থাকে?",
      en: "How many days are there in a leap year?",
      optionsBn: ["৩৬৪", "৩৬৫", "৩৬৬", "৩৬৭"],
      optionsEn: ["364", "365", "366", "367"],
      answer: 2,
      explanationBn: "অধিবর্ষে ৩৬৬ দিন থাকে।",
      explanationEn: "A leap year has 366 days."
    },
    {
      id: "gk-new-476",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অনুচ্ছেদে সুপ্রিম কোর্টের রায় পুনর্বিবেচনার ক্ষমতা রয়েছে?",
      en: "Which Article gives the Supreme Court power to review its judgments?",
      optionsBn: ["অনুচ্ছেদ ১৩৭", "অনুচ্ছেদ ১৪১", "অনুচ্ছেদ ১৪৩", "অনুচ্ছেদ ১৪৫"],
      optionsEn: ["Article 137", "Article 141", "Article 143", "Article 145"],
      answer: 0,
      explanationBn: "অনুচ্ছেদ ১৩৭ অনুযায়ী সুপ্রিম কোর্ট নিজের রায় বা আদেশ পুনর্বিবেচনা করতে পারে।",
      explanationEn: "Article 137 empowers the Supreme Court to review its judgments or orders."
    },
    {
      id: "gk-new-477",
      difficulty: "medium",
      bn: "ভারতের কোন শহরকে ভারতের ম্যানচেস্টার বলা হয়?",
      en: "Which Indian city is often called the Manchester of India?",
      optionsBn: ["আহমেদাবাদ", "মুম্বাই", "কানপুর", "সুরাট"],
      optionsEn: ["Ahmedabad", "Mumbai", "Kanpur", "Surat"],
      answer: 0,
      explanationBn: "আহমেদাবাদ তার ঐতিহাসিক বস্ত্রশিল্পের জন্য এই নামে পরিচিত।",
      explanationEn: "Ahmedabad is known by this name because of its historic textile industry."
    },
    {
      id: "gk-new-478",
      difficulty: "easy",
      bn: "পৃথিবীর সবচেয়ে কাছের নক্ষত্র কোনটি?",
      en: "What is the nearest star to Earth?",
      optionsBn: ["সিরিয়াস", "সূর্য", "প্রক্সিমা সেন্টরি", "ধ্রুবতারা"],
      optionsEn: ["Sirius", "The Sun", "Proxima Centauri", "Polaris"],
      answer: 1,
      explanationBn: "সূর্য পৃথিবীর সবচেয়ে কাছের নক্ষত্র।",
      explanationEn: "The Sun is the nearest star to Earth."
    },
    {
      id: "gk-new-479",
      difficulty: "medium",
      bn: "ভারতের কোন রাজ্যে জিম করবেট জাতীয় উদ্যান অবস্থিত?",
      en: "In which Indian state is Jim Corbett National Park located?",
      optionsBn: ["হিমাচল প্রদেশ", "উত্তরাখণ্ড", "উত্তরপ্রদেশ", "রাজস্থান"],
      optionsEn: ["Himachal Pradesh", "Uttarakhand", "Uttar Pradesh", "Rajasthan"],
      answer: 1,
      explanationBn: "জিম করবেট জাতীয় উদ্যান উত্তরাখণ্ডে অবস্থিত।",
      explanationEn: "Jim Corbett National Park is located in Uttarakhand."
    },
    {
      id: "gk-new-480",
      difficulty: "hard",
      bn: "ভারতের সংবিধানের কোন অনুচ্ছেদে রাষ্ট্রপতির ক্ষমা প্রদানের ক্ষমতা রয়েছে?",
      en: "Which Article gives the President of India the power to grant pardons?",
      optionsBn: ["অনুচ্ছেদ ৭২", "অনুচ্ছেদ ৭৪", "অনুচ্ছেদ ৭৬", "অনুচ্ছেদ ৭৮"],
      optionsEn: ["Article 72", "Article 74", "Article 76", "Article 78"],
      answer: 0,
      explanationBn: "অনুচ্ছেদ ৭২ রাষ্ট্রপতিকে নির্দিষ্ট ক্ষেত্রে ক্ষমা, দণ্ড লাঘব বা স্থগিত করার ক্ষমতা দেয়।",
      explanationEn: "Article 72 gives the President powers to grant pardons, reprieves, respites or remissions in specified cases."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;

  questions.forEach(function (q) {
    if (!data.some(function (item) { return item.id === q.id; })) {
      data.push(q);
    }
  });
})();
(function () {
  const questions = [
    {
      id: "gk-new-481",
      difficulty: "easy",
      bn: "ভারতের জাতীয় পশু কোনটি?",
      en: "What is the national animal of India?",
      optionsBn: ["সিংহ", "বাঘ", "হাতি", "হরিণ"],
      optionsEn: ["Lion", "Tiger", "Elephant", "Deer"],
      answer: 1,
      explanationBn: "বাঘ ভারতের জাতীয় পশু।",
      explanationEn: "The tiger is the national animal of India."
    },
    {
      id: "gk-new-482",
      difficulty: "medium",
      bn: "ভারতের প্রথম মহিলা রাষ্ট্রপতি কে ছিলেন?",
      en: "Who was the first woman President of India?",
      optionsBn: ["ইন্দিরা গান্ধী", "প্রতিভা পাটিল", "দ্রৌপদী মুর্মু", "সরোজিনী নাইডু"],
      optionsEn: ["Indira Gandhi", "Pratibha Patil", "Droupadi Murmu", "Sarojini Naidu"],
      answer: 1,
      explanationBn: "প্রতিভা পাটিল ভারতের প্রথম মহিলা রাষ্ট্রপতি ছিলেন।",
      explanationEn: "Pratibha Patil was India's first woman President."
    },
    {
      id: "gk-new-483",
      difficulty: "easy",
      bn: "পৃথিবীর বৃহত্তম মহাসাগর কোনটি?",
      en: "Which is the largest ocean on Earth?",
      optionsBn: ["আটলান্টিক", "ভারত মহাসাগর", "প্রশান্ত মহাসাগর", "আর্কটিক"],
      optionsEn: ["Atlantic", "Indian Ocean", "Pacific Ocean", "Arctic"],
      answer: 2,
      explanationBn: "প্রশান্ত মহাসাগর পৃথিবীর বৃহত্তম মহাসাগর।",
      explanationEn: "The Pacific Ocean is the largest ocean on Earth."
    },
    {
      id: "gk-new-484",
      difficulty: "medium",
      bn: "ভারতের সংবিধান কবে গৃহীত হয়েছিল?",
      en: "When was the Constitution of India adopted?",
      optionsBn: ["১৫ আগস্ট ১৯৪৭", "২৬ নভেম্বর ১৯৪৯", "২৬ জানুয়ারি ১৯৫০", "২ অক্টোবর ১৯৫০"],
      optionsEn: ["15 August 1947", "26 November 1949", "26 January 1950", "2 October 1950"],
      answer: 1,
      explanationBn: "২৬ নভেম্বর ১৯৪৯ সালে সংবিধান গৃহীত হয়।",
      explanationEn: "The Constitution was adopted on 26 November 1949."
    },
    {
      id: "gk-new-485",
      difficulty: "easy",
      bn: "মানুষের শরীরে রক্ত পাম্প করে কোন অঙ্গ?",
      en: "Which organ pumps blood in the human body?",
      optionsBn: ["ফুসফুস", "মস্তিষ্ক", "হৃদপিণ্ড", "কিডনি"],
      optionsEn: ["Lungs", "Brain", "Heart", "Kidney"],
      answer: 2,
      explanationBn: "হৃদপিণ্ড সারা শরীরে রক্ত পাম্প করে।",
      explanationEn: "The heart pumps blood throughout the body."
    },
    {
      id: "gk-new-486",
      difficulty: "medium",
      bn: "পশ্চিমবঙ্গের সর্বোচ্চ শৃঙ্গ কোনটি?",
      en: "Which is the highest peak in West Bengal?",
      optionsBn: ["সান্দাকফু", "টাইগার হিল", "ফালুট", "অজয় হিল"],
      optionsEn: ["Sandakphu", "Tiger Hill", "Phalut", "Ajay Hill"],
      answer: 0,
      explanationBn: "সান্দাকফু পশ্চিমবঙ্গের সর্বোচ্চ শৃঙ্গ।",
      explanationEn: "Sandakphu is the highest peak in West Bengal."
    },
    {
      id: "gk-new-487",
      difficulty: "easy",
      bn: "কম্পিউটারের মস্তিষ্ক বলা হয় কাকে?",
      en: "What is called the brain of a computer?",
      optionsBn: ["মনিটর", "CPU", "কীবোর্ড", "মাউস"],
      optionsEn: ["Monitor", "CPU", "Keyboard", "Mouse"],
      answer: 1,
      explanationBn: "CPU কম্পিউটারের প্রধান প্রক্রিয়াকরণ অংশ।",
      explanationEn: "The CPU is the main processing unit of a computer."
    },
    {
      id: "gk-new-488",
      difficulty: "medium",
      bn: "ভারতের প্রথম উপগ্রহের নাম কী?",
      en: "What was the name of India's first satellite?",
      optionsBn: ["ভাস্কর", "রোহিণী", "আর্যভট্ট", "ইনস্যাট-১"],
      optionsEn: ["Bhaskara", "Rohini", "Aryabhata", "INSAT-1"],
      answer: 2,
      explanationBn: "আর্যভট্ট ছিল ভারতের প্রথম উপগ্রহ।",
      explanationEn: "Aryabhata was India's first satellite."
    },
    {
      id: "gk-new-489",
      difficulty: "easy",
      bn: "জাপানের মুদ্রার নাম কী?",
      en: "What is the currency of Japan?",
      optionsBn: ["ইউয়ান", "ইয়েন", "ওন", "ডলার"],
      optionsEn: ["Yuan", "Yen", "Won", "Dollar"],
      answer: 1,
      explanationBn: "জাপানের মুদ্রা ইয়েন।",
      explanationEn: "The currency of Japan is the yen."
    },
    {
      id: "gk-new-490",
      difficulty: "medium",
      bn: "ভারতের কোন রাজ্যকে 'মশলার বাগান' বলা হয়?",
      en: "Which Indian state is known as the 'Spice Garden of India'?",
      optionsBn: ["পাঞ্জাব", "কেরালা", "গুজরাট", "বিহার"],
      optionsEn: ["Punjab", "Kerala", "Gujarat", "Bihar"],
      answer: 1,
      explanationBn: "কেরালাকে মশলার বাগান বলা হয়।",
      explanationEn: "Kerala is popularly known as the Spice Garden of India."
    },
    {
      id: "gk-new-491",
      difficulty: "easy",
      bn: "উদ্ভিদ খাদ্য তৈরির সময় কোন গ্যাস গ্রহণ করে?",
      en: "Which gas do plants absorb during photosynthesis?",
      optionsBn: ["অক্সিজেন", "নাইট্রোজেন", "কার্বন ডাই-অক্সাইড", "হাইড্রোজেন"],
      optionsEn: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
      answer: 2,
      explanationBn: "সালোকসংশ্লেষের সময় উদ্ভিদ কার্বন ডাই-অক্সাইড গ্রহণ করে।",
      explanationEn: "Plants absorb carbon dioxide during photosynthesis."
    },
    {
      id: "gk-new-492",
      difficulty: "medium",
      bn: "ভারতের জাতীয় বিজ্ঞান দিবস কবে পালিত হয়?",
      en: "When is National Science Day celebrated in India?",
      optionsBn: ["২৮ ফেব্রুয়ারি", "৫ জুন", "১৫ আগস্ট", "১৪ নভেম্বর"],
      optionsEn: ["28 February", "5 June", "15 August", "14 November"],
      answer: 0,
      explanationBn: "সি. ভি. রমনের রামন প্রভাব আবিষ্কারের স্মরণে ২৮ ফেব্রুয়ারি পালিত হয়।",
      explanationEn: "It is observed on 28 February to mark C. V. Raman's discovery of the Raman Effect."
    },
    {
      id: "gk-new-493",
      difficulty: "easy",
      bn: "বিশ্ব পরিবেশ দিবস কবে?",
      en: "When is World Environment Day?",
      optionsBn: ["২২ এপ্রিল", "৫ জুন", "১৬ সেপ্টেম্বর", "১ ডিসেম্বর"],
      optionsEn: ["22 April", "5 June", "16 September", "1 December"],
      answer: 1,
      explanationBn: "প্রতি বছর ৫ জুন বিশ্ব পরিবেশ দিবস পালিত হয়।",
      explanationEn: "World Environment Day is observed every year on 5 June."
    },
    {
      id: "gk-new-494",
      difficulty: "medium",
      bn: "ভারতের প্রথম মহিলা আইপিএস কর্মকর্তা কে ছিলেন?",
      en: "Who was India's first woman IPS officer?",
      optionsBn: ["কিরণ বেদী", "অঞ্জু ভাটিয়া", "মেরি কম", "সুনীতা উইলিয়ামস"],
      optionsEn: ["Kiran Bedi", "Anju Bhatia", "Mary Kom", "Sunita Williams"],
      answer: 0,
      explanationBn: "কিরণ বেদী ভারতের প্রথম মহিলা আইপিএস কর্মকর্তা।",
      explanationEn: "Kiran Bedi was India's first woman IPS officer."
    },
    {
      id: "gk-new-495",
      difficulty: "easy",
      bn: "সৌরজগতের বৃহত্তম গ্রহ কোনটি?",
      en: "Which is the largest planet in the Solar System?",
      optionsBn: ["পৃথিবী", "শনি", "বৃহস্পতি", "মঙ্গল"],
      optionsEn: ["Earth", "Saturn", "Jupiter", "Mars"],
      answer: 2,
      explanationBn: "বৃহস্পতি সৌরজগতের বৃহত্তম গ্রহ।",
      explanationEn: "Jupiter is the largest planet in the Solar System."
    },
    {
      id: "gk-new-496",
      difficulty: "medium",
      bn: "ভারতের সংসদের নিম্নকক্ষ কোনটি?",
      en: "Which is the lower house of the Indian Parliament?",
      optionsBn: ["রাজ্যসভা", "লোকসভা", "বিধানসভা", "বিধান পরিষদ"],
      optionsEn: ["Rajya Sabha", "Lok Sabha", "Legislative Assembly", "Legislative Council"],
      answer: 1,
      explanationBn: "লোকসভা ভারতের সংসদের নিম্নকক্ষ।",
      explanationEn: "The Lok Sabha is the lower house of the Indian Parliament."
    },
    {
      id: "gk-new-497",
      difficulty: "easy",
      bn: "বাংলা ভাষার প্রথম সংবাদপত্র কোনটি?",
      en: "Which is regarded as the first Bengali newspaper?",
      optionsBn: ["সংবাদ প্রভাকর", "সমাচার দর্পণ", "বঙ্গদর্শন", "তত্ত্ববোধিনী পত্রিকা"],
      optionsEn: ["Sambad Prabhakar", "Samachar Darpan", "Bangadarshan", "Tattwabodhini Patrika"],
      answer: 1,
      explanationBn: "সমাচার দর্পণ ১৮১৮ সালে প্রকাশিত হয়েছিল।",
      explanationEn: "Samachar Darpan was published in 1818."
    },
    {
      id: "gk-new-498",
      difficulty: "medium",
      bn: "ভারতের পরিকল্পনা কমিশনের পরিবর্তে কোন প্রতিষ্ঠান গঠিত হয়?",
      en: "Which institution replaced India's Planning Commission?",
      optionsBn: ["অর্থ কমিশন", "নির্বাচন কমিশন", "নীতি আয়োগ", "ইউপিএসসি"],
      optionsEn: ["Finance Commission", "Election Commission", "NITI Aayog", "UPSC"],
      answer: 2,
      explanationBn: "২০১৫ সালে নীতি আয়োগ গঠিত হয়।",
      explanationEn: "NITI Aayog was established in 2015."
    },
    {
      id: "gk-new-499",
      difficulty: "easy",
      bn: "পৃথিবীর প্রাকৃতিক উপগ্রহ কোনটি?",
      en: "What is Earth's natural satellite?",
      optionsBn: ["সূর্য", "চাঁদ", "মঙ্গল", "শুক্র"],
      optionsEn: ["Sun", "Moon", "Mars", "Venus"],
      answer: 1,
      explanationBn: "চাঁদ পৃথিবীর প্রাকৃতিক উপগ্রহ।",
      explanationEn: "The Moon is Earth's natural satellite."
    },
    {
      id: "gk-new-500",
      difficulty: "medium",
      bn: "ভারতের জাতীয় সংগীত 'জন গণ মন'-এর রচয়িতা কে?",
      en: "Who wrote India's national anthem 'Jana Gana Mana'?",
      optionsBn: ["কাজী নজরুল ইসলাম", "বঙ্কিমচন্দ্র চট্টোপাধ্যায়", "রবীন্দ্রনাথ ঠাকুর", "ঈশ্বরচন্দ্র বিদ্যাসাগর"],
      optionsEn: ["Kazi Nazrul Islam", "Bankim Chandra Chatterjee", "Rabindranath Tagore", "Ishwar Chandra Vidyasagar"],
      answer: 2,
      explanationBn: "রবীন্দ্রনাথ ঠাকুর 'জন গণ মন' রচনা করেন।",
      explanationEn: "Rabindranath Tagore wrote 'Jana Gana Mana'."
    }
  ];

  const data = window.CODER_RAJU_QUIZ_DATA.gk;

  questions.forEach(function (q) {
    if (!data.some(function (item) {
      return item.id === q.id;
    })) {
      data.push(q);
    }
  });
})();
