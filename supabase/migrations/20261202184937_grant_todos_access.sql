-- Signed-in people may use the todos table. The row level security rules from
-- the previous migration still decide which rows they actually get.
--
-- Signed-out visitors get nothing: they have no grant at all.
grant select, insert, update, delete on public.todos to authenticated;
