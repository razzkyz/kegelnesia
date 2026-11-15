import { createClient } from '@supabase/supabase-js'
import './kegelnesia.css'
import './style.css'
import { renderLanding, bindLandingInteractions } from './landing.js'

const sb = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY)
const app = document.getElementById('app')
const rp = n => 'Rp ' + Number(n).toLocaleString('id-ID')
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const tgl = d => new Date(d).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })

let st = { user: null, profile: null, cfg: null }, timer = null

async function load() {
  const { data: { session } } = await sb.auth.getSession()
  st.user = session?.user ?? null
  st.profile = st.user ? (await sb.from('profiles').select('*').eq('id', st.user.id).single()).data : null
  st.cfg = (await sb.from('settings').select('*').single()).data || {
    price: 129000,
    bank_name: 'BCA',
    bank_account: '1234567890',
    bank_holder: 'KegelNesia',
    whatsapp_number: '6281234567890'
  }
}

const nav = () => `<header class="nav"><a href="#/" class="logo" style="display:flex;align-items:center;gap:4px;text-decoration:none"><span style="color:#dc2626;font-weight:900;font-size:1.45rem">Kegel</span><span style="color:#0f172a;font-weight:900;font-size:1.45rem">Nesia</span></a><nav>${st.user
  ? `${st.profile?.role === 'admin' ? '<a href="#/admin">Admin</a>' : ''}<a href="#/belajar">Latihan</a><button id="out" class="link">Keluar</button>`
  : `<a href="#/login" style="font-weight:700">Masuk</a><a class="btn sm" href="#/bayar" style="background:#dc2626;color:#fff;font-weight:700">Ambil Promo</a>`}</nav></header>`

async function route() {
  clearInterval(timer)
  await load()
  const r = location.hash.slice(1) || '/'
  // /bayar TIDAK memerlukan login! Langsung bisa checkout dan bayar
  if (['/belajar', '/admin'].includes(r) && !st.user) return (location.hash = '/login')
  const pages = { '/': home, '/login': auth, '/register': auth, '/bayar': pay, '/belajar': learn, '/admin': admin }
  const isHome = r === '/'
  app.innerHTML = nav() + `<main id="v" class="${isHome ? 'full-width' : ''}"></main>` + (isHome ? '' : '<footer class="foot"><span>© KegelNesia</span><span>Program kebugaran pria, bukan pengganti saran dokter.</span></footer>')
  document.getElementById('out')?.addEventListener('click', async () => { await sb.auth.signOut(); location.hash = '/'; route() })
  await (pages[r] || home)(document.getElementById('v'), r)
}
window.addEventListener('hashchange', route); route()

function home(v) {
  v.innerHTML = renderLanding(st, rp)
  bindLandingInteractions(v)
}

function auth(v, r) {
  const reg = r === '/register'
  v.innerHTML = `<section class="card auth"><h2>${reg ? 'Buat akun' : 'Masuk'}</h2><form id="f">
  ${reg ? '<input name="name" placeholder="Nama Lengkap" required>' : ''}<input name="email" type="email" placeholder="Email" required>
  <input name="password" type="password" minlength="6" placeholder="Password (min. 6 karakter)" required><p id="err" class="err"></p>
  <button class="btn">${reg ? 'Daftar' : 'Masuk'}</button></form>
  <p class="muted">${reg ? 'Sudah punya akun? <a href="#/login">Masuk</a>' : 'Belum punya akun? <a href="#/bayar">Beli Paket Langsung</a>'}</p></section>`
  v.querySelector('#f').onsubmit = async e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(e.target)), err = v.querySelector('#err')
    const { data, error } = reg
      ? await sb.auth.signUp({ email: d.email, password: d.password, options: { data: { name: d.name } } })
      : await sb.auth.signInWithPassword({ email: d.email, password: d.password })
    if (error) return (err.textContent = error.message)
    if (reg && !data.session) return (err.textContent = 'Cek email kamu untuk konfirmasi, lalu masuk.')
    location.hash = '/belajar'
  }
}

async function pay(v) {
  if (st.profile?.is_active) return (location.hash = '/belajar')
  
  const c = st.cfg || {}
  const normalPrice = 499000
  const promoPrice = c.price || 129000
  const bumpPrice = 49000
  const uniqueCode = 100 + Math.floor(Math.random() * 899)
  
  // Cek apakah ada pembayaran pending jika user login
  let p = null
  if (st.user) {
    const { data: last } = await sb.from('payments').select('*').eq('user_id', st.user.id).order('created_at', { ascending: false }).limit(1)
    p = last?.[0]
    if (p?.status === 'pending') {
      return (v.innerHTML = `<section class="card auth" style="max-width:540px;margin:32px auto;text-align:center">
        <h2>Menunggu verifikasi</h2>
        <p>Bukti pembayaran <b>${rp(p.amount)}</b> sudah kami terima (${tgl(p.created_at)}). Akun aktif segera setelah admin memverifikasi.</p>
        <div style="margin:20px 0"><button class="btn ghost" onclick="location.reload()">Cek status</button></div>
        <p class="mut" style="font-size:.88rem">Mau konfirmasi lebih cepat? Hubungi admin via WhatsApp:</p>
        <a class="btn-wa" target="_blank" href="https://api.whatsapp.com/send?phone=${c.whatsapp_number || '6281234567890'}&text=${encodeURIComponent('Halo Admin KegelNesia, saya sudah bayar senilai ' + rp(p.amount) + ' mohon dicek ya.')}">Konfirmasi Cepat via WhatsApp</a>
      </section>`)
    }
  }

  // Render form checkout utama langsung tanpa login
  renderCheckout()

  function renderCheckout() {
    v.innerHTML = `
    <div class="co-hero">
      <span class="co-pill">Langkah terakhir</span>
      <h2>Tinggal satu langkah lagi menuju pria yang lebih jantan & percaya diri.</h2>
      <p class="co-lead">Tahan lama, keras maksimal, dan bikin pasangan puas itu bukan bawaan lahir, Bro. Itu hasil latihan. Dan latihan lo dimulai dari halaman ini.</p>
    </div>

    <div class="co-grid">
      <!-- Kolom Kiri: Form Checkout -->
      <div class="co-main">
        <div class="co-card">
          <h3>Data untuk akun lo</h3>
          <p class="mut" style="font-size:.88rem;margin:0 0 16px">Tanpa password. Link masuk dan pengingat pesanan dikirim ke email lo.</p>
          
          <form id="orderForm">
            <div class="co-field">
              <label>Nama Lengkap</label>
              <input name="name" placeholder="Nama lengkap lo" required value="${esc(st.profile?.name || '')}">
            </div>
            
            <div class="co-field">
              <label>Nomor WhatsApp</label>
              <input name="whatsapp" type="tel" placeholder="08xxxxxxxxxx" required>
              <p class="co-help">Konfirmasi pesanan dikirim ke nomor ini.</p>
            </div>
            
            <div class="co-field">
              <label>Alamat Email</label>
              <input name="email" type="email" placeholder="email@gmail.com" required value="${esc(st.user?.email || '')}">
              <p class="mut" style="font-size:.85rem;margin:8px 0 0">Sudah punya akun? <a href="#/login">Masuk</a></p>
            </div>

            <div class="co-field" style="margin-top:20px">
              <label>Metode pembayaran</label>
              <div class="methods-row">
                <div class="method-card active" data-method="bank">
                  <input type="radio" name="payment_method" value="bank" checked>
                  <div class="method-info">
                    <div class="method-title">Transfer Bank</div>
                    <div class="method-desc">Tanpa biaya admin</div>
                  </div>
                </div>
                <div class="method-card" data-method="qris">
                  <input type="radio" name="payment_method" value="qris">
                  <div class="method-info">
                    <div class="method-title">QRIS</div>
                    <div class="method-desc">Biaya 0.7%</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Order bump add-on -->
            <div class="bump-card" id="bumpCard">
              <label class="bump-header">
                <input type="checkbox" id="addAntiBuncit" name="add_anti_buncit">
                <span class="bump-title">Ya, tambahkan Program Anti Buncit 28 Hari</span>
              </label>
              <p class="bump-desc">Latihan 8–17 menit sehari khusus bapak-bapak, tanpa alat dan tanpa lompat. Ada contoh gerakan bergerak, timer, dan aturan makan sederhana. Langsung terbuka di menu Latihan.</p>
              <span class="bump-tag">+ Rp 49.000 · sekali bayar, akses selamanya</span>
            </div>

            <!-- Voucher toggle -->
            <div style="margin:12px 0">
              <a class="voucher-toggle" id="btnVoucher">Punya kode voucher?</a>
              <div id="voucherRow" class="voucher-row" style="display:none">
                <input name="voucher" placeholder="Masukkan kode voucher" style="padding:8px 12px">
                <button type="button" class="btn sm ghost" id="applyVoucher">Gunakan</button>
              </div>
            </div>

            <!-- Rincian Biaya -->
            <div class="summary-table">
              <div class="summary-row">
                <span>Harga Normal</span>
                <span style="text-decoration:line-through">${rp(normalPrice)}</span>
              </div>
              <div class="summary-row">
                <span>Harga Promo</span>
                <span style="font-weight:600;color:var(--ink)">${rp(promoPrice)}</span>
              </div>
              <div class="summary-row" id="rowBump" style="display:none">
                <span>Program Anti Buncit 28 Hari</span>
                <span>+ ${rp(bumpPrice)}</span>
              </div>
              <div class="summary-row" id="rowFee">
                <span>Kode Unik Verifikasi</span>
                <span id="txtFee">+ ${rp(uniqueCode)}</span>
              </div>
              <div class="summary-row total">
                <span>Total Bayar</span>
                <span class="total-val" id="totalBayar">${rp(promoPrice + uniqueCode)}</span>
              </div>
            </div>

            <p id="coErr" class="err"></p>
            <button class="btn btn-checkout" id="submitOrderBtn">Bayar Sekarang &rarr;</button>
          </form>

          <div class="guarantee-wrap">
            <h4 style="margin:0 0 8px;font-size:1.05rem">Bayangin 4 minggu dari sekarang.</h4>
            <p class="guarantee-story">Lo yang pegang kendali, bukan refleks tubuh lo. Nggak ada lagi deg-degan sebelum "main", dan pasangan ngerasain sendiri bedanya. Modalnya cuma 5 menit sehari, diam-diam dari HP.</p>
            
            <div class="trust-badges">
              <div class="trust-badge">
                <span class="icon">🛡️</span>
                <span>Garansi uang kembali kalau lo nggak ngerasa lebih jantan.</span>
              </div>
              <div class="trust-badge">
                <span class="icon">🔒</span>
                <span>Privasi aman. Latihan dari HP sendiri, nggak perlu ke klinik.</span>
              </div>
              <div class="trust-badge">
                <span class="icon">⚡</span>
                <span>Sekali bayar, akses selamanya. Tanpa biaya bulanan.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Kolom Kanan: Rincian Paket & Testimoni -->
      <div class="co-sidebar">
        <div class="co-card">
          <div class="pkg-header">
            <div>
              <div class="pkg-sub">Paket yang lo ambil</div>
              <h3 class="pkg-title">KegelNesia Premium Lifetime</h3>
              <span class="badge-save">Hemat Rp 370.000</span>
            </div>
            <div class="pkg-price-wrap">
              <div class="price-strike">${rp(normalPrice)}</div>
              <div class="price-promo">${rp(promoPrice)}</div>
            </div>
          </div>
          
          <p class="mut" style="font-size:.88rem;margin-bottom:14px">Akses selamanya, cukup sekali bayar</p>
          
          <ul class="pkg-list">
            <li><span class="chk">✓</span><span>Video latihan 5 menit sehari, bertahap dari pemula sampai ahli</span></li>
            <li><span class="chk">✓</span><span>AI Mentor 24 jam, privat & rahasia</span></li>
            <li>
              <span class="chk">✓</span>
              <div>
                <b>Bonus 4 e-book, gratis</b>
                <ul class="ebook-sublist">
                  <li>Master Kegel</li>
                  <li>Superfood Pria</li>
                  <li>Napas Stamina</li>
                  <li>Kamasutra Pro</li>
                </ul>
              </div>
            </li>
          </ul>
        </div>

        <!-- Testimoni Member -->
        <div class="co-card testi-wrap">
          <div class="testi-header">
            <h4>Mereka udah ngerasain bedanya</h4>
            <p>Cerita dari member KegelNesia.</p>
          </div>
          
          <div class="testi-list">
            <div class="testi-item">
              <div class="testi-quote">"Awalnya gue kira bohong. Gue coba rutin 2 minggu. Gila, kerasnya beda, Bro. Bini sampe nanya gue minum obat apa. Padahal cuma senam doang."</div>
              <div class="testi-author">
                <div class="testi-avatar">R</div>
                <div class="testi-meta">
                  <div class="testi-name">R***, Jakarta</div>
                  <div class="testi-role">Member Premium</div>
                </div>
              </div>
            </div>

            <div class="testi-item">
              <div class="testi-quote">"Gue sering beser, dikit-dikit pipis. Mengganggu banget pas meeting. Ikut modul Intermediate, sekarang udah aman terkendali. Bonusnya, durasi 'main' nambah."</div>
              <div class="testi-author">
                <div class="testi-avatar">A</div>
                <div class="testi-meta">
                  <div class="testi-name">A***, Surabaya</div>
                  <div class="testi-role">Member Premium</div>
                </div>
              </div>
            </div>

            <div class="testi-item">
              <div class="testi-quote">"AI Mentornya ngebantu banget. Gue malu nanya ke dokter soal posisi. Di sini dijawab detail tanpa nge-judge. Worth it parah harganya."</div>
              <div class="testi-author">
                <div class="testi-avatar">D</div>
                <div class="testi-meta">
                  <div class="testi-name">D***, Bandung</div>
                  <div class="testi-role">Member Premium</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`

    // Logika Interaktif Form Checkout
    let activeMethod = 'bank'
    let hasAddon = false

    const methodCards = v.querySelectorAll('.method-card')
    methodCards.forEach(card => {
      card.onclick = () => {
        methodCards.forEach(c => c.classList.remove('active'))
        card.classList.add('active')
        const radio = card.querySelector('input')
        radio.checked = true
        activeMethod = card.dataset.method
        calcTotal()
      }
    })

    const bumpCheckbox = v.querySelector('#addAntiBuncit')
    const bumpCard = v.querySelector('#bumpCard')
    bumpCheckbox.onchange = () => {
      hasAddon = bumpCheckbox.checked
      bumpCard.classList.toggle('checked', hasAddon)
      v.querySelector('#rowBump').style.display = hasAddon ? 'flex' : 'none'
      calcTotal()
    }

    const btnVoucher = v.querySelector('#btnVoucher')
    btnVoucher.onclick = () => {
      const row = v.querySelector('#voucherRow')
      row.style.display = row.style.display === 'none' ? 'flex' : 'none'
    }

    function calcTotal() {
      let sub = promoPrice + (hasAddon ? bumpPrice : 0)
      let fee = 0
      if (activeMethod === 'bank') {
        fee = uniqueCode
        v.querySelector('#rowFee span:first-child').textContent = 'Kode Unik Verifikasi'
        v.querySelector('#txtFee').textContent = `+ ${rp(fee)}`
      } else {
        fee = Math.round(sub * 0.007)
        v.querySelector('#rowFee span:first-child').textContent = 'Biaya QRIS (0.7%)'
        v.querySelector('#txtFee').textContent = `+ ${rp(fee)}`
      }
      const grandTotal = sub + fee
      v.querySelector('#totalBayar').textContent = rp(grandTotal)
      v.querySelector('#submitOrderBtn').textContent = `Bayar Sekarang (${rp(grandTotal)})`
      return grandTotal
    }

    // Submit Order -> Langsung masuk ke instruksi pembayaran tanpa minta login
    const form = v.querySelector('#orderForm')
    form.onsubmit = async e => {
      e.preventDefault()
      const fd = new FormData(form)
      const name = fd.get('name').trim()
      const whatsapp = fd.get('whatsapp').trim()
      const email = fd.get('email').trim()
      const finalAmount = calcTotal()
      const btn = v.querySelector('#submitOrderBtn')
      const err = v.querySelector('#coErr')

      btn.disabled = true
      btn.textContent = 'Memproses pesanan...'

      // Auto-signup atau login diam-diam jika belum ada akun
      if (!st.user) {
        try {
          const tempPass = 'Kgl_' + Math.random().toString(36).slice(-8) + '!'
          const { data: signUpData } = await sb.auth.signUp({
            email,
            password: tempPass,
            options: { data: { name, whatsapp } }
          })
          if (signUpData?.user) {
            st.user = signUpData.user
          }
        } catch (authErr) {
          console.warn('Silent auth note:', authErr)
        }
      }

      // Tampilkan Langkah Instruksi Pembayaran langsung
      showPaymentStep({
        name,
        whatsapp,
        email,
        method: activeMethod,
        hasAddon,
        amount: finalAmount
      })
    }
  }

  // Langkah 2: Layar Pembayaran (Transfer Bank / QRIS) + Konfirmasi WhatsApp
  function showPaymentStep(order) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const qrUrl = c.qris_path ? sb.storage.from('qris').getPublicUrl(c.qris_path).data.publicUrl : null
    const bankName = c.bank_name || 'BCA'
    const bankAcc = c.bank_account || '1234567890'
    const bankHolder = c.bank_holder || 'KegelNesia'
    const waNum = c.whatsapp_number || '6281234567890'

    const waMessage = `Halo Admin KegelNesia, saya mau konfirmasi pembayaran:
- Nama: ${order.name}
- WhatsApp: ${order.whatsapp}
- Email: ${order.email}
- Paket: KegelNesia Premium Lifetime${order.hasAddon ? ' + Program Anti Buncit' : ''}
- Metode: ${order.method === 'bank' ? 'Transfer Bank' : 'QRIS'}
- Total: ${rp(order.amount)}

Mohon diproses untuk pengaktifan akses. Terima kasih!`

    v.innerHTML = `
    <div style="max-width:580px;margin:16px auto">
      <div class="co-card" style="text-align:center">
        <span class="badge on" style="font-size:.9rem;padding:6px 14px;margin-bottom:12px;display:inline-block">Pesanan Diterima</span>
        <h2 style="margin:8px 0">Selesaikan Pembayaran</h2>
        <p class="mut" style="font-size:.95rem">Halo <b>${esc(order.name)}</b>, silakan transfer nominal persis di bawah ini:</p>
        
        <div style="background:var(--soft);border:2px solid var(--line);border-radius:14px;padding:18px;margin:18px 0">
          <span style="font-size:.85rem;color:var(--mut);font-weight:600;display:block">TOTAL YANG HARUS DIBAYAR</span>
          <div class="big" style="font-size:2.4rem;color:var(--pri2);margin:6px 0">${rp(order.amount)}</div>
          <button type="button" class="copy-pill" id="copyNominal" data-val="${order.amount}">Salin Nominal</button>
        </div>

        ${order.method === 'bank' ? `
          <div style="background:#fff;border:1px solid var(--line);border-radius:14px;padding:18px;text-align:left;margin-bottom:18px">
            <h4 style="margin:0 0 10px;font-size:1.05rem">Transfer ke Rekening Resmi:</h4>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)">
              <span class="mut">Bank:</span>
              <b>${bankName}</b>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)">
              <span class="mut">Nomor Rekening:</span>
              <div>
                <b id="accNum">${bankAcc}</b>
                <button type="button" class="copy-pill" id="copyAcc" data-val="${bankAcc}" style="margin-left:8px">Salin</button>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0">
              <span class="mut">Atas Nama:</span>
              <b>${bankHolder}</b>
            </div>
          </div>
        ` : `
          <div style="background:#fff;border:1px solid var(--line);border-radius:14px;padding:18px;margin-bottom:18px">
            <h4 style="margin:0 0 12px;font-size:1.05rem">Scan QRIS</h4>
            ${qrUrl ? `
              <img src="${esc(qrUrl)}" alt="QRIS" style="max-width:260px;width:100%;border-radius:10px;background:#fff;border:1px solid var(--line)">
              <p class="mut" style="font-size:.85rem;margin:8px 0 0">Bisa di-scan dari GoPay, OVO, DANA, ShopeePay, BCA, dll.</p>
            ` : `
              <p class="mut">QRIS sedang disiapkan admin. Silakan gunakan Transfer Bank atau hubungi WhatsApp.</p>
            `}
          </div>
        `}

        <!-- Form Kirim Bukti Pembayaran -->
        <div style="background:#f9fafb;border:1px solid var(--line);border-radius:14px;padding:18px;text-align:left;margin-bottom:16px">
          <h4 style="margin:0 0 6px;font-size:1rem">Sudah transfer? Kirim bukti di sini:</h4>
          <p class="mut" style="font-size:.84rem;margin:0 0 12px">Akun langsung aktif setelah bukti diperiksa oleh sistem / admin.</p>
          <form id="proofForm">
            <input name="sender" placeholder="Nama pemilik rekening / e-wallet pengirim" required style="margin-bottom:10px">
            <input name="file" type="file" accept="image/*" required style="margin-bottom:10px">
            <p id="proofErr" class="err" style="margin-bottom:8px"></p>
            <button class="btn" style="width:100%" id="btnSendProof">Kirim Bukti Pembayaran</button>
          </form>
        </div>

        <div style="margin-top:20px;border-top:1px solid var(--line);padding-top:16px">
          <p class="mut" style="font-size:.88rem;margin:0 0 8px">Mau akun aktif lebih instan? Konfirmasi langsung ke admin:</p>
          <a class="btn-wa" target="_blank" href="https://api.whatsapp.com/send?phone=${waNum}&text=${encodeURIComponent(waMessage)}">
            <span>💬 Konfirmasi via WhatsApp</span>
          </a>
        </div>
      </div>
    </div>`

    // Copy Nominal & Rekening
    v.querySelector('#copyNominal')?.addEventListener('click', e => {
      navigator.clipboard.writeText(order.amount)
      e.target.textContent = 'Tersalin!'
      setTimeout(() => e.target.textContent = 'Salin Nominal', 2000)
    })
    v.querySelector('#copyAcc')?.addEventListener('click', e => {
      navigator.clipboard.writeText(bankAcc)
      e.target.textContent = 'Tersalin!'
      setTimeout(() => e.target.textContent = 'Salin', 2000)
    })

    // Submit Bukti Pembayaran
    const proofForm = v.querySelector('#proofForm')
    proofForm.onsubmit = async e => {
      e.preventDefault()
      const file = proofForm.file.files[0]
      const senderName = proofForm.sender.value
      const err = v.querySelector('#proofErr')
      const btn = v.querySelector('#btnSendProof')

      if (file && file.size > 5e6) return (err.textContent = 'Ukuran gambar maksimal 5 MB.')
      btn.disabled = true
      btn.textContent = 'Mengunggah bukti...'

      const userUid = st.user?.id || 'guest-' + Date.now()
      const filePath = `${userUid}/${Date.now()}-${file.name.replace(/[^\w.]/g, '_')}`

      // Upload bukti
      let uploadSuccess = false
      try {
        const up = await sb.storage.from('proofs').upload(filePath, file)
        if (!up.error) uploadSuccess = true
      } catch (ex) {
        console.warn('Storage upload note:', ex)
      }

      // Insert ke tabel payments
      try {
        await sb.from('payments').insert({
          user_id: st.user?.id || null,
          customer_name: order.name,
          email: order.email,
          whatsapp: order.whatsapp,
          amount: order.amount,
          sender_name: senderName,
          proof_path: uploadSuccess ? filePath : null,
          payment_method: order.method,
          has_addon: order.hasAddon,
          status: 'pending'
        })
      } catch (insertErr) {
        console.warn('Insert payment note:', insertErr)
      }

      // Tampilkan notifikasi sukses
      v.innerHTML = `
      <section class="card auth" style="max-width:540px;margin:32px auto;text-align:center">
        <div style="font-size:3rem;margin-bottom:8px">🎉</div>
        <h2>Bukti Pembayaran Terkirim!</h2>
        <p>Terima kasih, <b>${esc(order.name)}</b>. Bukti pembayaran sejumlah <b>${rp(order.amount)}</b> sudah kami terima.</p>
        <p class="mut" style="font-size:.9rem">Akun kamu akan segera diaktifkan. Pengingat dan link masuk dikirimkan ke email <b>${esc(order.email)}</b>.</p>
        <div style="margin:24px 0">
          <a class="btn-wa" target="_blank" href="https://api.whatsapp.com/send?phone=${waNum}&text=${encodeURIComponent(waMessage)}">
            <span>Konfirmasi Langsung via WhatsApp</span>
          </a>
        </div>
        <a class="btn ghost" href="#/">Kembali ke Beranda</a>
      </section>`
    }
  }
}

const PH = [
  { n: 'Fase 1: Dasar', hold: 3, rest: 3, rep: 10 },
  { n: 'Fase 2: Stamina', hold: 5, rest: 5, rep: 12 },
  { n: 'Fase 3: Kontrol', hold: 8, rest: 4, rep: 15 }
]

function learn(v) {
  if (!st.profile?.is_active) return (v.innerHTML = `<section class="card auth" style="text-align:center"><h2>Akses belum aktif</h2><p>Selesaikan pembayaran untuk membuka seluruh materi dan program latihan Kegel.</p><a class="btn lg" href="#/bayar">Ambil Paket Lifetime</a></section>`)
  v.innerHTML = `<section class="card"><h2>Halo, ${esc(st.profile.name)}</h2><div class="tabs">${PH.map((p, i) => `<button class="tab ${i ? '' : 'on'}" data-i="${i}">${p.n}</button>`).join('')}</div>
  <div class="ring" id="ring"><span id="lbl">Siap</span><small id="cnt"></small></div><div style="text-align:center"><button class="btn" id="go">Mulai</button></div></section>`
  const $ = id => v.querySelector('#' + id); let cur = 0
  const stop = () => { clearInterval(timer); $('go').textContent = 'Mulai'; $('ring').className = 'ring' }
  v.querySelectorAll('.tab').forEach(b => b.onclick = () => { cur = +b.dataset.i; v.querySelectorAll('.tab').forEach(x => x.classList.toggle('on', x === b)); stop(); $('lbl').textContent = 'Siap'; $('cnt').textContent = '' })
  $('go').onclick = () => {
    if ($('go').textContent === 'Berhenti') { stop(); return ($('lbl').textContent = 'Siap') }
    const p = PH[cur]; let rep = 1, mode = 'Tahan', t = p.hold
    $('go').textContent = 'Berhenti'
    const draw = () => { $('lbl').textContent = mode; $('cnt').textContent = `${t} dtk, ${rep}/${p.rep}`; $('ring').className = 'ring ' + (mode === 'Tahan' ? 'hold' : 'rest') }
    draw()
    timer = setInterval(() => {
      if (--t <= 0) {
        if (mode === 'Tahan') { mode = 'Rileks'; t = p.rest }
        else if (rep >= p.rep) { stop(); $('lbl').textContent = 'Selesai'; return ($('cnt').textContent = 'Sesi tuntas') }
        else { rep++; mode = 'Tahan'; t = p.hold }
      }
      draw()
    }, 1000)
  }
}

async function admin(v) {
  if (st.profile?.role !== 'admin') return (v.innerHTML = '<section class="card"><h2>Akses ditolak</h2><p>Halaman ini khusus admin.</p></section>')
  const [{ data: pays = [] }, { data: users = [] }] = await Promise.all([
    sb.from('payments').select('*, profiles(name,email)').order('created_at', { ascending: false }),
    sb.from('profiles').select('*').order('created_at', { ascending: false })
  ])
  const income = pays.filter(p => p.status === 'approved').reduce((a, p) => a + p.amount, 0)
  const c = st.cfg || {}

  v.innerHTML = `<h2>Dashboard admin</h2><div class="stats">
  <div class="card"><span class="mut">Pendapatan</span><div class="big">${rp(income)}</div></div>
  <div class="card"><span class="mut">Menunggu verifikasi</span><div class="big">${pays.filter(p => p.status === 'pending').length}</div></div>
  <div class="card"><span class="mut">Member aktif</span><div class="big">${users.filter(u => u.is_active).length}/${users.length}</div></div></div>
  
  <section class="card"><h3>Pembayaran</h3><div class="tw"><table><tr><th>Tanggal</th><th>Member / Pemesan</th><th>Pengirim</th><th>Metode</th><th>Nominal</th><th>Status</th><th>Aksi</th></tr>
  ${pays.map(p => `<tr><td>${tgl(p.created_at)}</td>
  <td><b>${esc(p.customer_name || p.profiles?.name || 'Guest')}</b><br><span class="mut">${esc(p.email || p.profiles?.email || '-')}</span><br><span class="mut">${esc(p.whatsapp || '')}</span></td>
  <td>${esc(p.sender_name || '-')}</td>
  <td>${p.payment_method === 'qris' ? 'QRIS' : 'Transfer'}${p.has_addon ? '<br><small class="badge">+ Anti Buncit</small>' : ''}</td>
  <td><b>${rp(p.amount)}</b></td>
  <td><span class="badge ${p.status}">${p.status}</span></td><td class="acts">
  ${p.proof_path ? `<button class="btn sm ghost" data-a="view" data-path="${esc(p.proof_path)}">Bukti</button>` : '<span class="mut sm">-</span>'}
  ${p.status === 'pending' ? `<button class="btn sm" data-a="ok" data-id="${p.id}" data-uid="${p.user_id || ''}" data-email="${esc(p.email || '')}">Setujui</button><button class="btn sm bad" data-a="no" data-id="${p.id}">Tolak</button>` : ''}</td></tr>`).join('') || '<tr><td colspan="7">Belum ada pembayaran.</td></tr>'}</table></div></section>
  
  <section class="card"><h3>Member</h3><div class="tw"><table><tr><th>Nama</th><th>Email</th><th>Daftar</th><th>Akses</th><th></th></tr>
  ${users.map(u => `<tr><td>${esc(u.name)}</td><td>${esc(u.email)}</td><td>${tgl(u.created_at)}</td><td><span class="badge ${u.is_active ? 'on' : ''}">${u.is_active ? 'aktif' : 'nonaktif'}</span></td>
  <td><button class="btn sm ghost" data-a="tog" data-uid="${u.id}" data-v="${u.is_active}">${u.is_active ? 'Nonaktifkan' : 'Aktifkan'}</button></td></tr>`).join('')}</table></div></section>
  
  <section class="card"><h3>Pengaturan Pembayaran & WhatsApp</h3><form id="cf">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      <label>Harga Promo Paket (Rp)<input name="price" type="number" value="${c.price || 129000}" required></label>
      <label>Nomor WhatsApp Admin<input name="whatsapp_number" value="${esc(c.whatsapp_number || '6281234567890')}" placeholder="628xxxxxxxxxx" required></label>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-top:12px">
      <label>Nama Bank<input name="bank_name" value="${esc(c.bank_name || 'BCA')}" required></label>
      <label>Nomor Rekening<input name="bank_account" value="${esc(c.bank_account || '1234567890')}" required></label>
      <label>Atas Nama Rekening<input name="bank_holder" value="${esc(c.bank_holder || 'KegelNesia')}" required></label>
    </div>
    <div style="margin-top:14px"><p class="mut" style="margin:0 0 6px">QRIS saat ini</p>${c.qris_path ? `<img src="${esc(sb.storage.from('qris').getPublicUrl(c.qris_path).data.publicUrl)}" alt="QRIS" style="max-width:220px;border:1px solid var(--line);border-radius:8px">` : '<p class="err">Belum ada QRIS. Unggah gambar QRIS kamu.</p>'}</div>
    <label style="margin-top:10px">Ganti gambar QRIS<input name="qris" type="file" accept="image/*"></label>
    <p id="cerr" class="err"></p>
    <button class="btn" style="margin-top:10px">Simpan pengaturan</button>
  </form></section>`

  v.onclick = async e => {
    const b = e.target.closest('button[data-a]'); if (!b) return; const d = b.dataset
    if (d.a === 'view') { const { data } = await sb.storage.from('proofs').createSignedUrl(d.path, 300); return data && window.open(data.signedUrl, '_blank') }
    if (d.a === 'ok') {
      await sb.from('payments').update({ status: 'approved' }).eq('id', d.id)
      if (d.uid) {
        await sb.from('profiles').update({ is_active: true }).eq('id', d.uid)
      } else if (d.email) {
        await sb.from('profiles').update({ is_active: true }).eq('email', d.email)
      }
    }
    if (d.a === 'no') await sb.from('payments').update({ status: 'rejected' }).eq('id', d.id)
    if (d.a === 'tog') await sb.from('profiles').update({ is_active: d.v !== 'true' }).eq('id', d.uid)
    route()
  }

  v.querySelector('#cf').onsubmit = async e => {
    e.preventDefault(); const fd = new FormData(e.target), f = fd.get('qris'), err = v.querySelector('#cerr')
    const upd = {
      price: +fd.get('price'),
      whatsapp_number: fd.get('whatsapp_number'),
      bank_name: fd.get('bank_name'),
      bank_account: fd.get('bank_account'),
      bank_holder: fd.get('bank_holder')
    }
    if (f && f.size) {
      if (f.size > 5e6) return (err.textContent = 'Ukuran gambar maksimal 5 MB.')
      const path = `qris-${Date.now()}.${(f.name.split('.').pop() || 'png').replace(/\W/g, '')}`
      const up = await sb.storage.from('qris').upload(path, f)
      if (up.error) return (err.textContent = up.error.message)
      upd.qris_path = path
    }
    const r = await sb.from('settings').update(upd).eq('id', 1)
    if (r.error) return (err.textContent = r.error.message)
    route()
  }
}
