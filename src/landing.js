// Landing page rapi, responsif, & ringan seperti kegelnesia.web.app
export function renderLanding(st, rp) {
  const price = st.cfg?.price || 129000
  const priceFormatted = price.toLocaleString('id-ID')
  const priceK = Math.floor(price / 1000)

  return `
  <div class="lp">
    <!-- Top Announcement Banner -->
    <div class="lp-banner">
      🔥 PROMO LAUNCHING: Diskon 80% Khusus 100 Orang Pertama!
    </div>

    <!-- Hero Section -->
    <section class="lp-hero">
      <div class="lp-wrap lp-hero-grid">
        <div class="lp-hero-left">
          <div class="lp-pill-red">
            <span>★</span>
            <span>Rahasia Stamina Pria</span>
          </div>

          <h1 class="lp-hero-h1">
            Satu Latihan Ini Buat Kamu<br>
            <span class="lp-grad-text">Kuat Beronde-ronde</span>
          </h1>

          <p class="lp-hero-lead">
            Gak perlu obat kuat yang bikin jantung berdebar. Cukup 5 menit sehari latih otot PC, durasi nambah berkali-kali lipat secara alami &amp; permanen.
          </p>

          <div class="lp-cta-row">
            <a href="#/bayar" class="lp-btn-primary">Mulai Sekarang →</a>
            <a href="#/login" class="lp-btn-secondary">Sudah Punya Akun</a>
          </div>

          <div class="lp-trust-meta">
            <div>⚡ Sekali bayar · Akses selamanya · Garansi uang kembali</div>
            <div>
              <button type="button" id="btnScrollDetail" class="lp-scroll-link">
                Lihat dulu detail programnya ↓
              </button>
            </div>
          </div>

          <div class="lp-quiz-box">
            <div>
              <div class="lp-quiz-title">Otot PC kamu kuat atau lemah?</div>
              <div class="lp-quiz-sub">Cek dengan panduan 60 detik. Gratis.</div>
            </div>
            <a href="#/bayar" class="lp-quiz-btn">Cek Sekarang →</a>
          </div>

          <div class="lp-social">
            <div class="lp-avatars">
              <div class="lp-avatar lp-av-blue">R</div>
              <div class="lp-avatar lp-av-green">A</div>
              <div class="lp-avatar lp-av-amber">D</div>
              <div class="lp-avatar lp-av-purple">B</div>
            </div>
            <span>Bergabung dengan <b style="color:#fff">12,450+ Pria</b> lainnya</span>
          </div>
        </div>

        <div class="lp-hero-right">
          <div class="lp-phone-frame">
            <div class="lp-phone-screen">
              <img src="/lp/hero-demo-poster.webp" alt="Visualisasi Latihan Kegel" width="640" height="1386" fetchpriority="high" decoding="async">
              <div class="lp-phone-badge">
                <div class="lp-phone-play">▶</div>
                <div>
                  <div class="lp-phone-badge-kicker">Target Latihan</div>
                  <div class="lp-phone-badge-title">Durasi Tanpa Batas</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Logos / Social Proof Citations -->
    <section class="lp-logos">
      <div class="lp-logos-kicker">Metode Ilmiah Yang Didukung Oleh Riset</div>
      <div class="lp-logos-list">
        <div>📰 Urologi Daily</div>
        <div>🩺 Men's Health Journal</div>
        <div>🏆 Top Fitness App</div>
      </div>
    </section>

    <!-- Section: Masih Butuh Bukti Visual? -->
    <section class="lp-sec" id="detail-program">
      <div class="lp-wrap" style="text-align:center">
        <div class="lp-head">
          <h2 class="lp-h2">Masih Butuh Bukti Visual?</h2>
          <p class="lp-sub">
            Jangan cuma dibayangin. Lihat bedanya antara otot yang <strong style="color:#dc2626">loyo</strong> dan otot yang <strong style="color:#059669">terlatih</strong>. Ini bukan sulap, ini mekanik tubuh.
          </p>
        </div>

        <div class="lp-tabs">
          <button type="button" id="btnTabVisual1" class="lp-tab-btn active">Perbandingan Otot</button>
          <button type="button" id="btnTabVisual2" class="lp-tab-btn">Mekanisme Kontraksi</button>
        </div>

        <div class="lp-visual-card">
          <img id="imgVisualProof" src="/lp/bukti-visual-1.webp" alt="Visualisasi Kekuatan Otot Panggul" width="1280" height="698" loading="lazy" decoding="async">
          <p class="lp-visual-caption">
            Visualisasi: Bagaimana otot PC menahan aliran darah dan mengontrol ejakulasi.
          </p>
        </div>
      </div>
    </section>

    <!-- Section: Tanda Otot PC Lemah -->
    <section class="lp-sec">
      <div class="lp-wrap">
        <div class="lp-head">
          <span style="display:inline-block;padding:4px 12px;border-radius:999px;background:#fee2e2;color:#dc2626;font-size:0.74rem;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;margin-bottom:10px">
            Tanda-Tanda Otot Loyo
          </span>
          <h2 class="lp-h2">"Ah nggak kok, saya masih kuat."</h2>
          <p class="lp-sub">Coba cek 3 tanda di bawah ini, apakah sering lo rasakan diam-diam?</p>
        </div>

        <div class="lp-grid-3">
          <div class="lp-card">
            <div class="lp-icon-box lp-ic-red">⏱️</div>
            <h3>Durasi Iklan YouTube</h3>
            <p>Baru mulai udah pengen selesai, belum apa-apa udah "Skip Ad". Pasangan baru mau panas, lo udah minta ampun.</p>
          </div>
          <div class="lp-card">
            <div class="lp-icon-box lp-ic-amber">🩹</div>
            <h3>Lembek Kayak Tahu</h3>
            <p>Niat hati mau 'tempur', tapi senjata cuma setengah keras. Kadang malah mogok di tengah jalan. Memalukan.</p>
          </div>
          <div class="lp-card">
            <div class="lp-icon-box lp-ic-blue">🚽</div>
            <h3>Beser Kayak Kakek-kakek</h3>
            <p>Dikit-dikit ke WC. Batuk dikit, 'cepu' keluar di celana. Otot panggulmu lemah, Bro. Kencangin lagi.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section: Perbandingan Obat vs KegelNesia -->
    <section class="lp-sec">
      <div class="lp-wrap lp-wrap-md">
        <div class="lp-dark-box">
          <div class="lp-head" style="margin-bottom:18px">
            <h2 class="lp-h2">Kenapa Harus Capek Latihan Kalau Ada Obat?</h2>
            <p class="lp-sub">Simple. Karena lo mau hasil permanen dan aman, bukan hasil instan yang bikin ginjal lo jebol. Lihat bedanya.</p>
          </div>

          <div class="lp-cmp-wrap">
            <table class="lp-cmp-table">
              <thead>
                <tr>
                  <th>Perbandingan</th>
                  <th class="col-bad">Obat Kuat / Oles</th>
                  <th class="col-good">KegelNesia (Latihan)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Efek Samping</td>
                  <td class="col-bad">Jantung berdebar, muka merah, pusing</td>
                  <td class="col-good">✓ 100% Aman &amp; Sehat</td>
                </tr>
                <tr>
                  <td>Durasi Hasil</td>
                  <td class="col-bad">2–3 jam saja (besok loyo lagi)</td>
                  <td class="col-good">✓ Permanen (Seumur Hidup)</td>
                </tr>
                <tr>
                  <td>Biaya</td>
                  <td class="col-bad">Beli terus tiap mau main</td>
                  <td class="col-good">✓ Sekali Bayar (Hemat Jutaan)</td>
                </tr>
                <tr>
                  <td>Kontrol Ejakulasi</td>
                  <td class="col-bad">Kebal / mati rasa palsu</td>
                  <td class="col-good">✓ Kontrol Penuh Otot PC</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="text-align:center">
            <a href="#/bayar" class="lp-btn-emerald">Pilih Cara Sehat &amp; Permanen →</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Section: Ini Bukan Senam Ibu Hamil. Ini Bengkel Jantan -->
    <section class="lp-sec-white">
      <div class="lp-wrap">
        <div class="lp-grid-2">
          <div style="display:flex;flex-direction:column;gap:18px">
            <h2 class="lp-h2">
              Ini Bukan Senam Ibu Hamil.<br>
              <span style="color:#dc2626">Ini Bengkel Jantan.</span>
            </h2>
            <p style="font-size:1rem;line-height:1.65;color:#475569">
              Kegel bukan cuma buat wanita pasca lahiran. Itu mitos. Kegel adalah satu-satunya cara ilmiah buat bikin otot PC (Pubococcygeus) kamu sekeras baja.
            </p>
            <div style="display:flex;flex-direction:column;gap:12px">
              <div class="lp-check-card">
                <div class="lp-check-circle">✓</div>
                <div>
                  <h4>Kontrol Penuh</h4>
                  <p>Lo yang nentuin kapan harus 'keluar', bukan refleks tubuh lo.</p>
                </div>
              </div>
              <div class="lp-check-card">
                <div class="lp-check-circle">✓</div>
                <div>
                  <h4>Aliran Darah Lancar</h4>
                  <p>Lebih banyak darah ke 'tongkat' = Ukuran maksimal &amp; keras maksimal.</p>
                </div>
              </div>
            </div>
          </div>

          <div class="lp-stats-card">
            <h3>Apa Kata Riset? (Bukan Kata Dukun)</h3>
            <div class="lp-stat-item">
              <div class="lp-stat-num" style="color:#f87171">80%</div>
              <p class="lp-stat-desc">Peningkatan durasi seks pada pria yang rutin Kegel selama 8 minggu.</p>
            </div>
            <div class="lp-stat-item">
              <div class="lp-stat-num" style="color:#fb923c">75%</div>
              <p class="lp-stat-desc">Pria dengan ED ringan sembuh total tanpa obat-obatan kimia.</p>
            </div>
            <div class="lp-stat-item">
              <div class="lp-stat-num" style="color:#34d399">100%</div>
              <p class="lp-stat-desc">Aman dari efek samping jantung berdebar atau muka merah.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section: Strong Inside Out & Status Otot PC -->
    <section class="lp-sec">
      <div class="lp-wrap">
        <div class="lp-dark-box">
          <div class="lp-grid-2">
            <div style="display:flex;flex-direction:column;gap:18px;align-items:flex-start">
              <div class="lp-pill-red" style="text-transform:uppercase;letter-spacing:0.06em;font-size:0.74rem">
                Strong Inside Out
              </div>
              <h2 class="lp-h2">
                Percuma Badan Kekar Kalau <span style="color:#f87171">'Adik'</span> Lo Kerdil.
              </h2>
              <p style="font-size:0.96rem;line-height:1.65;color:#cbd5e1">
                Banyak cowok nge-gym tiap hari buat gedein <strong style="color:#fff">bicep</strong>, tapi lupa ngelatih satu-satunya otot yang bikin mereka disebut <strong style="color:#fff">Pria Sejati</strong>. Jangan jadi singa di gym tapi kucing di ranjang.
              </p>
              <div class="lp-secret-box">
                <span class="lp-secret-kicker">Tombol Rahasia</span>
                <p style="font-size:0.88rem;line-height:1.6;color:#cbd5e1">
                  Namanya Otot PC (Pubococcygeus). Ini biang kerok kenapa lo cepet keluar atau susah keras. Kalau dia lemah, kelar hidup lo.
                </p>
              </div>
              <a href="#/bayar" class="lp-btn-primary">Latih Otot Dalam Sekarang →</a>
            </div>

            <div class="lp-stage-panel">
              <span class="lp-stage-kicker">Status Otot PC Lo di Level Mana?</span>
              <div class="lp-stage-tabs">
                <button type="button" class="lp-stage-btn is-red" data-stage="0">Lemah</button>
                <button type="button" class="lp-stage-btn" data-stage="1">Normal</button>
                <button type="button" class="lp-stage-btn" data-stage="2">Kuat</button>
                <button type="button" class="lp-stage-btn" data-stage="3">Terlatih</button>
              </div>
              <div class="lp-stage-img-wrap">
                <img id="stageImg" src="/lp/otot-pc-lemah.webp" alt="Status Otot PC" width="1408" height="768" loading="lazy" decoding="async">
              </div>
              <div id="stageDesc" class="lp-stage-desc" style="color:#f87171">
                Sulit Ereksi &amp; Cepet Keluar
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section: Ribet? Nggak Lah, Bro -->
    <section class="lp-sec">
      <div class="lp-wrap lp-wrap-md">
        <div class="lp-head">
          <h2 class="lp-h2">Ribet? Nggak Lah, Bro.</h2>
          <p class="lp-sub">Lo main HP berjam-jam bisa, masa latihan 5 menit buat masa depan 'adik' lo nggak sempat?</p>
        </div>

        <div class="lp-grid-3">
          <div class="lp-card">
            <div class="lp-step-num">1</div>
            <h3>Login Diam-diam</h3>
            <p>Privasi aman. Nggak perlu ke klinik, nggak perlu tatap muka sama dokter yang bikin canggung.</p>
          </div>
          <div class="lp-card">
            <div class="lp-step-num">2</div>
            <h3>Ikuti Video 5 Menit</h3>
            <p>Bisa sambil duduk di kantor, sambil nyetir, atau sambil nunggu istri dandan. Gak ada yang tau.</p>
          </div>
          <div class="lp-card">
            <div class="lp-step-num">3</div>
            <h3>Jadi Raja Ranjang</h3>
            <p>Bikin pasangan nagih lagi dan lagi. Nikmati durasi yang belum pernah lo rasain sebelumnya.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section: 4 E-Book Bonus Best Seller -->
    <section class="lp-sec">
      <div class="lp-wrap">
        <div class="lp-bonus-box">
          <div class="lp-head" style="margin-bottom:0">
            <span class="lp-bonus-pill">🎁 Khusus Checkout Hari Ini</span>
            <h2 class="lp-h2">
              Bukan Cuma Aplikasi, Dapat <span style="color:#b45309">4 E-Book Best Seller</span> Gratis!
            </h2>
            <p class="lp-sub">
              Total nilai bonus <strong style="color:#0f172a">Rp 499.000</strong>. Kami kasih cuma-cuma biar hasil latihan lo makin maksimal.
            </p>
          </div>

          <div class="lp-grid-4">
            <div class="lp-ebook-card">
              <div>
                <span class="lp-free-tag">FREE</span>
                <h4>Master Kegel</h4>
                <p>Panduan fundamental anatomi &amp; teknik otot.</p>
              </div>
              <div class="lp-ebook-price">Rp 99.000</div>
            </div>
            <div class="lp-ebook-card">
              <div>
                <span class="lp-free-tag">FREE</span>
                <h4>Superfood Pria</h4>
                <p>Daftar makanan alami peningkat hormon.</p>
              </div>
              <div class="lp-ebook-price">Rp 129.000</div>
            </div>
            <div class="lp-ebook-card">
              <div>
                <span class="lp-free-tag">FREE</span>
                <h4>Napas Stamina</h4>
                <p>Teknik napas agar tidak mudah ngos-ngosan.</p>
              </div>
              <div class="lp-ebook-price">Rp 149.000</div>
            </div>
            <div class="lp-ebook-card">
              <div>
                <span class="lp-free-tag">FREE</span>
                <h4>Kamasutra Pro</h4>
                <p>Posisi &amp; trik durasi maksimal di ranjang.</p>
              </div>
              <div class="lp-ebook-price">Rp 199.000</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section: Testimoni Jantan (No Sensor) -->
    <section class="lp-sec">
      <div class="lp-wrap">
        <div class="lp-head">
          <h2 class="lp-h2">Testimoni Jantan (No Sensor)</h2>
          <p class="lp-sub">Cerita asli dari member KegelNesia yang sudah membuktikannya.</p>
        </div>

        <div class="lp-grid-3">
          <div class="lp-card">
            <div class="lp-stars">★★★★★</div>
            <p class="lp-quote">"Awalnya gue kira bohong. Gue coba rutin 2 minggu. Gila, kerasnya beda, Bro. Bini sampe nanya gue minum obat apa. Padahal cuma senam doang."</p>
            <div class="lp-testi-user">
              <div class="lp-testi-av">R</div>
              <div>
                <div class="lp-testi-name">R***, Jakarta</div>
                <div class="lp-testi-role">Member Premium</div>
              </div>
            </div>
          </div>

          <div class="lp-card">
            <div class="lp-stars">★★★★★</div>
            <p class="lp-quote">"Gue sering beser, dikit-dikit pipis. Mengganggu banget pas meeting. Ikut modul Intermediate, sekarang udah aman terkendali. Bonusnya, durasi 'main' nambah."</p>
            <div class="lp-testi-user">
              <div class="lp-testi-av">A</div>
              <div>
                <div class="lp-testi-name">A***, Surabaya</div>
                <div class="lp-testi-role">Member Premium</div>
              </div>
            </div>
          </div>

          <div class="lp-card">
            <div class="lp-stars">★★★★★</div>
            <p class="lp-quote">"AI Mentornya ngebantu banget. Gue malu nanya ke dokter soal posisi. Di sini dijawab detail tanpa nge-judge. Worth it parah harganya."</p>
            <div class="lp-testi-user">
              <div class="lp-testi-av">D</div>
              <div>
                <div class="lp-testi-name">D***, Bandung</div>
                <div class="lp-testi-role">Member Premium</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section: Pricing / Paket Early Bird -->
    <section class="lp-sec" id="paket-harga">
      <div class="lp-wrap lp-wrap-md">
        <div class="lp-head">
          <h2 class="lp-h2">Investasi Harga Diri</h2>
          <p class="lp-sub">Lebih murah dari sekali makan di restoran, tapi nyelamatin muka lo di depan istri seumur hidup.</p>
        </div>

        <div class="lp-pricing-card">
          <div class="lp-slot-ribbon">🔥 Sisa 14 Slot Lagi!</div>
          <div class="lp-grid-2">
            <div>
              <span class="lp-early-tag">EARLY BIRD</span>
              <h3 class="lp-pkg-h3">Paket Premium Lifetime</h3>
              <ul class="lp-pkg-ul">
                <li><span class="ck">✓</span><span>Akses Selamanya (Cukup Sekali Bayar)</span></li>
                <li><span class="ck">✓</span><span>AI Mentor 24/7 (Privat &amp; Rahasia)</span></li>
                <li><span class="ck">✓</span><span>Modul Latihan Bertahap (Pemula - Ahli)</span></li>
                <li><span class="ck">✓</span><span>Bonus 4 E-Book Best Seller Gratis</span></li>
              </ul>
            </div>

            <div class="lp-price-col">
              <div class="lp-strike">Harga Normal Rp 499.000</div>
              <div class="lp-price-big">
                <span class="rp">Rp</span>
                <span class="num" id="lpPriceK">${priceK}</span>
                <span class="k">.000</span>
              </div>
              <div class="lp-urgency-note">⚡ Harga naik saat slot habis!</div>
              <a href="#/bayar" class="lp-btn-dark">Amankan Slot Promo →</a>
              <p class="lp-guarantee-note">Garansi uang kembali kalau lo nggak ngerasa lebih jantan. (Tapi pasti ngerasa).</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section: FAQ -->
    <section class="lp-sec">
      <div class="lp-wrap lp-wrap-sm">
        <div class="lp-faq-card">
          <h2 class="lp-h2" style="text-align:center">Yang Sering Lo Tanya (Padahal Udah Jelas)</h2>
          <div class="lp-faq-list">
            <details class="lp-faq-item" open>
              <summary><span>Apakah ini aman? Nggak bikin 'patah'?</span><span class="lp-faq-arrow">▼</span></summary>
              <p>Aman 100%. Ini senam otot, bukan angkat beban pake 'itu'. Justru ini direkomendasikan dokter urologi buat kesehatan prostat.</p>
            </details>
            <details class="lp-faq-item">
              <summary><span>Bayarnya gimana? Kapan aksesnya aktif?</span><span class="lp-faq-arrow">▼</span></summary>
              <p>Bayar praktis lewat QRIS dari e-wallet (GoPay, OVO, DANA, ShopeePay) atau m-Banking apa pun. Habis itu kirim bukti bayarnya di halaman pembayaran, atau konfirmasi lewat WhatsApp. Akun lo langsung diaktifkan admin setelah bukti diterima.</p>
            </details>
            <details class="lp-faq-item">
              <summary><span>Ada biaya bulanan nggak?</span><span class="lp-faq-arrow">▼</span></summary>
              <p>Nggak ada. Sekali bayar <span id="lpFaqPrice">${rp(price)}</span>, aksesnya selamanya.</p>
            </details>
            <details class="lp-faq-item">
              <summary><span>Bisa dipakai di iPhone?</span><span class="lp-faq-arrow">▼</span></summary>
              <p>Bisa. KegelNesia dibuka lewat browser, jadi jalan di Android maupun iPhone. Bisa juga dipasang ke layar utama biar kayak aplikasi biasa.</p>
            </details>
            <details class="lp-faq-item">
              <summary><span>Videonya ada berapa? Isinya apa aja?</span><span class="lp-faq-arrow">▼</span></summary>
              <p>Ada video panduan di 3 level: Pemula, Menengah, dan Ahli. Plus timer pemandu otomatis, AI Mentor 24/7, dan panduan gerakan.</p>
            </details>
            <details class="lp-faq-item">
              <summary><span>Berapa lama sampai kerasa hasilnya?</span><span class="lp-faq-arrow">▼</span></summary>
              <p>Tiap orang beda. Otot dasar panggul umumnya butuh 2–4 minggu latihan rutin buat menguat, jadi kuncinya konsisten tiap hari.</p>
            </details>
            <details class="lp-faq-item">
              <summary><span>Kalau gue sibuk banget gimana?</span><span class="lp-faq-arrow">▼</span></summary>
              <p>Itu alasan aplikasi ini dibuat. Latihan cuma 3–5 menit/sesi. Bisa pas bangun tidur, pas di WC, atau pas nyetir. Nggak ada alasan nggak sempat.</p>
            </details>
            <details class="lp-faq-item">
              <summary><span>Data gue aman nggak? Malu kalau ketahuan.</span><span class="lp-faq-arrow">▼</span></summary>
              <p>Aman, Bro. Kita pakai enkripsi standar. Nama di tagihan juga disamarkan. Lo latihan di HP lo sendiri, siapa yang tau?</p>
            </details>
          </div>
        </div>
      </div>
    </section>

    <!-- Section: Bottom Final Urgency Banner -->
    <section class="lp-sec">
      <div class="lp-wrap lp-wrap-md">
        <div class="lp-final-box">
          <h2>Masih Mikir?</h2>
          <p>Sementara lo mikir, puluhan pria lain udah ambil promo ini hari ini. Jangan sampai lo nyesel pas promo habis dan harga balik ke Rp 499.000.</p>
          <a href="#/bayar" class="lp-btn-white" id="lpFinalBtn">Ambil Promo Rp ${priceFormatted} Sekarang →</a>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="lp-foot">
      © KegelNesia · Program kebugaran pria, bukan pengganti saran dokter. · <a href="#/admin" style="color:#64748b;text-decoration:underline">Admin</a>
    </footer>

    <!-- Floating Sticky Bottom CTA Bar on Mobile -->
    <div class="lp-sticky-bar">
      <div>
        <div class="lp-sticky-slot">🔥 Sisa 14 Slot!</div>
        <div class="lp-sticky-price" id="lpStickyPrice">
          Rp ${priceFormatted} <span>499rb</span>
        </div>
      </div>
      <a href="#/bayar" class="lp-sticky-btn">Ambil Slot →</a>
    </div>
  </div>`
}

// Function to bind interactions on the landing page
export function bindLandingInteractions(v) {
  // Smooth scroll without altering location.hash (prevents hash router reload!)
  const scrollBtn = v.querySelector('#btnScrollDetail')
  if (scrollBtn) {
    scrollBtn.onclick = () => {
      v.querySelector('#detail-program')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  // Tab Visual Proof
  const btnTab1 = v.querySelector('#btnTabVisual1')
  const btnTab2 = v.querySelector('#btnTabVisual2')
  const imgVisual = v.querySelector('#imgVisualProof')

  if (btnTab1 && btnTab2 && imgVisual) {
    btnTab1.onclick = () => {
      btnTab1.classList.add('active')
      btnTab2.classList.remove('active')
      imgVisual.src = '/lp/bukti-visual-1.webp'
    }
    btnTab2.onclick = () => {
      btnTab2.classList.add('active')
      btnTab1.classList.remove('active')
      imgVisual.src = '/lp/bukti-visual-2.webp'
    }
  }

  // Muscle Stage Selector
  const stages = [
    { desc: "Sulit Ereksi & Cepet Keluar", img: '/lp/otot-pc-lemah.webp', color: '#f87171', activeClass: 'is-red' },
    { desc: 'Durasi Standar, Kadang Lelah', img: '/lp/otot-pc-normal.webp', color: '#fbbf24', activeClass: 'is-amber' },
    { desc: 'Keras Maksimal & Tahan Lama', img: '/lp/otot-pc-kuat.webp', color: '#34d399', activeClass: 'is-green' },
    { desc: 'Kontrol Penuh (Multi Orgasme)', img: '/lp/otot-pc-terlatih.webp', color: '#22d3ee', activeClass: 'is-cyan' }
  ]

  const stageBtns = v.querySelectorAll('.lp-stage-btn')
  const stageImg = v.querySelector('#stageImg')
  const stageDesc = v.querySelector('#stageDesc')

  stageBtns.forEach(btn => {
    btn.onclick = () => {
      const idx = +btn.dataset.stage
      const cur = stages[idx]
      stageBtns.forEach(b => {
        b.className = 'lp-stage-btn'
      })
      btn.classList.add(cur.activeClass)
      if (stageImg) stageImg.src = cur.img
      if (stageDesc) {
        stageDesc.textContent = cur.desc
        stageDesc.style.color = cur.color
      }
    }
  })
}
