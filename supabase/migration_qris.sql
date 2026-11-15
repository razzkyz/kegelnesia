-- Khusus kalau schema.sql lama sudah terlanjur dijalankan
alter table settings add column qris_path text;
insert into storage.buckets(id,name,public) values('qris','qris',true);
create policy "qr_ins" on storage.objects for insert to authenticated with check (bucket_id='qris' and is_admin());
create policy "qr_upd" on storage.objects for update to authenticated using (bucket_id='qris' and is_admin());
create policy "qr_del" on storage.objects for delete to authenticated using (bucket_id='qris' and is_admin());
