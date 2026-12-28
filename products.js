/*
  Edit data mod dan project di file ini.
  Semua nama, harga, dan isi contoh perlu diganti dengan data mod milikmu.
  Tautan download hanya muncul jika downloadUrl diisi; situs tidak berpura-pura
  menyelesaikan pembayaran atau download tanpa tautan yang benar.

  Di setiap mod kamu bisa mengatur:
  description   : deskripsi mod
  featuresTitle : judul bagian fitur
  features      : teks bebas (kosong = disembunyikan)
  videoUrl      : video tentang mod (kosong = disembunyikan)
  tutorialUrl   : tutorial pemasangan (kosong = disembunyikan)
  downloadCount : angka di kartu; mod gratis = "Diunduh", berbayar = "Terjual" (kosong = "—")
  downloadUrl   : tujuan tombol Download

  Untuk menambah slide screenshot mod (rasio 16:9), isi array gallery, contoh:
  gallery: ["assets/ss-1.png", "assets/ss-2.png"],
  atau dengan caption khusus:
  gallery: [{ src: "assets/ss-1.png", caption: "Tampilan depan" }]
*/

window.STORE_CONFIG = {
  whatsappLink: "", // Contoh: https://wa.me/6281234567890
  tiktokLink: "" // Contoh: https://www.tiktok.com/@namakamu
};

/* =========================================================
   CARA ATUR KOTAK MOD
   Kurangi : ubah  tampil: true  jadi  tampil: false
   Tambah  : salin contoh di bawah, tempel tepat di bawah
             baris "window.MOD_PRODUCTS = [", lalu isi.
             "id" tidak boleh sama dengan mod lain.

  {
    id: "gta-mod-baru",
    tampil: true,
    gameId: "gta-sa",
    game: "GTA San Andreas",
    name: "Nama Mod",
    priceType: "free",            // "free" atau "paid"
    price: "",                    // diisi kalau paid, contoh "Rp15.000"
    downloadCount: "",
    shortDescription: "",
    description: "",
    featuresTitle: "Fitur Mod",
    features: ``,
    image: "assets/nama-gambar.png",
    gallery: [],
    videoUrl: "",
    tutorialUrl: "",
    downloadUrl: "",
    featuredOrder: 1
  },
   ========================================================= */
window.MOD_PRODUCTS = [
  {
    id: "gta-streetline",
    tampil: false,   // false = kotak disembunyikan
    gameId: "gta-sa",
    game: "GTA San Andreas",
    name: "Streetline Sedan Pack",
    label: "CONTOH MOD",
    status: "CONTOH",
    availability: "Tanya admin",
    price: "Rp25.000",
    priceType: "paid",
    downloadCount: "", // angka di sebelah ikon ↓, contoh: "150" atau "1,2K"
    shortDescription: "Deskripsi singkat contoh untuk mod GTA San Andreas.",
    description: "Deskripsi contoh. Ganti dengan detail mod, cara kerja, dan isi paket milikmu.",
    featuresTitle: "Fitur Mod",
    features: ``, // tulis bebas di antara ` `, boleh beberapa baris
    version: "",
    compatibility: "",
    image: "assets/gta-streetline.png",
    gallery: [],
    videoUrl: "", // link video YouTube tentang mod (kosong = disembunyikan)
    tutorialUrl: "", // link tutorial (kosong = disembunyikan)
    downloadUrl: "",
    purchaseUrl: "",
    featuredOrder: 1
  },
  {
    id: "gta-lowrider",
    tampil: false,   // false = kotak disembunyikan
    gameId: "gta-sa",
    game: "GTA San Andreas",
    name: "Night Cruiser Pack",
    label: "CONTOH MOD",
    status: "CONTOH",
    availability: "Tanya admin",
    price: "Rp20.000",
    priceType: "paid",
    downloadCount: "", // angka di sebelah ikon ↓, contoh: "150" atau "1,2K"
    shortDescription: "Deskripsi singkat contoh untuk mod GTA San Andreas.",
    description: "Deskripsi contoh. Ganti dengan detail mod, cara kerja, dan isi paket milikmu.",
    featuresTitle: "Fitur Mod",
    features: ``, // tulis bebas di antara ` `, boleh beberapa baris
    version: "",
    compatibility: "",
    image: "assets/gta-lowrider.png",
    gallery: [],
    videoUrl: "", // link video YouTube tentang mod (kosong = disembunyikan)
    tutorialUrl: "", // link tutorial (kosong = disembunyikan)
    downloadUrl: "",
    purchaseUrl: "",
    featuredOrder: 2
  },
{
    id: "naruto-shinobi",
    tampil: true,   // false = kotak disembunyikan
    gameId: "naruto-storm-4",
    game: "Naruto Storm 4",
    name: "Kratos God of War 2",
    label: "",
    status: "",
    availability: "Tanya admin",
    price: "Rp30.000",
    priceType: "paid",
    downloadCount: "2",
    shortDescription: "Mod karakter Kratos dari God of War 2 sebagai Hanzo di Naruto Storm 4.",
    description: "Mengganti Hanzo menjadi Kratos lengkap dengan Blade of Chaos, suara, icon, kostum Armor, serta Awakening custom.",
    featuresTitle: "Fitur Mod",
    features: `1. Kratos menggantikan Hanzo beserta kostum Kratos Armor.
2. Sepasang senjata Blade of Chaos lengkap dengan rantai.
3. Suara, nama, dan icon menu serta HUD diganti Kratos.
4. Efek aura merah di lengan dan aura penuh saat Awakening.
5. Awakening berubah ke Kratos Armor dengan animasi dan jurus custom.`,
    version: "",
    compatibility: "",
    image: "assets/Foto Mods/KratosStrom/main-kratos.webp",
    gallery: [
      "assets/Foto Mods/KratosStrom/k1.webp",
      "assets/Foto Mods/KratosStrom/k2.webp",
      "assets/Foto Mods/KratosStrom/k3.webp",
      "assets/Foto Mods/KratosStrom/k4.webp",
      "assets/Foto Mods/KratosStrom/k5.webp",
      "assets/Foto Mods/KratosStrom/k6.webp",
      "assets/Foto Mods/KratosStrom/k7.webp",
      "assets/Foto Mods/KratosStrom/k8.webp",
      "assets/Foto Mods/KratosStrom/k9.webp"
    ],
    videoUrl: "https://youtu.be/CeVB4ChgMqo",
    tutorialUrl: "",
    downloadUrl: "",
    purchaseUrl: "",
    featuredOrder: 3
  },
{
    id: "naruto-arena",
    tampil: true,   // false = kotak disembunyikan
    gameId: "naruto-storm-4",
    game: "Naruto Storm 4",
    name: "CJ dan Kawan Kawan",
    label: "",
    status: "",
    availability: "Tanya admin",
    price: "Rp30.000",
    priceType: "paid",
    downloadCount: "2",
    shortDescription: "Mod CJ dan geng Grove Street sebagai Pain di Naruto Storm 4.",
    description: "Mengganti Pain dan kelima Pain lainnya menjadi CJ beserta anggota Grove Street lengkap dengan penyesuaian tekstur game.",
    featuresTitle: "Fitur Mod",
    features: `1. CJ menggantikan skin utama Pain.
2. Big Smoke, Ryder, dan 3 anggota Grove Street menggantikan 5 Boneka Pain.
3. Tekstur dan pencahayaan disesuaikan dengan grafis game.
4. Rigging penuh agar animasi karakter bergerak normal.
5. Mendukung jurus, summon, ultimate, dan Awakening Pain.`,
    version: "",
    compatibility: "",
    image: "assets/Foto Mods/CJ dan Kawan Kawan/CJ_main.webp",
    gallery: [
      "assets/Foto Mods/CJ dan Kawan Kawan/cj1.webp",
      "assets/Foto Mods/CJ dan Kawan Kawan/cj2.webp",
      "assets/Foto Mods/CJ dan Kawan Kawan/cj3.webp",
      "assets/Foto Mods/CJ dan Kawan Kawan/cj4.webp",
      "assets/Foto Mods/CJ dan Kawan Kawan/cj5.webp"
    ],
    videoUrl: "https://youtu.be/uMzH__syz3A",
    tutorialUrl: "",
    downloadUrl: "",
    purchaseUrl: "",
    featuredOrder: 4
  },
  {
    id: "re4-survival",
    tampil: true,   // false = kotak disembunyikan
    gameId: "re4-remake",
    game: "Resident Evil 4 Remake",
    name: "Skin Free Fire",
    label: "CONTOH MOD",
    status: "CONTOH",
    availability: "Tanya admin",
    price: "Rp30.000",
    priceType: "paid",
    downloadCount: "50", // angka di sebelah ikon ↓, contoh: "150" atau "1,2K"
    shortDescription: "Deskripsi singkat contoh untuk Resident Evil 4 Remake.",
    description: "Deskripsi contoh. Ganti dengan detail mod, cara kerja, dan isi paket milikmu.",
    featuresTitle: "Fitur Mod",
    features: ``, // tulis bebas di antara ` `, boleh beberapa baris
    version: "",
    compatibility: "",
    image: "assets/re 4_ff_1.webp",
    gallery: ["assets/re4-survival.webp"], // contoh, ganti dengan screenshot mod milikmu
    videoUrl: "", // link video YouTube tentang mod (kosong = disembunyikan)
    tutorialUrl: "", // link tutorial (kosong = disembunyikan)
    downloadUrl: "",
    purchaseUrl: "",
    featuredOrder: 5
  },
  {
    id: "gta-free-1",
    tampil: true,   // false = kotak disembunyikan
    gameId: "gta-sa",
    game: "GTA San Andreas",
    name: "Rayap Besi",
    priceType: "free",
    downloadCount: "3.7K", // angka di sebelah ikon ↓, contoh: "150" atau "1,2K"
    shortDescription: "Deskripsi mod belum ditambahkan.",
    description: "Mod Rayap Besi membawa hal unik ke GTA San Andreas, terinspirasi dari Rayap Besi.",
    featuresTitle: "Fitur Mod",
    features: `1. Gergaji besi sebagai senjata (replace poolcue).
2. Pagar besi besar sebagai senjata (replace golfclub).
3. Motor Faggio dengan model yang telah dimodifikasi.
4. NPC pembawa besi yang menempel sebagai penumpang Faggio.
5. Animasi custom CJ saat mengendarai Faggio, sesekali memegang besi yang dibawa penumpang.`, // tulis bebas di antara ` `, boleh beberapa baris
    image: "assets/Foto Mods/Rayap Besi V1/rayapbesiv1(3).webp", // contoh: "assets/mod-gratis-1.png"
    gallery: ["assets/Foto Mods/Rayap Besi V1/rayapbesiv1(2).webp", "assets/Foto Mods/Rayap Besi V1/rayapbesiv1(1).webp", "assets/Foto Mods/Rayap Besi V1/rayapbesiv1(4).webp"], // contoh, ganti dengan screenshot mod milikmu
    videoUrl: "https://youtu.be/vXYLffX1Iow", // link video YouTube tentang mod (kosong = disembunyikan)
    tutorialUrl: "", // link tutorial (kosong = disembunyikan)
    downloadUrl: "https://www.mediafire.com/file/eyqjmnyscb9excj/Mod+Rayap+Besi+Di+GTA+SA+Jir%C3%B0%C2%9F%C2%98%C2%B9%C3%B0%C2%9F%C2%98%C2%B9%C3%B0%C2%9F%C2%98%C2%B9.rar/file", // tempel link website tujuan di sini
    featuredOrder: 6
  },
 {
    id: "gta-free-2",
    tampil: true,   // false = kotak disembunyikan
  gameId: "gta-sa",
  game: "GTA San Andreas",
  name: "Manusia Silver",
  priceType: "free",
  downloadCount: "2.3K", // angka di sebelah ikon ↓, contoh: "150" atau "2.3K"
  shortDescription: "Mod Manusia Silver membawa 3 variasi Manusia Silver unik ke GTA San Andreas.",
  description: "Mod Manusia Silver membawa hal unik ke GTA San Andreas, terinspirasi dari fenomena Manusia Silver.",
  featuresTitle: "Fitur Mod",
  features: `1. Manusia Silver Jalanan dekat rumah CJ, bisa diberi uang $10.
2. Kaleng Khong Guan sebagai senjata pukul.
3. Manusia Silver Patung dengan animasi custom dan beri uang $15.
4. Manusia Silver Freestyle melayang di atas sekop di pantai, beri uang $20.
5. Properti tambahan seperti poster, karpet, stand makanan, dan NPC penonton.
6. Cheat berubah jadi Manusia Silver.`,
  image: "assets/Foto Mods/Manusia Silver/silvermain.webp", // contoh: "assets/mod-gratis-2.png"
  gallery: ["assets/Foto Mods/Manusia Silver/silver (1).webp", "assets/Foto Mods/Manusia Silver/silver (2).webp", "assets/Foto Mods/Manusia Silver/silver (3).webp", "assets/Foto Mods/Manusia Silver/silver (4).webp", "assets/Foto Mods/Manusia Silver/silver (5).webp", "assets/Foto Mods/Manusia Silver/silver (6).webp"],
  videoUrl: "http://www.youtube.com/watch?v=0RopLce884I",
  tutorialUrl: "",
  downloadUrl: "https://www.mediafire.com/file/9ex4xoviapmjg5i/Mod+Manusia+Silver+GTA+SA+Andro+&+PC+v1.3.rar/file", // tempel link dari kolom komentar YouTube di sini
  featuredOrder: 7
},
{
    id: "gta-free-3",
    tampil: true,   // false = kotak disembunyikan
    gameId: "gta-sa",
    game: "GTA San Andreas",
    name: "Rayap Besi V2",
    priceType: "free",
    downloadCount: "5K",
    shortDescription: "Mod Rayap Besi V2 membawa 4 lokasi pencurian besi ke GTA San Andreas.",
    description: "Update mod Rayap Besi dengan 4 file CLEO yang menghadirkan aksi gergaji besi di Los Santos.",
    featuresTitle: "Fitur Mod",
    features: `1. Jembatan Merah dengan misi rayap besi jatuh.
2. Tiang penunjuk arah Ganton dengan aksi gergaji besi.
3. Billboard atap ruko dengan misi dikejar polisi.
4. Billboard lapangan basket, NPC bisa dilawan dan respawn.
5. Gergaji besi bisa diambil sebagai senjata pukul.
6. Animasi custom menggergaji dan bergelantungan.
7. Total 4 file CLEO untuk PC dan Android.`,
    image: "assets/Foto Mods/Rayap Besi V2/besi2main.webp",
    gallery: [
      "assets/Foto Mods/Rayap Besi V2/besiupdate (1).webp",
      "assets/Foto Mods/Rayap Besi V2/besiupdate (2).webp",
      "assets/Foto Mods/Rayap Besi V2/besiupdate (3).webp",
      "assets/Foto Mods/Rayap Besi V2/besiupdate (4).webp",
      "assets/Foto Mods/Rayap Besi V2/besiupdate (5).webp",
      "assets/Foto Mods/Rayap Besi V2/besiupdate (6).webp"
    ],
    videoUrl: "http://www.youtube.com/watch?v=ByQQKmr_a8M",
    tutorialUrl: "",
    downloadUrl: "https://www.mediafire.com/file/5cpfi196s180i0h/Rayap_Besi_Update.rar/file",
    featuredOrder: 8
  },
{
    id: "gta-free-4",
    tampil: true,   // false = kotak disembunyikan
    gameId: "gta-sa",
    game: "GTA San Andreas",
    name: "Kendaraan ABsUrD",
    priceType: "free",
    downloadCount: "5.8K",
    shortDescription: "Mod Kendaraan ABsUrD membawa 3 kendaraan unik ke GTA San Andreas.",
    description: "Koleksi 3 kendaraan absurd untuk GTA San Andreas: Motor Kurang Tau, Sepeda Mainan, dan Keyboard Raksasa.",
    featuresTitle: "Fitur Mod",
    features: `1. Motor Kurang Tau dengan knalpot ganda raksasa (replace PCJ-600)
2. Sepeda Mainan roda tiga dengan keranjang dan efek kilap (replace BMX)
3. Keyboard Raksasa melayang dengan animasi tangan mengetik saat belok (replace Baggage)
4. Dilengkapi collision solid pada knalpot besar dan sisi keyboard
5. Keyboard bisa melesat, berputar, dan terbang saat memakai NOS`,
    image: "assets/Foto Mods/Kendaraan ABsUrD/absurdmain.webp",
    gallery: [
      "assets/Foto Mods/Kendaraan ABsUrD/absurd (1).webp",
      "assets/Foto Mods/Kendaraan ABsUrD/absurd (2).webp"
    ],
    videoUrl: "https://youtu.be/3zx5My9A22A",
    tutorialUrl: "",
    downloadUrl: "https://www.mediafire.com/file/9slipj4cptwjfcd/Montor_Kuwrang_Twu_dan_lainya.rar/file",
    featuredOrder: 9
  },
{
    id: "gta-free-5",
    tampil: true,   // false = kotak disembunyikan
    gameId: "gta-sa",
    game: "GTA San Andreas",
    name: "Plankton Oooaahhhh",
    priceType: "free",
    downloadCount: "3.9K",
    shortDescription: "Mod skin Plankton Oooaahhhh berukuran mini untuk GTA San Andreas.",
    description: "Mod skin karakter Plankton versi meme Oooaahhhh yang siap dipakai bermain di GTA San Andreas.",
    featuresTitle: "Fitur Mod",
    features: `1. Skin karakter Plankton versi meme Oooaahhhh.
2. Ukuran tubuh mini mengikuti kerangka Mini CJ.
3. Tekstur wajah ekspresi meme pada model 3D Plankton.
4. Bisa dipakai berlari, memukul, memakai senjata, dan naik kendaraan.`,
    image: "assets/Foto Mods/Plankton/planktonmain.webp",
    gallery: [
      "assets/Foto Mods/Plankton/plankton1.webp"
    ],
    videoUrl: "https://youtu.be/dPeLWwKRNDo",
    tutorialUrl: "",
    downloadUrl: "https://www.mediafire.com/file/uue80jm320hkgoj/planton_ah.rar/file",
    featuredOrder: 10
  },
{
    id: "gta-free-6",
    tampil: true,   // false = kotak disembunyikan
    gameId: "gta-sa",
    game: "GTA San Andreas",
    name: "Kendaraan SpongeBob",
    priceType: "free",
    downloadCount: "1.7K",
    shortDescription: "Mod Kendaraan SpongeBob membawa 4 kendaraan unik ke GTA San Andreas.",
    description: "Koleksi 4 kendaraan dari dunia SpongeBob untuk GTA SA PC dan Android.",
    featuresTitle: "Fitur Mod",
    features: `1. Batu SpongeBob lengkap dengan SpongeBob pegang pizza dan Squidward (replace Admiral)
2. Sepeda Squidward dengan roda yang berputar normal (replace BMX)
3. Mobil Tak Terlihat hanya menyisakan bayangan, lampu, dan asap (replace Alpha)
4. Mobil Kerang Squidward lengkap dengan setir dan roda (replace Mower)`,
    image: "assets/Foto Mods/Kendaraan Spongebob/spongeobmain.webp",
    gallery: [
      "assets/Foto Mods/Kendaraan Spongebob/spongebob (1).webp",
      "assets/Foto Mods/Kendaraan Spongebob/spongebob (2).webp",
      "assets/Foto Mods/Kendaraan Spongebob/spongebob (3).webp"
    ],
    videoUrl: "https://youtu.be/9tOPgLQz5LY",
    tutorialUrl: "",
    downloadUrl: "https://www.mediafire.com/file/tod1xi5p4q3wt0p/Kendaraan_Spongebob_GTA_SA_%2528Lucalucas%2529.rar/file",
    featuredOrder: 11
  },
];

window.MOD_PROJECTS = [
  {
    id: "project-gta-sample",
    productId: "gta-streetline",
    title: "GTA San Andreas",
    game: "GTA San Andreas",
    gameId: "gta-sa",
    description: "Project contoh. Ganti dengan ringkasan karya modding GTA SA milikmu.",
    image: "assets/gta-streetline.png",
    label: "CONTOH PROJECT"
  },
  {
    id: "project-naruto-sample",
    productId: "naruto-shinobi",
    title: "Naruto Storm 4",
    game: "Naruto Storm 4",
    gameId: "naruto-storm-4",
    description: "Project contoh. Ganti dengan ringkasan karya modding Naruto milikmu.",
    image: "assets/naruto-shinobi.png",
    label: "CONTOH PROJECT"
  },
  {
    id: "project-re4-sample",
    productId: "re4-survival",
    title: "Resident Evil 4 Remake",
    game: "Resident Evil 4 Remake",
    gameId: "re4-remake",
    description: "Project contoh. Ganti dengan ringkasan karya modding RE4 milikmu.",
    image: "assets/re4-survival.webp",
    label: "CONTOH PROJECT"
  }
];