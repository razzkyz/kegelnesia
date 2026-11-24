// Landing page persis seperti kegelnesia.web.app
export function renderLanding(st, rp) {
  const price = st.cfg?.price || 129000

  return `
  <div class="min-h-screen bg-slate-50 text-slate-900 font-sans pb-24 md:pb-12">
    
    <!-- Top Announcement Banner -->
    <div class="bg-gradient-to-r from-red-600 via-orange-600 to-red-600 text-white text-center py-2.5 px-4 text-xs md:text-sm font-bold tracking-wide shadow-md">
      <span>🔥 PROMO LAUNCHING: Diskon 80% Khusus 100 Orang Pertama!</span>
    </div>

    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-slate-900 rounded-b-[2.5rem] md:rounded-b-[3.5rem] shadow-2xl border-b border-slate-800 text-white pt-10 pb-16 md:pt-16 md:pb-24">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-slate-950 opacity-80 pointer-events-none"></div>
      
      <div class="container mx-auto px-4 relative z-10 max-w-6xl">
        <div class="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
          
          <!-- Hero Left Column -->
          <div class="space-y-6 text-center md:text-left">
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 bg-red-500/20 text-red-400 rounded-full text-xs md:text-sm font-bold border border-red-500/30">
              <span>★</span>
              <span>Rahasia Stamina Pria</span>
            </div>

            <h1 class="text-3xl sm:text-4xl md:text-6xl font-black leading-tight tracking-tight">
              Satu Latihan Ini Buat Kamu <br>
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400">
                Kuat Beronde-ronde
              </span>
            </h1>

            <p class="text-base sm:text-lg text-slate-300 max-w-lg mx-auto md:mx-0 font-medium leading-relaxed">
              Gak perlu obat kuat yang bikin jantung berdebar. Cukup 5 menit sehari latih otot PC, durasi nambah berkali-kali lipat secara alami & permanen.
            </p>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-3 pt-2 justify-center md:justify-start">
              <a href="#/bayar" class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-extrabold text-lg rounded-2xl shadow-xl shadow-red-900/30 transition-all hover:scale-[1.02] text-center">
                <span>Mulai Sekarang →</span>
              </a>
              <a href="#/login" class="inline-flex items-center justify-center gap-2 px-6 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-base rounded-2xl border border-slate-700 transition-all text-center">
                <span>Sudah Punya Akun</span>
              </a>
            </div>

            <div class="space-y-3 pt-2 text-xs md:text-sm text-slate-400">
              <div class="flex items-center justify-center md:justify-start gap-2">
                <span class="text-emerald-400 font-bold">⚡</span>
                <span>Sekali bayar · Akses selamanya · Garansi uang kembali</span>
              </div>
              <div>
                <a href="#detail-program" class="text-slate-400 underline underline-offset-4 hover:text-white transition-colors cursor-pointer">
                  Lihat dulu detail programnya ↓
                </a>
              </div>
            </div>

            <!-- Quiz Banner Card -->
            <div class="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 text-left backdrop-blur-sm mt-6">
              <div class="flex items-center justify-between gap-4">
                <div>
                  <span class="block font-bold text-white text-sm md:text-base">Otot PC kamu kuat atau lemah?</span>
                  <span class="block text-xs md:text-sm text-slate-400">Cek dengan panduan 60 detik. Gratis.</span>
                </div>
                <a href="#/bayar" class="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-xs md:text-sm font-bold rounded-xl transition-colors shrink-0">
                  Cek Sekarang →
                </a>
              </div>
            </div>

            <!-- Social proof member count -->
            <div class="flex items-center justify-center md:justify-start gap-3 pt-2">
              <div class="flex -space-x-2">
                <div class="w-8 h-8 rounded-full bg-blue-600 border-2 border-slate-900 flex items-center justify-center text-xs font-bold text-white">R</div>
                <div class="w-8 h-8 rounded-full bg-emerald-600 border-2 border-slate-900 flex items-center justify-center text-xs font-bold text-white">A</div>
                <div class="w-8 h-8 rounded-full bg-amber-600 border-2 border-slate-900 flex items-center justify-center text-xs font-bold text-white">D</div>
                <div class="w-8 h-8 rounded-full bg-purple-600 border-2 border-slate-900 flex items-center justify-center text-xs font-bold text-white">B</div>
              </div>
              <div class="text-xs md:text-sm text-slate-300">
                Bergabung dengan <b class="text-white">12,450+ Pria</b> lainnya
              </div>
            </div>
          </div>

          <!-- Hero Right Column (Video Poster) -->
          <div class="relative flex justify-center">
            <div class="relative w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-950 aspect-[4/5]">
              <img src="/lp/hero-demo-poster.webp" alt="Visualisasi Latihan Kegel" class="w-full h-full object-cover">
              
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              
              <div class="absolute bottom-5 left-5 right-5 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-2xl p-4 flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-red-500/20 text-red-500 flex items-center justify-center font-black text-lg">
                  ▶
                </div>
                <div>
                  <div class="text-xs text-slate-400 font-bold uppercase tracking-wider">Target Latihan</div>
                  <div class="text-base font-extrabold text-white">Durasi Tanpa Batas</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Logos / Social Proof Citations -->
    <section class="border-y border-slate-200 bg-white/70 backdrop-blur-sm py-6 relative z-20">
      <div class="container mx-auto px-4 text-center">
        <div class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
          Metode Ilmiah Yang Didukung Oleh Riset
        </div>
        <div class="flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-slate-600 font-bold text-sm sm:text-base">
          <div class="flex items-center gap-2"><span>📰</span> Urologi Daily</div>
          <div class="flex items-center gap-2"><span>🩺</span> Men's Health Journal</div>
          <div class="flex items-center gap-2"><span>🏆</span> Top Fitness App</div>
        </div>
      </div>
    </section>

    <!-- Section: Masih Butuh Bukti Visual? -->
    <section class="container mx-auto px-4 py-12 md:py-16 text-center" id="detail-program">
      <div class="max-w-3xl mx-auto space-y-4 mb-8">
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900">
          Masih Butuh Bukti Visual?
        </h2>
        <p class="text-base sm:text-lg text-slate-600 leading-relaxed">
          Jangan cuma dibayangin. Lihat bedanya antara otot yang <strong class="text-red-500 font-bold">loyo</strong> dan otot yang <strong class="text-emerald-600 font-bold">terlatih</strong>. Ini bukan sulap, ini mekanik tubuh.
        </p>
      </div>

      <!-- Tab Switcher -->
      <div class="inline-flex bg-slate-200/80 p-1.5 rounded-2xl mb-8 gap-1">
        <button id="btnTabVisual1" class="px-5 py-2.5 rounded-xl font-bold text-sm transition-all bg-white text-slate-900 shadow-sm">
          Perbandingan Otot
        </button>
        <button id="btnTabVisual2" class="px-5 py-2.5 rounded-xl font-bold text-sm transition-all text-slate-600 hover:text-slate-900">
          Mekanisme Kontraksi
        </button>
      </div>

      <!-- Visual Display Box -->
      <div class="max-w-2xl mx-auto rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white p-3">
        <img id="imgVisualProof" src="/lp/bukti-visual-1.webp" alt="Visualisasi Kekuatan Otot Panggul" class="w-full h-auto rounded-2xl object-cover">
        <p class="text-sm text-slate-500 mt-4 italic font-medium">
          Visualisasi: Bagaimana otot PC menahan aliran darah dan mengontrol ejakulasi.
        </p>
      </div>
    </section>

    <!-- Section: Tanda Otot PC Lemah -->
    <section class="container mx-auto px-4 py-12">
      <div class="text-center mb-10 max-w-2xl mx-auto">
        <div class="inline-block px-3 py-1 bg-red-100 text-red-600 font-bold text-xs uppercase tracking-wider rounded-full mb-3">Tanda-Tanda Otot Loyo</div>
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900">
          "Ah nggak kok, saya masih kuat."
        </h2>
        <p class="text-slate-600 text-sm sm:text-base mt-2">Coba cek 3 tanda di bawah ini, apakah sering lo rasakan diam-diam?</p>
      </div>

      <div class="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        
        <div class="bg-white p-7 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div class="w-12 h-12 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center font-bold text-xl mb-4">⏱️</div>
          <h3 class="text-xl font-bold text-slate-900 mb-2">Durasi Iklan YouTube</h3>
          <p class="text-slate-600 leading-relaxed text-sm">
            Baru mulai udah pengen selesai, belum apa-apa udah "Skip Ad". Pasangan baru mau panas, lo udah minta ampun.
          </p>
        </div>

        <div class="bg-white p-7 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div class="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center font-bold text-xl mb-4">🩹</div>
          <h3 class="text-xl font-bold text-slate-900 mb-2">Lembek Kayak Tahu</h3>
          <p class="text-slate-600 leading-relaxed text-sm">
            Niat hati mau 'tempur', tapi senjata cuma setengah keras. Kadang malah mogok di tengah jalan. Memalukan.
          </p>
        </div>

        <div class="bg-white p-7 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center font-bold text-xl mb-4">🚽</div>
          <h3 class="text-xl font-bold text-slate-900 mb-2">Beser Kayak Kakek-kakek</h3>
          <p class="text-slate-600 leading-relaxed text-sm">
            Dikit-dikit ke WC. Batuk dikit, 'cepu' keluar di celana. Otot panggulmu lemah, Bro. Kencangin lagi.
          </p>
        </div>

      </div>
    </section>

    <!-- Section: Kenapa Harus Capek Latihan Kalau Ada Obat? -->
    <section class="container mx-auto px-4 py-12 md:py-16">
      <div class="max-w-4xl mx-auto bg-slate-900 text-white rounded-3xl p-6 sm:p-10 md:p-12 shadow-2xl border border-slate-800">
        <div class="text-center mb-8 space-y-3">
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
            Kenapa Harus Capek Latihan Kalau Ada Obat?
          </h2>
          <p class="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Simple. Karena lo mau hasil permanen dan aman, bukan hasil instan yang bikin ginjal lo jebol. Lihat bedanya.
          </p>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm md:text-base border-collapse">
            <thead>
              <tr class="border-b border-slate-700 text-slate-400 text-xs uppercase tracking-wider">
                <th class="py-4 px-3 sm:px-4">Perbandingan</th>
                <th class="py-4 px-3 sm:px-4 text-red-400">Obat Kuat / Oles</th>
                <th class="py-4 px-3 sm:px-4 text-emerald-400 font-bold bg-white/5 rounded-t-xl">KegelNesia (Latihan)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800">
              <tr>
                <td class="py-4 px-3 sm:px-4 font-semibold text-slate-300">Efek Samping</td>
                <td class="py-4 px-3 sm:px-4 text-red-300">Jantung Berdebar, muka merah, pusing</td>
                <td class="py-4 px-3 sm:px-4 text-emerald-400 font-bold bg-white/5">✓ 100% Aman & Sehat</td>
              </tr>
              <tr>
                <td class="py-4 px-3 sm:px-4 font-semibold text-slate-300">Durasi Hasil</td>
                <td class="py-4 px-3 sm:px-4 text-slate-400">2-3 Jam Saja (Besok loyo lagi)</td>
                <td class="py-4 px-3 sm:px-4 text-emerald-400 font-bold bg-white/5">✓ Permanen (Seumur Hidup)</td>
              </tr>
              <tr>
                <td class="py-4 px-3 sm:px-4 font-semibold text-slate-300">Biaya</td>
                <td class="py-4 px-3 sm:px-4 text-slate-400">Beli terus tiap mau main</td>
                <td class="py-4 px-3 sm:px-4 text-emerald-400 font-bold bg-white/5">✓ Sekali Bayar (Hemat Jutaan)</td>
              </tr>
              <tr>
                <td class="py-4 px-3 sm:px-4 font-semibold text-slate-300">Kontrol Ejakulasi</td>
                <td class="py-4 px-3 sm:px-4 text-slate-400">Kebal / Mati rasa palsu</td>
                <td class="py-4 px-3 sm:px-4 text-emerald-400 font-bold bg-white/5 rounded-b-xl">✓ Kontrol Penuh Otot PC</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="mt-8 text-center">
          <a href="#/bayar" class="inline-flex items-center gap-2 px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-xl transition-all shadow-lg text-sm sm:text-base">
            Pilih Cara Sehat & Permanen →
          </a>
        </div>
      </div>
    </section>

    <!-- Section: Ini Bukan Senam Ibu Hamil. Ini Bengkel Jantan -->
    <section class="bg-white py-14 relative overflow-hidden">
      <div class="container mx-auto px-4 max-w-5xl">
        <div class="grid md:grid-cols-2 gap-10 items-center">
          <div class="space-y-6">
            <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              Ini Bukan Senam Ibu Hamil. <br>
              <span class="text-red-600">Ini Bengkel Jantan.</span>
            </h2>
            <p class="text-slate-600 leading-relaxed text-base">
              Kegel bukan cuma buat wanita pasca lahiran. Itu mitos. Kegel adalah satu-satunya cara ilmiah buat bikin otot PC (Pubococcygeus) kamu sekeras baja.
            </p>
            <div class="space-y-4">
              <div class="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span class="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold shrink-0">✓</span>
                <div>
                  <h4 class="font-bold text-slate-900 text-base">Kontrol Penuh</h4>
                  <p class="text-slate-600 text-sm mt-0.5">Lo yang nentuin kapan harus 'keluar', bukan refleks tubuh lo.</p>
                </div>
              </div>
              <div class="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span class="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold shrink-0">✓</span>
                <div>
                  <h4 class="font-bold text-slate-900 text-base">Aliran Darah Lancar</h4>
                  <p class="text-slate-600 text-sm mt-0.5">Lebih banyak darah ke 'tongkat' = Ukuran maksimal & keras maksimal.</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Riset Stats Box -->
          <div class="bg-slate-900 text-white p-8 rounded-3xl space-y-6 border border-slate-800 shadow-xl">
            <h3 class="text-xl font-bold text-slate-200 border-b border-slate-800 pb-4">Apa Kata Riset? (Bukan Kata Dukun)</h3>
            <div class="space-y-5">
              <div>
                <div class="text-3xl font-black text-red-500">80%</div>
                <p class="text-slate-300 text-sm mt-1">Peningkatan durasi seks pada pria yang rutin Kegel selama 8 minggu.</p>
              </div>
              <div>
                <div class="text-3xl font-black text-orange-400">75%</div>
                <p class="text-slate-300 text-sm mt-1">Pria dengan ED ringan sembuh total tanpa obat-obatan kimia.</p>
              </div>
              <div>
                <div class="text-3xl font-black text-emerald-400">100%</div>
                <p class="text-slate-300 text-sm mt-1">Aman dari efek samping jantung berdebar atau muka merah.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section: Strong Inside Out (Brand Ambassador & Otot PC Levels) -->
    <section class="container mx-auto px-4 py-14">
      <div class="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 md:p-14 overflow-hidden relative border border-slate-800 shadow-2xl">
        <div class="grid md:grid-cols-2 gap-10 items-center">
          <div class="space-y-6">
            <div class="inline-block px-3 py-1 bg-red-500/20 text-red-400 text-xs font-bold rounded-full uppercase tracking-wider">
              Strong Inside Out
            </div>
            <h2 class="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight">
              Percuma Badan Kekar Kalau <span class="text-red-500">'Adik'</span> Lo Kerdil.
            </h2>
            <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
              Banyak cowok nge-gym tiap hari buat gedein <strong class="text-white">bicep</strong>, tapi lupa ngelatih satu-satunya otot yang bikin mereka disebut <strong class="text-white">Pria Sejati</strong>. Jangan jadi singa di gym tapi kucing di ranjang.
            </p>
            <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
              <span class="text-xs font-bold uppercase text-red-400 tracking-wider">Tombol Rahasia</span>
              <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Namanya Otot PC (Pubococcygeus). Ini biang kerok kenapa lo cepet keluar atau susah keras. Kalau dia lemah, kelar hidup lo.
              </p>
            </div>
            <a href="#/bayar" class="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold rounded-xl shadow-lg transition-transform hover:scale-105 text-sm sm:text-base">
              Latih Otot Dalam Sekarang →
            </a>
          </div>

          <!-- Muscle Status Interactive Slider / Visual -->
          <div class="bg-slate-950 p-6 rounded-3xl border border-slate-800 text-center space-y-6">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">Status Otot PC Lo di Level Mana?</span>
            
            <div class="grid grid-cols-4 gap-2">
              <button class="stage-btn py-2 px-1 rounded-xl text-xs font-bold border transition-all bg-red-500/20 text-red-400 border-red-500 active" data-stage="0">
                Lemah
              </button>
              <button class="stage-btn py-2 px-1 rounded-xl text-xs font-bold border transition-all bg-slate-900 text-slate-400 border-slate-800" data-stage="1">
                Normal
              </button>
              <button class="stage-btn py-2 px-1 rounded-xl text-xs font-bold border transition-all bg-slate-900 text-slate-400 border-slate-800" data-stage="2">
                Kuat
              </button>
              <button class="stage-btn py-2 px-1 rounded-xl text-xs font-bold border transition-all bg-slate-900 text-slate-400 border-slate-800" data-stage="3">
                Terlatih
              </button>
            </div>

            <div class="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 p-2">
              <img id="stageImg" src="/lp/otot-pc-lemah.webp" alt="Status Otot PC" class="w-full h-auto rounded-xl object-contain max-h-[220px] mx-auto">
            </div>

            <div id="stageDesc" class="text-sm font-bold text-red-400">
              Sulit Ereksi & Cepet Keluar
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section: Ribet? Nggak Lah, Bro -->
    <section class="container mx-auto px-4 py-12 text-center max-w-4xl">
      <h2 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">
        Ribet? Nggak Lah, Bro.
      </h2>
      <p class="text-slate-600 text-base max-w-xl mx-auto mb-10">
        Lo main HP berjam-jam bisa, masa latihan 5 menit buat masa depan 'adik' lo nggak sempat?
      </p>

      <div class="grid md:grid-cols-3 gap-6 text-left">
        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div class="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-black mb-4">1</div>
          <h4 class="font-bold text-lg text-slate-900 mb-2">Login Diam-diam</h4>
          <p class="text-slate-600 text-sm leading-relaxed">
            Privasi aman. Nggak perlu ke klinik, nggak perlu tatap muka sama dokter yang bikin canggung.
          </p>
        </div>
        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div class="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-black mb-4">2</div>
          <h4 class="font-bold text-lg text-slate-900 mb-2">Ikuti Video 5 Menit</h4>
          <p class="text-slate-600 text-sm leading-relaxed">
            Bisa sambil duduk di kantor, sambil nyetir, atau sambil nunggu istri dandan. Gak ada yang tau.
          </p>
        </div>
        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div class="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-black mb-4">3</div>
          <h4 class="font-bold text-lg text-slate-900 mb-2">Jadi Raja Ranjang</h4>
          <p class="text-slate-600 text-sm leading-relaxed">
            Bikin pasangan nagih lagi dan lagi. Nikmati durasi yang belum pernah lo rasain sebelumnya.
          </p>
        </div>
      </div>
    </section>

    <!-- Section: 4 E-Book Bonus Best Seller -->
    <section class="container mx-auto px-4 py-12 max-w-5xl">
      <div class="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-300 rounded-3xl p-6 sm:p-10 shadow-lg">
        <div class="text-center mb-8 space-y-2">
          <span class="inline-block px-3 py-1 bg-amber-400 text-amber-950 font-black text-xs uppercase tracking-wider rounded-full">
            🎁 KHUSUS CHECKOUT HARI INI
          </span>
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900">
            Bukan Cuma Aplikasi, Dapat <span class="text-amber-700">4 E-Book Best Seller</span> Gratis!
          </h2>
          <p class="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Total nilai bonus <strong class="text-slate-900">Rp 499.000</strong>. Kami kasih cuma-cuma biar hasil latihan lo makin maksimal.
          </p>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-white p-5 rounded-2xl border border-amber-200 shadow-sm flex flex-col justify-between">
            <div>
              <span class="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-bold rounded mb-2">FREE</span>
              <h4 class="font-bold text-slate-900 text-base">Master Kegel</h4>
              <p class="text-xs text-slate-600 mt-1">Panduan fundamental anatomi & teknik otot.</p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-400 line-through">Rp 99.000</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-amber-200 shadow-sm flex flex-col justify-between">
            <div>
              <span class="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-bold rounded mb-2">FREE</span>
              <h4 class="font-bold text-slate-900 text-base">Superfood Pria</h4>
              <p class="text-xs text-slate-600 mt-1">Daftar makanan alami peningkat hormon.</p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-400 line-through">Rp 129.000</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-amber-200 shadow-sm flex flex-col justify-between">
            <div>
              <span class="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-bold rounded mb-2">FREE</span>
              <h4 class="font-bold text-slate-900 text-base">Napas Stamina</h4>
              <p class="text-xs text-slate-600 mt-1">Teknik napas agar tidak mudah ngos-ngosan.</p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-400 line-through">Rp 149.000</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-amber-200 shadow-sm flex flex-col justify-between">
            <div>
              <span class="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-bold rounded mb-2">FREE</span>
              <h4 class="font-bold text-slate-900 text-base">Kamasutra Pro</h4>
              <p class="text-xs text-slate-600 mt-1">Posisi & trik durasi maksimal di ranjang.</p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-400 line-through">Rp 199.000</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section: Testimoni Jantan (No Sensor) -->
    <section class="container mx-auto px-4 py-12 max-w-5xl">
      <div class="text-center mb-10">
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900">
          Testimoni Jantan (No Sensor)
        </h2>
        <p class="text-slate-600 text-sm sm:text-base mt-1">Cerita asli dari member KegelNesia yang sudah membuktikannya.</p>
      </div>

      <div class="grid md:grid-cols-3 gap-6">
        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div class="text-amber-500 font-bold text-lg">★★★★★</div>
          <p class="text-slate-700 font-medium italic text-sm leading-relaxed">
            "Awalnya gue kira bohong. Gue coba rutin 2 minggu. Gila, kerasnya beda, Bro. Bini sampe nanya gue minum obat apa. Padahal cuma senam doang."
          </p>
          <div class="flex items-center gap-3 pt-2">
            <div class="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-700">R</div>
            <div>
              <div class="font-bold text-slate-900 text-sm">R***, Jakarta</div>
              <div class="text-xs text-slate-500">Member Premium</div>
            </div>
          </div>
        </div>

        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div class="text-amber-500 font-bold text-lg">★★★★★</div>
          <p class="text-slate-700 font-medium italic text-sm leading-relaxed">
            "Gue sering beser, dikit-dikit pipis. Mengganggu banget pas meeting. Ikut modul Intermediate, sekarang udah aman terkendali. Bonusnya, durasi 'main' nambah."
          </p>
          <div class="flex items-center gap-3 pt-2">
            <div class="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-700">A</div>
            <div>
              <div class="font-bold text-slate-900 text-sm">A***, Surabaya</div>
              <div class="text-xs text-slate-500">Member Premium</div>
            </div>
          </div>
        </div>

        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div class="text-amber-500 font-bold text-lg">★★★★★</div>
          <p class="text-slate-700 font-medium italic text-sm leading-relaxed">
            "AI Mentornya ngebantu banget. Gue malu nanya ke dokter soal posisi. Di sini dijawab detail tanpa nge-judge. Worth it parah harganya."
          </p>
          <div class="flex items-center gap-3 pt-2">
            <div class="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-700">D</div>
            <div>
              <div class="font-bold text-slate-900 text-sm">D***, Bandung</div>
              <div class="text-xs text-slate-500">Member Premium</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section: Pricing / Paket Early Bird -->
    <section class="container mx-auto px-4 py-12 max-w-4xl" id="paket-harga">
      <div class="text-center mb-8 space-y-2">
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900">
          Investasi Harga Diri
        </h2>
        <p class="text-slate-600 text-sm sm:text-base">
          Lebih murah dari sekali makan di restoran, tapi nyelamatin muka lo di depan istri seumur hidup.
        </p>
      </div>

      <div class="bg-white rounded-3xl border-2 border-slate-900 shadow-2xl p-6 sm:p-10 relative overflow-hidden">
        <div class="absolute top-0 right-0 bg-red-600 text-white text-xs font-black px-5 py-1.5 rounded-bl-2xl uppercase tracking-wider">
          🔥 Sisa 14 Slot Lagi!
        </div>

        <div class="grid md:grid-cols-2 gap-8 items-center">
          <div class="space-y-4">
            <span class="inline-block px-3 py-1 bg-slate-100 text-slate-700 font-bold text-xs rounded-full">EARLY BIRD</span>
            <h3 class="text-2xl sm:text-3xl font-black text-slate-900">Paket Premium Lifetime</h3>
            <ul class="space-y-3 text-sm text-slate-700 font-medium">
              <li class="flex items-center gap-2.5">
                <span class="text-emerald-600 font-bold">✓</span>
                <span>Akses Selamanya (Cukup Sekali Bayar)</span>
              </li>
              <li class="flex items-center gap-2.5">
                <span class="text-emerald-600 font-bold">✓</span>
                <span>AI Mentor 24/7 (Privat & Rahasia)</span>
              </li>
              <li class="flex items-center gap-2.5">
                <span class="text-emerald-600 font-bold">✓</span>
                <span>Modul Latihan Bertahap (Pemula - Ahli)</span>
              </li>
              <li class="flex items-center gap-2.5">
                <span class="text-emerald-600 font-bold">✓</span>
                <span>Bonus 4 E-Book Best Seller Gratis</span>
              </li>
            </ul>
          </div>

          <div class="text-center md:text-right space-y-3 bg-slate-50 md:bg-transparent p-6 md:p-0 rounded-2xl">
            <div class="text-sm text-slate-400 line-through font-bold">Harga Normal Rp 499.000</div>
            <div class="flex items-baseline justify-center md:justify-end gap-1">
              <span class="text-xl font-bold text-slate-900">Rp</span>
              <span class="text-5xl sm:text-6xl font-black text-slate-900 tracking-tight">${Math.floor(price / 1000)}</span>
              <span class="text-xl font-bold text-slate-900">.000</span>
            </div>
            <p class="text-xs text-red-600 font-bold animate-pulse">
              ⚡ Harga naik saat slot habis!
            </p>
            <div class="pt-4">
              <a href="#/bayar" class="block w-full py-4 px-6 bg-slate-900 hover:bg-slate-800 text-white text-lg font-extrabold rounded-2xl shadow-xl transition-all hover:scale-[1.02] text-center">
                Amankan Slot Promo →
              </a>
              <p class="mt-3 text-xs text-slate-500">
                Garansi uang kembali kalau lo nggak ngerasa lebih jantan. (Tapi pasti ngerasa).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section: FAQ Yang Sering Lo Tanya -->
    <section class="container mx-auto px-4 max-w-3xl py-12">
      <div class="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
        <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 text-center mb-6">
          Yang Sering Lo Tanya (Padahal Udah Jelas)
        </h2>
        
        <div class="divide-y divide-slate-100">
          
          <details class="group py-4" open>
            <summary class="flex items-start justify-between gap-4 cursor-pointer list-none font-bold text-slate-800">
              <span class="flex-1">Apakah ini aman? Nggak bikin 'patah'?</span>
              <span class="text-slate-400 transition-transform group-open:rotate-180">▼</span>
            </summary>
            <p class="text-slate-600 mt-2 text-sm leading-relaxed">
              Aman 100%. Ini senam otot, bukan angkat beban pake 'itu'. Justru ini direkomendasikan dokter urologi buat kesehatan prostat.
            </p>
          </details>

          <details class="group py-4">
            <summary class="flex items-start justify-between gap-4 cursor-pointer list-none font-bold text-slate-800">
              <span class="flex-1">Bayarnya gimana? Kapan aksesnya aktif?</span>
              <span class="text-slate-400 transition-transform group-open:rotate-180">▼</span>
            </summary>
            <p class="text-slate-600 mt-2 text-sm leading-relaxed">
              Bayar praktis lewat QRIS dari e-wallet (GoPay, OVO, DANA, ShopeePay) atau m-Banking apa pun. Habis itu kirim bukti bayarnya di halaman pembayaran, atau konfirmasi lewat WhatsApp. Akun lo langsung diaktifkan admin setelah bukti diterima.
            </p>
          </details>

          <details class="group py-4">
            <summary class="flex items-start justify-between gap-4 cursor-pointer list-none font-bold text-slate-800">
              <span class="flex-1">Ada biaya bulanan nggak?</span>
              <span class="text-slate-400 transition-transform group-open:rotate-180">▼</span>
            </summary>
            <p class="text-slate-600 mt-2 text-sm leading-relaxed">
              Nggak ada. Sekali bayar ${rp(price)}, aksesnya selamanya.
            </p>
          </details>

          <details class="group py-4">
            <summary class="flex items-start justify-between gap-4 cursor-pointer list-none font-bold text-slate-800">
              <span class="flex-1">Bisa dipakai di iPhone?</span>
              <span class="text-slate-400 transition-transform group-open:rotate-180">▼</span>
            </summary>
            <p class="text-slate-600 mt-2 text-sm leading-relaxed">
              Bisa. KegelNesia dibuka lewat browser, jadi jalan di Android maupun iPhone. Bisa juga dipasang ke layar utama biar kayak aplikasi biasa.
            </p>
          </details>

          <details class="group py-4">
            <summary class="flex items-start justify-between gap-4 cursor-pointer list-none font-bold text-slate-800">
              <span class="flex-1">Videonya ada berapa? Isinya apa aja?</span>
              <span class="text-slate-400 transition-transform group-open:rotate-180">▼</span>
            </summary>
            <p class="text-slate-600 mt-2 text-sm leading-relaxed">
              Ada video panduan di 3 level: Pemula, Menengah, dan Ahli. Plus timer pemandu otomatis, AI Mentor 24/7, dan panduan gerakan.
            </p>
          </details>

          <details class="group py-4">
            <summary class="flex items-start justify-between gap-4 cursor-pointer list-none font-bold text-slate-800">
              <span class="flex-1">Berapa lama sampai kerasa hasilnya?</span>
              <span class="text-slate-400 transition-transform group-open:rotate-180">▼</span>
            </summary>
            <p class="text-slate-600 mt-2 text-sm leading-relaxed">
              Tiap orang beda. Otot dasar panggul umumnya butuh 2-4 minggu latihan rutin buat menguat, jadi kuncinya konsisten tiap hari.
            </p>
          </details>

          <details class="group py-4">
            <summary class="flex items-start justify-between gap-4 cursor-pointer list-none font-bold text-slate-800">
              <span class="flex-1">Kalau gue sibuk banget gimana?</span>
              <span class="text-slate-400 transition-transform group-open:rotate-180">▼</span>
            </summary>
            <p class="text-slate-600 mt-2 text-sm leading-relaxed">
              Itu alasan aplikasi ini dibuat. Latihan cuma 3-5 menit/sesi. Bisa pas bangun tidur, pas di WC, atau pas nyetir. Nggak ada alasan nggak sempat.
            </p>
          </details>

          <details class="group py-4">
            <summary class="flex items-start justify-between gap-4 cursor-pointer list-none font-bold text-slate-800">
              <span class="flex-1">Data gue aman nggak? Malu kalau ketahuan.</span>
              <span class="text-slate-400 transition-transform group-open:rotate-180">▼</span>
            </summary>
            <p class="text-slate-600 mt-2 text-sm leading-relaxed">
              Aman, Bro. Kita pakai enkripsi standar. Nama di tagihan juga disamarkan. Lo latihan di HP lo sendiri, siapa yang tau?
            </p>
          </details>

        </div>
      </div>
    </section>

    <!-- Section: Bottom Final Urgency Banner -->
    <section class="container mx-auto px-4 py-12 max-w-4xl text-center">
      <div class="bg-gradient-to-r from-red-600 via-orange-600 to-red-600 rounded-3xl p-8 sm:p-12 text-white shadow-2xl space-y-5">
        <h2 class="text-3xl sm:text-4xl font-black">Masih Mikir?</h2>
        <p class="text-slate-100 text-base max-w-xl mx-auto leading-relaxed">
          Sementara lo mikir, puluhan pria lain udah ambil promo ini hari ini. Jangan sampai lo nyesel pas promo habis dan harga balik ke Rp 499.000.
        </p>
        <div class="pt-2">
          <a href="#/bayar" class="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 font-extrabold text-lg rounded-2xl shadow-xl hover:bg-slate-100 transition-all hover:scale-105">
            Ambil Promo Rp ${price.toLocaleString('id-ID')} Sekarang →
          </a>
        </div>
      </div>
    </section>

    <!-- Floating Sticky Bottom CTA Bar on Mobile -->
    <div class="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 p-3 z-50 flex items-center justify-between px-5 shadow-2xl">
      <div>
        <div class="text-[10px] text-red-400 font-bold flex items-center gap-1 animate-pulse">
          🔥 Sisa 14 Slot!
        </div>
        <div class="font-bold text-white text-sm">
          Rp ${price.toLocaleString('id-ID')} <span class="text-slate-400 line-through text-xs ml-1">499rb</span>
        </div>
      </div>
      <a href="#/bayar" class="bg-red-600 hover:bg-red-500 text-white font-bold px-5 py-2.5 rounded-xl text-sm shadow-lg">
        Ambil Slot →
      </a>
    </div>

  </div>`
}

// Function to bind interactions on the landing page
export function bindLandingInteractions(v) {
  // Tab Visual Proof
  const btnTab1 = v.querySelector('#btnTabVisual1')
  const btnTab2 = v.querySelector('#btnTabVisual2')
  const imgVisual = v.querySelector('#imgVisualProof')

  if (btnTab1 && btnTab2 && imgVisual) {
    btnTab1.onclick = () => {
      btnTab1.className = 'px-5 py-2.5 rounded-xl font-bold text-sm transition-all bg-white text-slate-900 shadow-sm'
      btnTab2.className = 'px-5 py-2.5 rounded-xl font-bold text-sm transition-all text-slate-600 hover:text-slate-900'
      imgVisual.src = '/lp/bukti-visual-1.webp'
    }
    btnTab2.onclick = () => {
      btnTab2.className = 'px-5 py-2.5 rounded-xl font-bold text-sm transition-all bg-white text-slate-900 shadow-sm'
      btnTab1.className = 'px-5 py-2.5 rounded-xl font-bold text-sm transition-all text-slate-600 hover:text-slate-900'
      imgVisual.src = '/lp/bukti-visual-2.webp'
    }
  }

  // Muscle Stage Selector
  const stages = [
    { label: 'Lemah', desc: 'Sulit Ereksi & Cepet Keluar', img: '/lp/otot-pc-lemah.webp', color: 'text-red-400', btnClass: 'bg-red-500/20 text-red-400 border-red-500' },
    { label: 'Normal', desc: 'Durasi Standar, Kadang Lelah', img: '/lp/otot-pc-normal.webp', color: 'text-amber-400', btnClass: 'bg-amber-500/20 text-amber-400 border-amber-500' },
    { label: 'Kuat', desc: 'Keras Maksimal & Tahan Lama', img: '/lp/otot-pc-kuat.webp', color: 'text-emerald-400', btnClass: 'bg-emerald-500/20 text-emerald-400 border-emerald-500' },
    { label: 'Terlatih', desc: 'Kontrol Penuh (Multi Orgasme)', img: '/lp/otot-pc-terlatih.webp', color: 'text-cyan-400', btnClass: 'bg-cyan-500/20 text-cyan-400 border-cyan-500' }
  ]

  const stageBtns = v.querySelectorAll('.stage-btn')
  const stageImg = v.querySelector('#stageImg')
  const stageDesc = v.querySelector('#stageDesc')

  stageBtns.forEach(btn => {
    btn.onclick = () => {
      const idx = +btn.dataset.stage
      stageBtns.forEach(b => {
        b.className = 'stage-btn py-2 px-1 rounded-xl text-xs font-bold border transition-all bg-slate-900 text-slate-400 border-slate-800'
      })
      const cur = stages[idx]
      btn.className = `stage-btn py-2 px-1 rounded-xl text-xs font-bold border transition-all ${cur.btnClass} active`
      if (stageImg) stageImg.src = cur.img
      if (stageDesc) {
        stageDesc.textContent = cur.desc
        stageDesc.className = `text-sm font-bold ${cur.color}`
      }
    }
  })
}

