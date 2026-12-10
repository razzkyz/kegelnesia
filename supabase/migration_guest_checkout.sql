-- Jalankan di Supabase > SQL Editor untuk mendukung checkout & upload bukti tanpa login

-- 1. Bikin user_id nullable di tabel payments (agar pembayaran tanpa login bisa tersimpan)
alter table payments alter column user_id drop not null;

-- 2. Tambah kolom data pemesan dan metode bayar
alter table payments add column if not exists customer_name text;
alter table payments add column if not exists email text;
alter table payments add column if not exists whatsapp text;
alter table payments add column if not exists payment_method text default 'qris';
alter table payments add column if not exists has_addon boolean default false;

-- 3. Tambah pengaturan nomor WhatsApp di settings
alter table settings add column if not exists whatsapp_number text default '6281234567890';

-- 4. Kebijakan RLS agar user anonim maupun login bisa insert order & unggah bukti foto
drop policy if exists "pay_anon_ins" on payments;
create policy "pay_anon_ins" on payments for insert to anon with check (status='pending');

drop policy if exists "pay_ins" on payments;
create policy "pay_ins" on payments for insert to authenticated with check ((user_id=auth.uid() or user_id is null) and status='pending');

drop policy if exists "pf_anon_ins" on storage.objects;
create policy "pf_anon_ins" on storage.objects for insert to anon with check (bucket_id='proofs');

drop policy if exists "pf_ins" on storage.objects;
create policy "pf_ins" on storage.objects for insert to authenticated with check (bucket_id='proofs');
