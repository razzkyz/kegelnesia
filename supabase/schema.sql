-- Jalankan di Supabase > SQL Editor
create table profiles(id uuid primary key references auth.users on delete cascade, email text, name text,
  role text default 'member', is_active boolean default false, created_at timestamptz default now());
create table settings(id int primary key default 1 check(id=1), price int default 129000,
  qris_path text);
insert into settings default values;
create table payments(id uuid primary key default gen_random_uuid(), user_id uuid references profiles(id) on delete cascade,
  amount int, sender_name text, proof_path text, status text default 'pending', created_at timestamptz default now());

create function is_admin() returns boolean language sql security definer set search_path=public as
$$ select exists(select 1 from profiles where id=auth.uid() and role='admin') $$;

create function handle_new_user() returns trigger language plpgsql security definer set search_path=public as
$$ begin insert into profiles(id,email,name) values(new.id,new.email,coalesce(new.raw_user_meta_data->>'name','Member')); return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();

alter table profiles enable row level security; alter table settings enable row level security; alter table payments enable row level security;
create policy "p_sel" on profiles for select using (id=auth.uid() or is_admin());
create policy "p_upd" on profiles for update using (is_admin());
create policy "s_sel" on settings for select using (true);
create policy "s_upd" on settings for update using (is_admin());
create policy "pay_sel" on payments for select using (user_id=auth.uid() or is_admin());
create policy "pay_ins" on payments for insert with check (user_id=auth.uid() and status='pending');
create policy "pay_upd" on payments for update using (is_admin());

insert into storage.buckets(id,name,public) values('proofs','proofs',false);
create policy "pf_ins" on storage.objects for insert to authenticated with check (bucket_id='proofs' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "pf_sel" on storage.objects for select to authenticated using (bucket_id='proofs' and ((storage.foldername(name))[1]=auth.uid()::text or is_admin()));

insert into storage.buckets(id,name,public) values('qris','qris',true);
create policy "qr_ins" on storage.objects for insert to authenticated with check (bucket_id='qris' and is_admin());
create policy "qr_upd" on storage.objects for update to authenticated using (bucket_id='qris' and is_admin());
create policy "qr_del" on storage.objects for delete to authenticated using (bucket_id='qris' and is_admin());

-- Jadikan akun kamu admin (setelah daftar):
-- update profiles set role='admin' where email='emailkamu@gmail.com';
