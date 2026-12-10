import { getSb } from './sb.js'
import './landing.css'
import './style.css'
import { renderLanding, bindLandingInteractions } from './landing.js'

const SB_URL = import.meta.env.VITE_SUPABASE_URL
const SB_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY
const qrisPublicUrl = path => path ? `${SB_URL}/storage/v1/object/public/qris/${path}` : null

const app = document.getElementById('app')
const rp = n => 'Rp ' + Number(n).toLocaleString('id-ID')
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const tgl = d => new Date(d).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })

const DEFAULT_CFG = { price: 129000, whatsapp_number: '6281234567890', qris_path: null }
let cachedCfg = DEFAULT_CFG
try {
  const saved = localStorage.getItem('kn_cfg')
  if (saved) cachedCfg = { ...DEFAULT_CFG, ...JSON.parse(saved) }
} catch (_) { }

let st = { user: null, profile: null, cfg: cachedCfg }, timer = null, loaded = false, loadPromise = null

const hasAuthSessionInStorage = () => {
  try {
    return Object.keys(localStorage).some(k => k.startsWith('sb-') && k.endsWith('-auth-token'))
  } catch (_) { return false }
}

const withTimeout = (promise, ms) => Promise.race([
  promise,
  new Promise(resolve => setTimeout(() => resolve(null), ms))
])

async function fetchSettingsFast() {
  const ctrl = new AbortController()
  const tid = setTimeout(() => ctrl.abort(), 3500)
  try {
    const res = await fetch(`${SB_URL}/rest/v1/settings?select=*&limit=1`, {
      headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` },
      signal: ctrl.signal
    })
    if (res.ok) {
      const rows = await res.json()
      if (rows?.[0]) {
        st.cfg = rows[0]
        try { localStorage.setItem('kn_cfg', JSON.stringify(rows[0])) } catch (_) { }
      }
    }
  } catch (_) { }
  clearTimeout(tid)
}

function load(force = false) {
  if (loadPromise && !force) return loadPromise
  loadPromise = (async () => {
    try {
      const sb = await getSb()
      const res = await withTimeout(Promise.all([
        sb.auth.getSession(),
        sb.from('settings').select('*').single()
      ]), 5000)
      if (res) {
        const [{ data: { session } }, cfgRes] = res
        st.user = session?.user ?? null
        if (st.user) {
          const profRes = await withTimeout(sb.from('profiles').select('*').eq('id', st.user.id).single(), 4000)
          st.profile = profRes?.data ?? null
        } else {
          st.profile = null
        }
        if (cfgRes?.data) {
          st.cfg = cfgRes.data
          try { localStorage.setItem('kn_cfg', JSON.stringify(cfgRes.data)) } catch (_) { }
        }
      }
    } catch (e) {
      console.warn('Load failed, using cached settings:', e)
    }
    loaded = true
  })()
  return loadPromise
}

const navLinks = () => st.user
  ? `${st.profile?.role === 'admin' ? '<a class="btn sm" href="#/admin" style="background:#0f172a;color:#fff">Dashboard Admin</a>' : ''}<a href="#/belajar">Latihan</a><button id="out" class="link">Keluar</button>`
  : `<a href="#/login" style="font-weight:700">Masuk</a><a class="btn sm" href="#/bayar" style="background:#dc2626;color:#fff;font-weight:700">Ambil Promo</a>`

const nav = () => `<header class="nav"><a href="#/" class="logo" style="display:flex;align-items:center;gap:2px;text-decoration:none"><span style="color:#dc2626;font-weight:900;font-size:1.35rem">Kegel</span><span style="color:#0f172a;font-weight:900;font-size:1.35rem">Nesia</span></a><nav id="navLinks">${navLinks()}</nav></header>`

function bindLogout() {
  document.getElementById('out')?.addEventListener('click', async () => {
    const sb = await getSb()
    await sb.auth.signOut()
    st.user = null
    st.profile = null
    location.hash = '/'
    route()
  })
}

let intendedRoute = null

function normalizePathRoute() {
  const path = location.pathname
  if (!location.hash && path && path !== '/') {
    const clean = path.replace(/\/+$/, '') || '/'
    const map = { '/order': '/bayar', '/masuk': '/login' }
    const target = map[clean] || clean
    history.replaceState(null, '', '/#' + target)
  }
}
normalizePathRoute()

function syncLandingPrices() {
  const p = st.cfg?.price || 129000
  const pk = document.getElementById('lpPriceK')
  const fq = document.getElementById('lpFaqPrice')
  const fb = document.getElementById('lpFinalBtn')
  const sp = document.getElementById('lpStickyPrice')
  if (pk) pk.textContent = Math.floor(p / 1000)
  if (fq) fq.textContent = rp(p)
  if (fb) fb.textContent = `Ambil Promo Rp ${p.toLocaleString('id-ID')} Sekarang →`
  if (sp) sp.innerHTML = `Rp ${p.toLocaleString('id-ID')} <span>499rb</span>`
}

async function route() {
  clearInterval(timer)
  const raw = location.hash.slice(1) || '/'
  const r = raw.split('?')[0]
  const aliases = { '/order': '/bayar', '/masuk': '/login' }
  const norm = aliases[r] || r
  const pages = { '/': home, '/login': auth, '/register': auth, '/bayar': pay, '/belajar': learn, '/admin': admin }
  const isHome = !pages[norm] || norm === '/'

  // 1. Render landing page INSTANTLY (0ms, zero Supabase SDK load unless logged in)
  if (isHome) {
    app.innerHTML = nav() + '<main id="v" class="lp-main"></main>'
    bindLogout()
    home(document.getElementById('v'))
    if (!loaded) {
      const bgTask = async () => {
        if (hasAuthSessionInStorage()) {
          await load()
          if ((location.hash.slice(1) || '/') !== '/') return
          const nl = document.getElementById('navLinks')
          if (nl) { nl.innerHTML = navLinks(); bindLogout() }
        } else {
          await fetchSettingsFast()
          if ((location.hash.slice(1) || '/') !== '/') return
        }
        syncLandingPrices()
      }
      setTimeout(bgTask, 150)
    }
    return
  }

  // 2. Render public pages (/bayar, /login, /register) INSTANTLY without blocking!
  if (['/bayar', '/login', '/register'].includes(norm)) {
    app.innerHTML = nav() + '<main id="v" class="app-shell"></main><footer class="foot"><span>© KegelNesia</span><span>Program kebugaran pria, bukan pengganti saran dokter.</span></footer>'
    bindLogout()
    const viewEl = document.getElementById('v')
    pages[norm](viewEl, norm)
    if (!loaded) {
      load().then(() => {
        const nl = document.getElementById('navLinks')
        if (nl) { nl.innerHTML = navLinks(); bindLogout() }
      })
    }
    return
  }

  // 3. Protected pages (/belajar, /admin): show immediate loading state instead of blank screen
  app.innerHTML = nav() + '<main id="v" class="app-shell"><section class="card auth" style="text-align:center"><p class="mut" style="margin:0">Memuat data...</p></section></main><footer class="foot"><span>© KegelNesia</span><span>Program kebugaran pria, bukan pengganti saran dokter.</span></footer>'
  bindLogout()

  if (!loaded) await load()
  if (!st.user) {
    intendedRoute = norm
    return (location.hash = '/login')
  }
  const nl = document.getElementById('navLinks')
  if (nl) { nl.innerHTML = navLinks(); bindLogout() }
  await (pages[norm] || home)(document.getElementById('v'), norm)
}
window.addEventListener('hashchange', route); route()

function home(v) {
  v.innerHTML = renderLanding(st, rp)
  bindLandingInteractions(v)
}

function auth(v, r) {
  const reg = r === '/register'
  const forAdmin = intendedRoute === '/admin'
  v.innerHTML = `<section class="card auth"><h2>${reg ? 'Buat akun' : (forAdmin ? 'Masuk Admin' : 'Masuk')}</h2>
  ${forAdmin && !reg ? '<p class="mut" style="font-size:.9rem">Masuk menggunakan akun admin untuk mengelola pembayaran &amp; upload QRIS.</p>' : ''}
  <form id="f">
  ${reg ? '<input name="name" placeholder="Nama Lengkap" required>' : ''}<input name="email" type="email" placeholder="Email" required>
  <input name="password" type="password" minlength="6" placeholder="Password (min. 6 karakter)" required><p id="err" class="err"></p>
  <button class="btn" id="authBtn">${reg ? 'Daftar' : 'Masuk'}</button></form>
  <p class="muted" style="margin-top:12px">${reg ? 'Sudah punya akun? <a href="#/login">Masuk</a>' : 'Belum punya akun? <a href="#/register">Daftar</a> · <a href="#/bayar">Beli Paket</a>'}</p></section>`
  v.querySelector('#f').onsubmit = async e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(e.target)), err = v.querySelector('#err'), btn = v.querySelector('#authBtn')
    err.textContent = ''
    btn.disabled = true
    btn.textContent = reg ? 'Mendaftar...' : 'Memeriksa...'
    const sb = await getSb()
    const { data, error } = reg
      ? await sb.auth.signUp({ email: d.email, password: d.password, options: { data: { name: d.name } } })
      : await sb.auth.signInWithPassword({ email: d.email, password: d.password })
    if (error) {
      btn.disabled = false
      btn.textContent = reg ? 'Daftar' : 'Masuk'
      return (err.textContent = error.message)
    }
    if (reg && !data.session) {
      btn.disabled = false
      btn.textContent = 'Daftar'
      return (err.textContent = 'Cek email kamu untuk konfirmasi, lalu masuk.')
    }
    await load(true)
    const next = intendedRoute
    intendedRoute = null
    if (next) {
      location.hash = next
    } else if (st.profile?.role === 'admin') {
      location.hash = '/admin'
    } else {
      location.hash = '/belajar'
    }
  }
}

async function pay(v) {
  if (st.profile?.is_active) return (location.hash = '/belajar')

  let c = st.cfg || DEFAULT_CFG
  const normalPrice = 499000
  const promoPrice = c.price || 129000
  const bumpPrice = 49000
  const uniqueCode = 100 + Math.floor(Math.random() * 899)

  // Render form checkout langsung tanpa menunggu jaringan!
  renderCheckout()

  // Jika user sudah login, cek di latar belakang apakah sudah aktif atau punya pending order
  if (hasAuthSessionInStorage()) {
    load().then(async () => {
      if ((location.hash.slice(1) || '/').split('?')[0] !== '/bayar') return
      c = st.cfg || c
      if (st.profile?.is_active) return (location.hash = '/belajar')
      if (st.user) {
        const sb = await getSb()
        const { data: last } = await sb.from('payments').select('*').eq('user_id', st.user.id).order('created_at', { ascending: false }).limit(1)
        const p = last?.[0]
        if (p?.status === 'pending' && v.querySelector('#orderForm')) {
          v.innerHTML = `<section class="card auth" style="max-width:540px;margin:32px auto;text-align:center">
            <h2>Menunggu verifikasi</h2>
            <p>Bukti pembayaran <b>${rp(p.amount)}</b> sudah kami terima (${tgl(p.created_at)}). Akun aktif segera setelah admin memverifikasi.</p>
            <div style="margin:20px 0"><button class="btn ghost" onclick="location.reload()">Cek status</button></div>
            <p class="mut" style="font-size:.88rem">Mau konfirmasi lebih cepat? Hubungi admin via WhatsApp:</p>
            <a class="btn-wa" target="_blank" href="https://api.whatsapp.com/send?phone=${c.whatsapp_number || '6281234567890'}&text=${encodeURIComponent('Halo Admin KegelNesia, saya sudah bayar senilai ' + rp(p.amount) + ' mohon dicek ya.')}">Konfirmasi Cepat via WhatsApp</a>
          </section>`
        }
      }
    })
  } else if (!loaded) {
    fetchSettingsFast().then(() => { c = st.cfg || c })
  }

  function renderCheckout() {
    v.innerHTML = `
    <div class="co-steps">
      <span class="co-step active">1. Data &amp; Rincian Paket</span>
      <span>→</span>
      <span class="co-step">2. Scan QRIS &amp; Upload Bukti</span>
    </div>

    <div class="co-hero">
      <span class="co-pill">Langkah terakhir</span>
      <h2>Tinggal satu langkah lagi menuju pria yang lebih jantan &amp; percaya diri.</h2>
      <p class="co-lead">Tahan lama, keras maksimal, dan bikin pasangan puas itu bukan bawaan lahir, Bro. Itu hasil latihan. Dan latihan lo dimulai dari halaman ini.</p>
    </div>

    <div class="co-grid">
      <!-- Kolom Kiri: Form Checkout -->
      <div class="co-main">
        <div class="co-card">
          <h3>Data untuk akun lo</h3>
          <p class="mut" style="font-size:.88rem;margin:0 0 16px">Tanpa password. Link masuk dan konfirmasi pesanan dikirim ke WhatsApp &amp; email lo.</p>
          
          <form id="orderForm">
            <div class="co-field">
              <label>Nama Lengkap
                <input name="name" placeholder="Nama lengkap lo" required value="${esc(st.profile?.name || '')}">
              </label>
            </div>
            
            <div class="co-field">
              <label>Nomor WhatsApp Aktif
                <input name="whatsapp" type="tel" placeholder="08xxxxxxxxxx" required>
                <span class="co-help">Konfirmasi pesanan &amp; aktivasi akun dikirim ke nomor ini.</span>
              </label>
            </div>
            
            <div class="co-field">
              <label>Alamat Email
                <input name="email" type="email" placeholder="email@gmail.com" required value="${esc(st.user?.email || '')}">
              </label>
              <p class="mut" style="font-size:.82rem;margin:6px 0 0">Sudah punya akun? <a href="#/login">Masuk di sini</a></p>
            </div>

            <div class="co-field" style="margin-top:8px">
              <label style="margin-bottom:6px">Metode Pembayaran</label>
              <div class="method-card">
                <div style="font-size:1.7rem">📱</div>
                <div style="flex:1">
                  <div class="method-title" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    <span>QRIS Instan</span>
                    <span class="badge on" style="font-size:0.72rem">Semua Bank &amp; E-Wallet</span>
                  </div>
                  <div class="method-desc">Scan lewat BCA, Mandiri, BRI, BNI, GoPay, OVO, DANA, atau ShopeePay</div>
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
            <div>
              <a class="voucher-toggle" id="btnVoucher">Punya kode voucher?</a>
              <div id="voucherRow" class="voucher-row" style="display:none">
                <input id="voucherInput" name="voucher" placeholder="Masukkan kode voucher" style="padding:9px 12px">
                <button type="button" class="btn sm ghost" id="applyVoucher">Gunakan</button>
              </div>
              <p id="voucherMsg" class="mut" style="font-size:.8rem;margin:6px 0 0;display:none"></p>
            </div>

            <!-- Rincian Biaya -->
            <div class="summary-table">
              <div class="summary-row">
                <span>Harga Normal</span>
                <span style="text-decoration:line-through">${rp(normalPrice)}</span>
              </div>
              <div class="summary-row">
                <span>Harga Promo</span>
                <span style="font-weight:700;color:var(--ink)">${rp(promoPrice)}</span>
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
            <button class="btn btn-checkout" id="submitOrderBtn">Lanjut Bayar QRIS (${rp(promoPrice + uniqueCode)}) →</button>
          </form>

          <div class="guarantee-wrap">
            <h4 style="margin:0 0 8px;font-size:1rem">Bayangin 4 minggu dari sekarang.</h4>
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
        <div class="co-card pkg-highlight">
          <div class="pkg-ribbon">
            <span>🔥 Early Bird Promo</span>
            <span>Sisa 14 Slot</span>
          </div>
          <div class="pkg-header">
            <div>
              <div class="pkg-sub">Paket yang lo ambil</div>
              <h3 class="pkg-title">KegelNesia Premium Lifetime</h3>
              <span class="badge-save">Hemat Rp ${(normalPrice - promoPrice).toLocaleString('id-ID')}</span>
            </div>
            <div class="pkg-price-wrap">
              <div class="price-strike">${rp(normalPrice)}</div>
              <div class="price-promo">${rp(promoPrice)}</div>
            </div>
          </div>
          
          <p class="mut" style="font-size:.86rem;margin-bottom:12px">Akses selamanya, cukup sekali bayar</p>
          
          <ul class="pkg-list">
            <li><span class="chk">✓</span><span>Video latihan 5 menit sehari, bertahap dari pemula sampai ahli</span></li>
            <li><span class="chk">✓</span><span>AI Mentor 24 jam, privat &amp; rahasia</span></li>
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
    let hasAddon = false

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

    v.querySelector('#applyVoucher').onclick = () => {
      const code = (v.querySelector('#voucherInput')?.value || '').trim()
      const msg = v.querySelector('#voucherMsg')
      msg.style.display = 'block'
      msg.textContent = code ? `Kode "${code}" tidak aktif. Kamu sudah mendapatkan harga promo terendah (${rp(promoPrice)}).` : 'Masukkan kode voucher terlebih dahulu.'
    }

    function calcTotal() {
      let sub = promoPrice + (hasAddon ? bumpPrice : 0)
      let fee = uniqueCode
      v.querySelector('#rowFee span:first-child').textContent = 'Kode Unik Verifikasi'
      v.querySelector('#txtFee').textContent = `+ ${rp(fee)}`
      const grandTotal = sub + fee
      v.querySelector('#totalBayar').textContent = rp(grandTotal)
      v.querySelector('#submitOrderBtn').textContent = `Lanjut Bayar QRIS (${rp(grandTotal)}) →`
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

      btn.disabled = true
      btn.textContent = 'Memproses pesanan...'

      // Auto-signup diam-diam jika belum ada akun & pastikan settings terbaru terambil
      const [sb] = await Promise.all([
        getSb(),
        !st.cfg?.qris_path ? fetchSettingsFast() : Promise.resolve()
      ])
      c = st.cfg || c

      if (!st.user) {
        try {
          const tempPass = 'Kgl_' + Math.random().toString(36).slice(-8) + '!'
          const { data: signUpData } = await withTimeout(sb.auth.signUp({
            email,
            password: tempPass,
            options: { data: { name, whatsapp } }
          }), 4000) || {}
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
        method: 'qris',
        hasAddon,
        amount: finalAmount
      })
    }
  }

  // Langkah 2: Layar Pembayaran QRIS + Upload Bukti Foto + Konfirmasi WhatsApp
  function showPaymentStep(order) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const qrUrl = qrisPublicUrl(c.qris_path)
    const waNum = c.whatsapp_number || '6281234567890'

    const waMessage = `Halo Admin KegelNesia, saya mau konfirmasi pembayaran QRIS:
- Nama: ${order.name}
- WhatsApp: ${order.whatsapp}
- Email: ${order.email}
- Paket: KegelNesia Premium Lifetime${order.hasAddon ? ' + Program Anti Buncit' : ''}
- Metode: QRIS
- Total: ${rp(order.amount)}

Mohon diproses untuk pengaktifan akses. Terima kasih!`

    v.innerHTML = `
    <div class="co-steps">
      <span class="co-step done">✓ 1. Data &amp; Rincian Paket</span>
      <span>→</span>
      <span class="co-step active">2. Scan QRIS &amp; Upload Bukti</span>
    </div>

    <div style="max-width:580px;margin:0 auto">
      <div class="co-card" style="text-align:center">
        <span class="badge pending" style="font-size:.82rem;padding:6px 14px;margin-bottom:10px">Menunggu Pembayaran</span>
        <h2 style="margin:6px 0">Scan &amp; Bayar via QRIS</h2>
        <p class="mut" style="font-size:.92rem">Halo <b>${esc(order.name)}</b>, silakan scan barcode QRIS di bawah dengan nominal persis:</p>
        
        <div style="background:#fef2f2;border:2px solid #fecaca;border-radius:16px;padding:18px;margin:16px 0">
          <span style="font-size:.78rem;color:#991b1b;font-weight:800;display:block;letter-spacing:.05em">TOTAL YANG HARUS DIBAYAR</span>
          <div class="big" style="font-size:2.3rem;color:#dc2626;margin:6px 0">${rp(order.amount)}</div>
          <button type="button" class="copy-pill" id="copyNominal" data-val="${order.amount}">📋 Salin Nominal</button>
        </div>

        <div style="background:#fff;border:1px solid var(--line);border-radius:18px;padding:20px;margin-bottom:18px">
          <h4 style="margin:0 0 12px;font-size:1.05rem">Barcode QRIS Resmi</h4>
          ${qrUrl ? `
            <div style="background:#fff;padding:12px;border-radius:14px;display:inline-block;border:1px solid var(--line);box-shadow:0 6px 18px rgba(15,23,42,.08)">
              <img src="${esc(qrUrl)}" alt="Barcode QRIS Pembayaran" style="max-width:270px;width:100%;height:auto;display:block;border-radius:8px">
            </div>
            <div style="margin-top:12px">
              <a href="${esc(qrUrl)}" download="QRIS-KegelNesia.png" target="_blank" class="copy-pill" style="text-decoration:none;display:inline-block">⬇️ Buka / Unduh Barcode</a>
            </div>
            <p class="mut" style="font-size:.84rem;margin:12px 0 0">
              Bisa di-scan dari <b>BCA, Mandiri, BRI, BNI, GoPay, OVO, DANA, ShopeePay</b>, dll.
            </p>
          ` : `
            <div style="background:#f8fafc;border:2px dashed #cbd5e1;border-radius:14px;padding:24px 16px;margin:8px 0">
              <div style="font-size:2.5rem;margin-bottom:8px">📷</div>
              <p style="font-weight:700;color:#334155;margin:0 0 4px">Barcode QRIS Sedang Disiapkan</p>
              <p class="mut" style="font-size:0.85rem;margin:0">Admin belum mengunggah barcode QRIS. Silakan konfirmasi langsung via tombol WhatsApp di bawah.</p>
            </div>
          `}
        </div>

        <!-- Form Kirim Bukti Pembayaran -->
        <div style="background:#f8fafc;border:1px solid var(--line);border-radius:16px;padding:18px;text-align:left;margin-bottom:16px">
          <h4 style="margin:0 0 4px;font-size:1.02rem">Sudah transfer? Upload bukti bayar di sini:</h4>
          <p class="mut" style="font-size:.82rem;margin:0 0 14px">Data atas nama pengirim, nomor WA (<b>${esc(order.whatsapp)}</b>), dan foto bukti akan langsung masuk ke Dashboard Admin untuk dikonfirmasi.</p>
          <form id="proofForm">
            <label>Atas Nama Pengirim (di m-Banking / e-Wallet)
              <input name="sender" placeholder="Contoh: Budi Santoso" required>
            </label>
            <label>Foto / Screenshot Bukti Pembayaran (maks 5 MB)
              <input id="proofFileInput" name="file" type="file" accept="image/*" required>
            </label>
            <div id="proofPreviewBox" style="display:none;text-align:center;background:#fff;padding:10px;border:1px solid var(--line);border-radius:12px">
              <img id="proofPreviewImg" alt="Preview bukti transfer" style="max-height:200px;max-width:100%;border-radius:8px;margin:0 auto;display:block">
            </div>
            <p id="proofErr" class="err"></p>
            <button class="btn ok" style="width:100%;padding:14px" id="btnSendProof">Kirim Bukti Pembayaran →</button>
          </form>
        </div>

        <div style="margin-top:16px;border-top:1px solid var(--line);padding-top:16px">
          <p class="mut" style="font-size:.86rem;margin:0 0 6px">Butuh bantuan atau mau aktivasi lebih cepat?</p>
          <a class="btn-wa" target="_blank" href="https://api.whatsapp.com/send?phone=${waNum}&text=${encodeURIComponent(waMessage)}">
            <span>💬 Konfirmasi via WhatsApp</span>
          </a>
        </div>
      </div>
    </div>`

    // Copy Nominal
    v.querySelector('#copyNominal')?.addEventListener('click', e => {
      navigator.clipboard.writeText(order.amount)
      e.target.textContent = '✓ Tersalin!'
      setTimeout(() => e.target.textContent = '📋 Salin Nominal', 2000)
    })

    // Preview Foto Bukti
    v.querySelector('#proofFileInput')?.addEventListener('change', e => {
      const f = e.target.files?.[0]
      const box = v.querySelector('#proofPreviewBox')
      const img = v.querySelector('#proofPreviewImg')
      if (f && box && img) {
        img.src = URL.createObjectURL(f)
        box.style.display = 'block'
      }
    })

    // Submit Bukti Pembayaran
    const proofForm = v.querySelector('#proofForm')
    proofForm.onsubmit = async e => {
      e.preventDefault()
      const file = proofForm.file.files[0]
      const senderName = proofForm.sender.value.trim()
      const err = v.querySelector('#proofErr')
      const btn = v.querySelector('#btnSendProof')
      err.textContent = ''

      if (!file) return (err.textContent = 'Pilih foto bukti pembayaran terlebih dahulu.')
      if (file.size > 5e6) return (err.textContent = 'Ukuran gambar maksimal 5 MB.')

      btn.disabled = true
      btn.textContent = 'Mengunggah foto bukti...'

      const userUid = st.user?.id || 'guest-' + Date.now()
      const filePath = `${userUid}/${Date.now()}-${file.name.replace(/[^\w.]/g, '_')}`

      const sb = await getSb()

      // 1. Upload foto bukti ke bucket 'proofs'
      const up = await sb.storage.from('proofs').upload(filePath, file)
      if (up.error) {
        btn.disabled = false
        btn.textContent = 'Kirim Bukti Pembayaran →'
        return (err.textContent = 'Gagal mengunggah foto bukti: ' + up.error.message)
      }

      // 2. Insert pesanan ke tabel payments
      btn.textContent = 'Menyimpan data pesanan...'
      const payload = {
        user_id: st.user?.id || null,
        customer_name: order.name,
        email: order.email,
        whatsapp: order.whatsapp,
        amount: order.amount,
        sender_name: senderName,
        proof_path: filePath,
        payment_method: order.method,
        has_addon: order.hasAddon,
        status: 'pending'
      }

      let ins = await sb.from('payments').insert(payload)
      if (ins.error && String(ins.error.message).includes('column')) {
        // Fallback jika kolom tambahan guest checkout belum dimigrasi
        ins = await sb.from('payments').insert({
          user_id: st.user?.id || null,
          amount: order.amount,
          sender_name: `${senderName} (${order.name} | WA: ${order.whatsapp})`,
          proof_path: filePath,
          status: 'pending'
        })
      }

      if (ins.error) {
        btn.disabled = false
        btn.textContent = 'Kirim Bukti Pembayaran →'
        return (err.textContent = 'Gagal menyimpan pesanan: ' + ins.error.message)
      }

      const proofPreviewUrl = URL.createObjectURL(file)
      const waConfirmDone = `Halo Admin KegelNesia, saya sudah kirim bukti pembayaran QRIS:
- Nama: ${order.name}
- Atas Nama Pengirim: ${senderName}
- WhatsApp: ${order.whatsapp}
- Email: ${order.email}
- Total: ${rp(order.amount)}

Mohon dicek & dikonfirmasi ya Admin!`

      // Tampilkan halaman sukses dengan rincian lengkap
      v.innerHTML = `
      <section class="card auth" style="max-width:560px;margin:24px auto;text-align:center">
        <div style="font-size:3rem;margin-bottom:6px">🎉</div>
        <h2>Bukti Pembayaran Terkirim!</h2>
        <p>Terima kasih, <b>${esc(order.name)}</b>. Bukti transfer atas nama <b>${esc(senderName)}</b> sejumlah <b>${rp(order.amount)}</b> sudah masuk ke sistem.</p>
        
        <div style="background:#f8fafc;border:1px solid var(--line);border-radius:14px;padding:14px;margin:16px 0;text-align:left;font-size:.88rem;display:grid;gap:6px">
          <div style="display:flex;justify-content:space-between"><span class="mut">Status:</span><span class="badge pending">Menunggu Konfirmasi Admin</span></div>
          <div style="display:flex;justify-content:space-between"><span class="mut">Nama Pemesan:</span><b>${esc(order.name)}</b></div>
          <div style="display:flex;justify-content:space-between"><span class="mut">Atas Nama Pengirim:</span><b>${esc(senderName)}</b></div>
          <div style="display:flex;justify-content:space-between"><span class="mut">No. WhatsApp:</span><b>${esc(order.whatsapp)}</b></div>
          <div style="display:flex;justify-content:space-between"><span class="mut">Email:</span><b>${esc(order.email)}</b></div>
        </div>

        <div style="margin:12px 0">
          <img src="${proofPreviewUrl}" alt="Bukti Terkirim" style="max-height:180px;border-radius:10px;border:1px solid var(--line);margin:0 auto;display:block">
        </div>

        <p class="mut" style="font-size:.86rem">Admin akan mengecek foto bukti Anda lalu mengaktifkan akses dan mengirimkan konfirmasi ke WhatsApp/Email.</p>

        <div style="margin:20px 0">
          <a class="btn-wa" target="_blank" href="https://api.whatsapp.com/send?phone=${waNum}&text=${encodeURIComponent(waConfirmDone)}">
            <span>💬 Konfirmasi Cepat ke WhatsApp Admin</span>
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
  if (st.profile?.role !== 'admin') {
    const email = st.user?.email || 'emailkamu@gmail.com'
    return (v.innerHTML = `<section class="card auth" style="max-width:540px">
      <h2>Akses ditolak</h2>
      <p>Akun <b>${esc(email)}</b> belum memiliki hak akses admin.</p>
      <p class="mut" style="font-size:.9rem">Untuk menjadikan akun ini admin, buka <b>Supabase &rarr; SQL Editor</b> lalu jalankan:</p>
      <pre style="background:#0f172a;color:#e2e8f0;padding:12px 14px;border-radius:10px;overflow-x:auto;font-size:.82rem">update profiles set role='admin' where email='${esc(email)}';</pre>
      <button class="btn ghost" style="margin-top:12px" onclick="location.reload()">Muat ulang setelah jalankan SQL</button>
    </section>`)
  }
  const sb = await getSb()
  const [{ data: pays = [] }, { data: users = [] }] = await Promise.all([
    sb.from('payments').select('*, profiles(name,email)').order('created_at', { ascending: false }),
    sb.from('profiles').select('*').order('created_at', { ascending: false })
  ])
  const proofPaths = pays.map(p => p.proof_path).filter(Boolean)
  const proofUrls = {}
  if (proofPaths.length) {
    const { data: signedList } = await sb.storage.from('proofs').createSignedUrls(proofPaths, 3600)
    if (signedList) {
      for (const item of signedList) {
        if (item.path && item.signedUrl) proofUrls[item.path] = item.signedUrl
      }
    }
  }
  const toWaUrl = (raw, msg) => {
    const clean = String(raw || '').replace(/\D/g, '')
    const num = clean.startsWith('0') ? '62' + clean.slice(1) : clean
    return num ? `https://api.whatsapp.com/send?phone=${num}&text=${encodeURIComponent(msg || '')}` : ''
  }
  const income = pays.filter(p => p.status === 'approved').reduce((a, p) => a + p.amount, 0)
  const c = st.cfg || {}

  v.innerHTML = `<h2>Dashboard Admin</h2>
  <div class="stats">
    <div class="card"><span class="mut">Pendapatan</span><div class="big">${rp(income)}</div></div>
    <div class="card"><span class="mut">Menunggu verifikasi</span><div class="big">${pays.filter(p => p.status === 'pending').length}</div></div>
    <div class="card"><span class="mut">Member aktif</span><div class="big">${users.filter(u => u.is_active).length}/${users.length}</div></div>
  </div>

  <section class="card">
    <h3>Upload Barcode QRIS &amp; Pengaturan</h3>
    <form id="cf">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px">
        <label>Harga Promo Paket (Rp)<input name="price" type="number" value="${c.price || 129000}" required></label>
        <label>Nomor WhatsApp Admin<input name="whatsapp_number" value="${esc(c.whatsapp_number || '6281234567890')}" placeholder="628xxxxxxxxxx" required></label>
      </div>
      <div style="margin-top:12px;background:#f8fafc;border:1px solid var(--line);border-radius:14px;padding:16px">
        <h4 style="margin:0 0 8px;font-size:1rem">Barcode QRIS Saat Ini</h4>
        <div id="qrPreviewWrap">
          ${c.qris_path ? `
            <div style="background:#fff;display:inline-block;padding:8px;border:1px solid var(--line);border-radius:8px">
              <img id="qrPreviewImg" src="${esc(qrisPublicUrl(c.qris_path))}" alt="Barcode QRIS" style="max-width:240px;display:block;border-radius:6px">
            </div>
            <p class="mut" style="font-size:0.82rem;margin:8px 0 0">Barcode ini tampil otomatis di layar pembayaran pembeli.</p>
          ` : `
            <div style="background:#fff3cd;color:#856404;border:1px solid #ffeeba;border-radius:8px;padding:12px">
              ⚠️ <b>Belum ada Barcode QRIS.</b> Pilih gambar barcode QRIS di bawah lalu klik <b>Simpan Pengaturan</b>.
            </div>
          `}
        </div>
        <label style="margin-top:14px">Unggah / Ganti Gambar Barcode QRIS (PNG/JPG/WEBP, maks 5 MB)
          <input id="qrisInput" name="qris" type="file" accept="image/*" style="margin-top:4px">
        </label>
      </div>
      <p id="cerr" class="err"></p>
      <p id="cok" style="color:var(--ok);font-weight:600;margin:0"></p>
      <button class="btn" id="saveCfgBtn">Simpan Pengaturan &amp; QRIS</button>
    </form>
  </section>

  <section class="card"><h3>Pembayaran &amp; Konfirmasi</h3><div class="tw"><table>
  <tr><th>Tanggal</th><th>Pemesan &amp; No. WA</th><th>Atas Nama Pengirim</th><th>Nominal</th><th>Bukti Foto</th><th>Status</th><th>Konfirmasi</th></tr>
  ${pays.map(p => {
    const custName = p.customer_name || p.profiles?.name || 'Guest'
    const custEmail = p.email || p.profiles?.email || '-'
    const waHref = toWaUrl(p.whatsapp, `Halo ${custName}, pembayaran KegelNesia kamu sebesar ${rp(p.amount)} sudah kami konfirmasi aktif! Silakan login di https://kegelnesia.vercel.app/#/login dengan email ${custEmail}`)
    const imgUrl = p.proof_path ? (proofUrls[p.proof_path] || '') : ''
    return `<tr>
      <td><span style="font-size:.82rem">${tgl(p.created_at)}</span></td>
      <td>
        <b>${esc(custName)}</b><br>
        <span class="mut" style="font-size:.8rem">${esc(custEmail)}</span><br>
        ${p.whatsapp ? `<a href="${esc(waHref)}" target="_blank" style="font-size:.8rem;font-weight:700;color:#059669;text-decoration:none">💬 ${esc(p.whatsapp)}</a>` : '<span class="mut" style="font-size:.78rem">-</span>'}
      </td>
      <td>
        <b>${esc(p.sender_name || '-')}</b><br>
        <span class="badge on" style="margin-top:4px">QRIS</span>
        ${p.has_addon ? '<span class="badge" style="margin-top:4px">+ Anti Buncit</span>' : ''}
      </td>
      <td><b>${rp(p.amount)}</b></td>
      <td>
        ${imgUrl
        ? `<img src="${esc(imgUrl)}" alt="Bukti TF" class="proof-thumb" data-a="zoom" data-url="${esc(imgUrl)}" data-name="${esc(custName)}" data-sender="${esc(p.sender_name || '-')}" data-wa="${esc(p.whatsapp || '-')}" data-amt="${rp(p.amount)}">`
        : (p.proof_path ? `<button class="btn sm ghost" data-a="view" data-path="${esc(p.proof_path)}">Lihat Foto</button>` : '<span class="mut">-</span>')}
      </td>
      <td><span class="badge ${p.status}">${p.status === 'pending' ? 'Menunggu' : (p.status === 'approved' ? 'Dikonfirmasi' : 'Ditolak')}</span></td>
      <td>
        <div class="acts">
          ${p.status === 'pending'
        ? `<button class="btn sm ok" data-a="ok" data-id="${p.id}" data-uid="${p.user_id || ''}" data-email="${esc(p.email || '')}">✓ Setujui</button><button class="btn sm bad" data-a="no" data-id="${p.id}">✕ Tolak</button>`
        : (p.status === 'rejected'
          ? `<button class="btn sm ok" data-a="ok" data-id="${p.id}" data-uid="${p.user_id || ''}" data-email="${esc(p.email || '')}">Setujui</button>`
          : (waHref ? `<a class="btn sm ghost" target="_blank" href="${esc(waHref)}" style="text-decoration:none">Kirim WA</a>` : '<span class="mut" style="font-size:.8rem">Selesai</span>'))}
        </div>
      </td>
    </tr>`
  }).join('') || '<tr><td colspan="7" style="text-align:center;padding:24px" class="mut">Belum ada pembayaran masuk.</td></tr>'}</table></div></section>
  
  <section class="card"><h3>Member</h3><div class="tw"><table><tr><th>Nama</th><th>Email</th><th>Daftar</th><th>Akses</th><th></th></tr>
  ${users.map(u => `<tr><td>${esc(u.name)}</td><td>${esc(u.email)}</td><td>${tgl(u.created_at)}</td><td><span class="badge ${u.is_active ? 'on' : ''}">${u.is_active ? 'aktif' : 'nonaktif'}</span></td>
  <td><button class="btn sm ghost" data-a="tog" data-uid="${u.id}" data-v="${u.is_active}">${u.is_active ? 'Nonaktifkan' : 'Aktifkan'}</button></td></tr>`).join('')}</table></div></section>`

  v.querySelector('#qrisInput')?.addEventListener('change', e => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    v.querySelector('#qrPreviewWrap').innerHTML = `
      <div style="background:#fff;display:inline-block;padding:8px;border:1px solid var(--line);border-radius:8px">
        <img src="${url}" alt="Preview QRIS" style="max-width:240px;display:block;border-radius:6px">
      </div>
      <p class="mut" style="font-size:0.82rem;margin:8px 0 0">Preview gambar baru. Klik <b>Simpan Pengaturan &amp; QRIS</b> untuk menerapkan.</p>`
  })

  v.onclick = async e => {
    const zoomImg = e.target.closest('[data-a="zoom"]')
    if (zoomImg) {
      const d = zoomImg.dataset
      const modal = document.createElement('div')
      modal.className = 'modal-bg'
      modal.innerHTML = `<div class="modal-box">
        <img src="${esc(d.url)}" alt="Bukti Transfer">
        <div style="text-align:left;background:#f8fafc;padding:12px;border-radius:12px;margin-bottom:14px;font-size:.88rem">
          <div><b>Pemesan:</b> ${esc(d.name)}</div>
          <div><b>Atas Nama:</b> ${esc(d.sender)}</div>
          <div><b>WhatsApp:</b> ${esc(d.wa)}</div>
          <div><b>Nominal:</b> ${esc(d.amt)}</div>
        </div>
        <div style="display:flex;gap:8px;justify-content:center">
          <a href="${esc(d.url)}" target="_blank" class="btn sm ghost">Buka Tab Baru</a>
          <button type="button" class="btn sm" id="closeModal">Tutup</button>
        </div>
      </div>`
      modal.onclick = ev => { if (ev.target === modal || ev.target.id === 'closeModal') modal.remove() }
      document.body.appendChild(modal)
      return
    }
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
    await load(true)
    route()
  }

  v.querySelector('#cf').onsubmit = async e => {
    e.preventDefault()
    const fd = new FormData(e.target), f = fd.get('qris'), err = v.querySelector('#cerr'), ok = v.querySelector('#cok'), btn = v.querySelector('#saveCfgBtn')
    err.textContent = ''
    ok.textContent = ''
    btn.disabled = true
    btn.textContent = 'Menyimpan...'

    const upd = {
      price: +fd.get('price'),
      whatsapp_number: fd.get('whatsapp_number')
    }
    if (f && f.size) {
      if (f.size > 5e6) {
        btn.disabled = false
        btn.textContent = 'Simpan Pengaturan & QRIS'
        return (err.textContent = 'Ukuran gambar maksimal 5 MB.')
      }
      const path = `qris-${Date.now()}.${(f.name.split('.').pop() || 'png').replace(/\W/g, '')}`
      const up = await sb.storage.from('qris').upload(path, f)
      if (up.error) {
        btn.disabled = false
        btn.textContent = 'Simpan Pengaturan & QRIS'
        return (err.textContent = up.error.message)
      }
      upd.qris_path = path
    }
    let r = await sb.from('settings').update(upd).eq('id', 1)
    if (r.error && String(r.error.message).includes('whatsapp_number')) {
      const fallbackUpd = { price: upd.price }
      if (upd.qris_path) fallbackUpd.qris_path = upd.qris_path
      r = await sb.from('settings').update(fallbackUpd).eq('id', 1)
    }
    btn.disabled = false
    btn.textContent = 'Simpan Pengaturan & QRIS'
    if (r.error) return (err.textContent = r.error.message)
    await load(true)
    await admin(v)
    const okEl = v.querySelector('#cok')
    if (okEl) okEl.textContent = '✅ Pengaturan & Barcode QRIS berhasil disimpan!'
  }
}
