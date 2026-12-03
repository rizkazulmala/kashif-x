export type Word = {
  id: string; arabic: string; latin: string; meaning: string; category: string;
  root?: string; plural?: string; note: string; example?: string; related: string[];
};
export type Relation = { from: string; to: string; type: "root" | "theme" | "meaning"; label: string };

export const words: Word[] = [
  {id:"kitab",arabic:"كِتَابٌ",latin:"kitābun",meaning:"buku",category:"Sekolah",root:"ك ت ب",plural:"كُتُبٌ",note:"Kata benda yang berarti buku. Berasal dari keluarga kata ك ت ب yang berkaitan dengan aktivitas menulis.",example:"هَذَا كِتَابٌ جَدِيدٌ",related:["kataba","yaktubu","katib","maktub","maktab","maktabah","kutub","qiraah"]},
  {id:"kataba",arabic:"كَتَبَ",latin:"kataba",meaning:"telah menulis",category:"Kata kerja",root:"ك ت ب",note:"Fi'il madhi dari akar ك ت ب.",example:"كَتَبَ الطَّالِبُ الدَّرْسَ",related:["kitab","yaktubu","katib","maktub"]},
  {id:"yaktubu",arabic:"يَكْتُبُ",latin:"yaktubu",meaning:"sedang/akan menulis",category:"Kata kerja",root:"ك ت ب",note:"Fi'il mudhari dari كَتَبَ.",example:"يَكْتُبُ أَحْمَدُ الرِّسَالَةَ",related:["kitab","kataba","katib"]},
  {id:"katib",arabic:"كَاتِبٌ",latin:"kātibun",meaning:"penulis",category:"Profesi",root:"ك ت ب",note:"Isim fa'il yang menunjukkan pelaku pekerjaan menulis.",example:"الْكَاتِبُ مَاهِرٌ",related:["kitab","kataba","maktub"]},
  {id:"maktub",arabic:"مَكْتُوبٌ",latin:"maktūbun",meaning:"yang ditulis",category:"Kata benda",root:"ك ت ب",note:"Isim maf'ul dari كَتَبَ.",example:"الْعُنْوَانُ مَكْتُوبٌ هُنَا",related:["kitab","kataba","katib"]},
  {id:"maktab",arabic:"مَكْتَبٌ",latin:"maktabun",meaning:"meja kerja / kantor",category:"Tempat",root:"ك ت ب",note:"Kata yang berkaitan dengan tempat atau sarana menulis dan bekerja.",example:"الْمُدِيرُ فِي الْمَكْتَبِ",related:["kitab","maktabah","kataba"]},
  {id:"maktabah",arabic:"مَكْتَبَةٌ",latin:"maktabatun",meaning:"perpustakaan / toko buku",category:"Tempat",root:"ك ت ب",note:"Makna dapat ditentukan oleh konteks pemakaian.",example:"أَقْرَأُ فِي الْمَكْتَبَةِ",related:["kitab","maktab","qiraah"]},
  {id:"kutub",arabic:"كُتُبٌ",latin:"kutubun",meaning:"buku-buku",category:"Bentuk jamak",root:"ك ت ب",note:"Jamak taksir dari كِتَابٌ.",example:"هَذِهِ كُتُبٌ مُفِيدَةٌ",related:["kitab","maktabah"]},
  {id:"qiraah",arabic:"قِرَاءَةٌ",latin:"qirā'atun",meaning:"kegiatan membaca",category:"Aktivitas",root:"ق ر أ",note:"Masdar dari قَرَأَ.",example:"الْقِرَاءَةُ مُفِيدَةٌ",related:["kitab","qaraa","yaqrau","qari"]},
  {id:"qaraa",arabic:"قَرَأَ",latin:"qara'a",meaning:"telah membaca",category:"Kata kerja",root:"ق ر أ",note:"Fi'il madhi.",example:"قَرَأَ أَحْمَدُ الْكِتَابَ",related:["qiraah","yaqrau","qari"]},
  {id:"yaqrau",arabic:"يَقْرَأُ",latin:"yaqra'u",meaning:"sedang/akan membaca",category:"Kata kerja",root:"ق ر أ",note:"Fi'il mudhari.",example:"يَقْرَأُ الطَّالِبُ الدَّرْسَ",related:["qiraah","qaraa","qari"]},
  {id:"qari",arabic:"قَارِئٌ",latin:"qāri'un",meaning:"pembaca",category:"Orang",root:"ق ر أ",note:"Isim fa'il dari قَرَأَ.",example:"الْقَارِئُ مُجْتَهِدٌ",related:["qiraah","qaraa"]},
  {id:"madrasa",arabic:"مَدْرَسَةٌ",latin:"madrasatun",meaning:"sekolah",category:"Tempat",root:"د ر س",plural:"مَدَارِسُ",note:"Tempat untuk belajar.",example:"أَذْهَبُ إِلَى الْمَدْرَسَةِ",related:["darasa","yadrusu","mudarris","talib","fasl"]},
  {id:"darasa",arabic:"دَرَسَ",latin:"darasa",meaning:"telah belajar",category:"Kata kerja",root:"د ر س",note:"Fi'il madhi.",example:"دَرَسَ الطَّالِبُ اللُّغَةَ",related:["madrasa","yadrusu","mudarris"]},
  {id:"yadrusu",arabic:"يَدْرُسُ",latin:"yadrusu",meaning:"sedang/akan belajar",category:"Kata kerja",root:"د ر س",note:"Fi'il mudhari.",example:"يَدْرُسُ عَلِيٌّ الْعَرَبِيَّةَ",related:["madrasa","darasa","mudarris"]},
  {id:"mudarris",arabic:"مُدَرِّسٌ",latin:"mudarrisun",meaning:"guru laki-laki",category:"Profesi",root:"د ر س",note:"Bentuk isim fa'il dari دَرَّسَ (mengajar).",example:"الْمُدَرِّسُ فِي الْفَصْلِ",related:["madrasa","darasa","talib"]},
  {id:"talib",arabic:"طَالِبٌ",latin:"ṭālibun",meaning:"siswa laki-laki",category:"Orang",plural:"طُلَّابٌ",note:"Orang yang belajar atau menuntut ilmu.",example:"الطَّالِبُ يَقْرَأُ",related:["madrasa","fasl","kitab","mudarris"]},
  {id:"fasl",arabic:"فَصْلٌ",latin:"faṣlun",meaning:"kelas / ruang kelas",category:"Tempat",plural:"فُصُولٌ",note:"Dapat berarti kelas atau musim sesuai konteks.",example:"الطُّلَّابُ فِي الْفَصْلِ",related:["madrasa","talib","mudarris"]},
  {id:"sabbura",arabic:"سَبُّورَةٌ",latin:"sabbūratun",meaning:"papan tulis",category:"Benda",note:"Benda yang digunakan untuk menulis di kelas.",example:"السَّبُّورَةُ نَظِيفَةٌ",related:["madrasa","fasl","qalam"]},
  {id:"qalam",arabic:"قَلَمٌ",latin:"qalamun",meaning:"pena",category:"Benda",plural:"أَقْلَامٌ",note:"Alat untuk menulis.",example:"هَذَا قَلَمٌ",related:["kitab","sabbura","maktab"]},
  {id:"bayt",arabic:"بَيْتٌ",latin:"baytun",meaning:"rumah",category:"Tempat",plural:"بُيُوتٌ",note:"Tempat tinggal.",example:"بَيْتِي كَبِيرٌ",related:["bab","ghurfa","miftah"]},
  {id:"bab",arabic:"بَابٌ",latin:"bābun",meaning:"pintu",category:"Benda",plural:"أَبْوَابٌ",note:"Bagian bangunan untuk keluar masuk.",example:"الْبَابُ مَفْتُوحٌ",related:["bayt","miftah"]},
  {id:"ghurfa",arabic:"غُرْفَةٌ",latin:"ghurfatun",meaning:"ruangan / kamar",category:"Tempat",plural:"غُرَفٌ",note:"Bagian di dalam rumah atau bangunan.",example:"غُرْفَتِي صَغِيرَةٌ",related:["bayt","kursi"]},
  {id:"miftah",arabic:"مِفْتَاحٌ",latin:"miftāḥun",meaning:"kunci",category:"Benda",plural:"مَفَاتِيحُ",note:"Benda untuk membuka atau mengunci.",example:"أَيْنَ الْمِفْتَاحُ؟",related:["bayt","bab"]},
  {id:"kursi",arabic:"كُرْسِيٌّ",latin:"kursiyyun",meaning:"kursi",category:"Benda",plural:"كَرَاسِيُّ",note:"Tempat duduk.",example:"الْكُرْسِيُّ قُرْبَ الْمَكْتَبِ",related:["ghurfa","maktab"]},
  {id:"ayn",arabic:"عَيْنٌ",latin:"'aynun",meaning:"mata; mata air (bergantung konteks)",category:"Tubuh / Alam",plural:"عُيُونٌ",note:"Kata عَيْنٌ memiliki beberapa makna. Konteks kalimat membantu menentukan arti yang dimaksud.",example:"هَذِهِ عَيْنِي / هُنَاكَ عَيْنُ مَاءٍ",related:["water"]},
  {id:"water",arabic:"مَاءٌ",latin:"mā'un",meaning:"air",category:"Alam",note:"Kosakata dasar tentang alam.",example:"أَشْرَبُ الْمَاءَ",related:["ayn","food"]},
  {id:"food",arabic:"طَعَامٌ",latin:"ṭa'āmun",meaning:"makanan",category:"Makanan",note:"Kata umum untuk makanan.",example:"الطَّعَامُ لَذِيذٌ",related:["water","apple","fish"]},
  {id:"apple",arabic:"تُفَّاحَةٌ",latin:"tuffāḥatun",meaning:"apel",category:"Makanan",plural:"تُفَّاحٌ",note:"Nama buah.",example:"أُحِبُّ التُّفَّاحَ",related:["food","water"]},
  {id:"fish",arabic:"سَمَكٌ",latin:"samakun",meaning:"ikan",category:"Makanan",note:"Dapat merujuk pada ikan atau daging ikan.",example:"آكُلُ السَّمَكَ",related:["food","water"]}
];

export const relations: Relation[] = [
  ...["kataba","yaktubu","katib","maktub","maktab","maktabah","kutub"].map(to=>({from:"kitab",to,type:"root" as const,label:"keluarga ك ت ب"})),
  {from:"kitab",to:"qiraah",type:"meaning",label:"berkaitan dengan membaca"},
  {from:"madrasa",to:"darasa",type:"root",label:"keluarga د ر س"},
  {from:"madrasa",to:"yadrusu",type:"root",label:"keluarga د ر س"},
  {from:"madrasa",to:"mudarris",type:"root",label:"keluarga د ر س"},
  {from:"madrasa",to:"talib",type:"theme",label:"lingkungan sekolah"},
  {from:"madrasa",to:"fasl",type:"theme",label:"lingkungan sekolah"},
  {from:"madrasa",to:"sabbura",type:"theme",label:"benda di sekolah"},
  {from:"talib",to:"kitab",type:"theme",label:"aktivitas belajar"},
  {from:"qiraah",to:"qaraa",type:"root",label:"keluarga ق ر أ"},
  {from:"qiraah",to:"yaqrau",type:"root",label:"keluarga ق ر أ"},
  {from:"qiraah",to:"qari",type:"root",label:"keluarga ق ر أ"},
  {from:"bayt",to:"bab",type:"theme",label:"bagian rumah"},
  {from:"bayt",to:"ghurfa",type:"theme",label:"bagian rumah"},
  {from:"bayt",to:"miftah",type:"theme",label:"benda di rumah"},
  {from:"ghurfa",to:"kursi",type:"theme",label:"benda di ruangan"},
  {from:"food",to:"apple",type:"theme",label:"jenis makanan"},
  {from:"food",to:"fish",type:"theme",label:"jenis makanan"},
  {from:"water",to:"ayn",type:"meaning",label:"makna mata air"}
];

export const roots = [
 {id:"ktb",root:"ك - ت - ب",label:"Menulis",forms:[
  {type:"Fi'il madhi",word:"كَتَبَ",meaning:"telah menulis",pattern:"فَعَلَ",note:"Menunjukkan pekerjaan menulis yang telah terjadi."},
  {type:"Fi'il mudhari",word:"يَكْتُبُ",meaning:"sedang/akan menulis",pattern:"يَفْعُلُ",note:"Menunjukkan pekerjaan menulis pada waktu sekarang atau akan datang."},
  {type:"Masdar",word:"كِتَابَةٌ",meaning:"penulisan",pattern:"فِعَالَةٌ",note:"Menunjukkan kegiatan menulis."},
  {type:"Isim fa'il",word:"كَاتِبٌ",meaning:"penulis",pattern:"فَاعِلٌ",note:"Menunjukkan pelaku pekerjaan menulis."},
  {type:"Isim maf'ul",word:"مَكْتُوبٌ",meaning:"yang ditulis",pattern:"مَفْعُولٌ",note:"Menunjukkan sesuatu yang dikenai pekerjaan menulis."},
  {type:"Isim tempat",word:"مَكْتَبٌ",meaning:"meja kerja / kantor",pattern:"مَفْعَلٌ",note:"Kata yang berkaitan dengan tempat atau sarana menulis/bekerja."}
 ]},
 {id:"qra",root:"ق - ر - أ",label:"Membaca",forms:[
  {type:"Fi'il madhi",word:"قَرَأَ",meaning:"telah membaca",pattern:"فَعَلَ",note:"Pekerjaan membaca yang telah terjadi."},
  {type:"Fi'il mudhari",word:"يَقْرَأُ",meaning:"sedang/akan membaca",pattern:"يَفْعَلُ",note:"Pekerjaan membaca pada waktu sekarang atau akan datang."},
  {type:"Masdar",word:"قِرَاءَةٌ",meaning:"kegiatan membaca",pattern:"فِعَالَةٌ",note:"Menunjukkan kegiatan membaca."},
  {type:"Isim fa'il",word:"قَارِئٌ",meaning:"pembaca",pattern:"فَاعِلٌ",note:"Menunjukkan orang yang membaca."}
 ]},
 {id:"drs",root:"د - ر - س",label:"Belajar",forms:[
  {type:"Fi'il madhi",word:"دَرَسَ",meaning:"telah belajar",pattern:"فَعَلَ",note:"Pekerjaan belajar yang telah terjadi."},
  {type:"Fi'il mudhari",word:"يَدْرُسُ",meaning:"sedang/akan belajar",pattern:"يَفْعُلُ",note:"Pekerjaan belajar pada waktu sekarang atau akan datang."},
  {type:"Masdar",word:"دِرَاسَةٌ",meaning:"pembelajaran/studi",pattern:"فِعَالَةٌ",note:"Menunjukkan kegiatan belajar."},
  {type:"Isim fa'il",word:"دَارِسٌ",meaning:"orang yang belajar",pattern:"فَاعِلٌ",note:"Menunjukkan pelaku belajar."},
  {type:"Isim maf'ul",word:"مَدْرُوسٌ",meaning:"yang dipelajari",pattern:"مَفْعُولٌ",note:"Menunjukkan sesuatu yang dipelajari."}
 ]}
];

export const readings = [
 {id:"school",title:"يَوْمٌ فِي الْمَدْرَسَةِ",subtitle:"Sehari di sekolah",level:"Pemula",paragraphs:[
  [{word:"فِي",meaning:"di / pada"},{word:"الصَّبَاحِ،",meaning:"pagi hari"},{word:"ذَهَبَ",meaning:"telah pergi"},{word:"أَحْمَدُ",meaning:"Ahmad"},{word:"إِلَى",meaning:"ke"},{word:"الْمَدْرَسَةِ.",meaning:"sekolah"}],
  [{word:"دَخَلَ",meaning:"telah masuk"},{word:"الْفَصْلَ،",meaning:"kelas"},{word:"وَفَتَحَ",meaning:"dan membuka"},{word:"كِتَابَهُ.",meaning:"bukunya"}],
  [{word:"قَرَأَ",meaning:"telah membaca"},{word:"الدَّرْسَ",meaning:"pelajaran"},{word:"مَعَ",meaning:"bersama"},{word:"أَصْدِقَائِهِ.",meaning:"teman-temannya"}]
 ],questions:[{q:"Ke mana Ahmad pergi pada pagi hari?",options:["إِلَى الْمَدْرَسَةِ","إِلَى السُّوقِ","إِلَى الْبَيْتِ"],answer:0,why:"Teks menyebutkan ذَهَبَ أَحْمَدُ إِلَى الْمَدْرَسَةِ."},{q:"Apa yang dibuka Ahmad?",options:["الْبَابَ","كِتَابَهُ","النَّافِذَةَ"],answer:1,why:"وَفَتَحَ كِتَابَهُ berarti dan membuka bukunya."}]},
 {id:"library",title:"فِي الْمَكْتَبَةِ",subtitle:"Di perpustakaan",level:"Pemula",paragraphs:[
  [{word:"ذَهَبَ",meaning:"telah pergi"},{word:"عَلِيٌّ",meaning:"Ali"},{word:"إِلَى",meaning:"ke"},{word:"الْمَكْتَبَةِ.",meaning:"perpustakaan"}],
  [{word:"اخْتَارَ",meaning:"telah memilih"},{word:"كِتَابًا",meaning:"sebuah buku"},{word:"جَدِيدًا.",meaning:"baru"}],
  [{word:"جَلَسَ",meaning:"telah duduk"},{word:"وَبَدَأَ",meaning:"dan mulai"},{word:"الْقِرَاءَةَ.",meaning:"membaca"}]
 ],questions:[{q:"Ke mana Ali pergi?",options:["الْمَكْتَبَةِ","الْمَدْرَسَةِ","الْمَطْعَمِ"],answer:0,why:"ذَهَبَ عَلِيٌّ إِلَى الْمَكْتَبَةِ."}]},
 {id:"family",title:"أُسْرَتِي",subtitle:"Keluargaku",level:"Menengah awal",paragraphs:[
  [{word:"أُسْرَتِي",meaning:"keluargaku"},{word:"صَغِيرَةٌ",meaning:"kecil"},{word:"وَسَعِيدَةٌ.",meaning:"dan bahagia"}],
  [{word:"أَبِي",meaning:"ayahku"},{word:"مُعَلِّمٌ،",meaning:"seorang guru"},{word:"وَأُمِّي",meaning:"dan ibuku"},{word:"طَبِيبَةٌ.",meaning:"seorang dokter perempuan"}],
  [{word:"نَحْنُ",meaning:"kami"},{word:"نُحِبُّ",meaning:"menyukai"},{word:"الْقِرَاءَةَ",meaning:"membaca"},{word:"مَعًا.",meaning:"bersama-sama"}]
 ],questions:[{q:"Apa pekerjaan ayah dalam teks?",options:["طَبِيبٌ","مُعَلِّمٌ","طَالِبٌ"],answer:1,why:"أَبِي مُعَلِّمٌ berarti ayahku seorang guru."}]}
];

export const dialogues = [
 {id:"greeting",title:"Berkenalan",desc:"Menyapa dan memperkenalkan diri",speaker:"أَحْمَدُ",prompt:"السَّلَامُ عَلَيْكُمْ، مَا اسْمُكَ؟",translation:"Assalamu'alaikum, siapa namamu?",choices:[
  {arabic:"اسْمِي عَلِيٌّ",translation:"Namaku Ali.",reply:"أَهْلًا وَسَهْلًا يَا عَلِيُّ!",feedback:"Tepat! اسْمِي digunakan untuk memperkenalkan nama."},
  {arabic:"أَنَا فِي الْبَيْتِ",translation:"Saya di rumah.",reply:"حَسَنًا، وَلَكِنْ مَا اسْمُكَ؟",feedback:"Kalimatmu benar, tetapi belum menjawab pertanyaan nama."},
  {arabic:"إِلَى اللِّقَاءِ",translation:"Sampai jumpa.",reply:"إِلَى اللِّقَاءِ!",feedback:"Ungkapan ini digunakan untuk berpisah."}
 ]},
 {id:"library",title:"Di perpustakaan",desc:"Meminta dan mencari buku",speaker:"أَمِينُ الْمَكْتَبَةِ",prompt:"مَاذَا تُرِيدُ؟",translation:"Apa yang kamu inginkan?",choices:[
  {arabic:"أُرِيدُ كِتَابًا",translation:"Saya ingin sebuah buku.",reply:"تَفَضَّلْ، هَذَا كِتَابٌ جَدِيدٌ.",feedback:"Bagus! أُرِيدُ digunakan untuk menyatakan keinginan."},
  {arabic:"أَنَا جَائِعٌ",translation:"Saya lapar.",reply:"الْمَطْعَمُ قَرِيبٌ مِنْ هُنَا.",feedback:"Ungkapan benar, tetapi kurang sesuai dengan konteks perpustakaan."},
  {arabic:"هَذَا قَلَمٌ",translation:"Ini sebuah pena.",reply:"نَعَمْ، هَذَا قَلَمٌ.",feedback:"Kamu menyebutkan benda, tetapi belum menjawab apa yang diinginkan."}
 ]},
 {id:"canteen",title:"Di kantin",desc:"Memesan makanan",speaker:"الْبَائِعُ",prompt:"مَاذَا تُرِيدُ أَنْ تَأْكُلَ؟",translation:"Apa yang ingin kamu makan?",choices:[
  {arabic:"أُرِيدُ أَرُزًّا",translation:"Saya ingin nasi.",reply:"تَفَضَّلْ، هَذَا أَرُزٌّ.",feedback:"Tepat! Kamu menyebutkan makanan yang ingin dipesan."},
  {arabic:"أَيْنَ الْمَدْرَسَةُ؟",translation:"Di mana sekolah?",reply:"الْمَدْرَسَةُ قَرِيبَةٌ.",feedback:"Ini pertanyaan lokasi, bukan pesanan makanan."},
  {arabic:"صَبَاحُ الْخَيْرِ",translation:"Selamat pagi.",reply:"صَبَاحُ النُّورِ.",feedback:"Salam ini benar, tetapi belum menjawab pertanyaan."}
 ]}
];
