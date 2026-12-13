create type public.submission_status as enum ('pending', 'approved', 'rejected');

create table public.submissions (
  id uuid primary key,
  title text not null check (char_length(title) between 3 and 120),
  category text not null check (category in (
    'forgotten-technology',
    'lost-places',
    'vanishing-traditions',
    'personal-fragments',
    'unfinished-ambitions'
 )),
  description text not null check (char_length(description) between 20 and 2000),
  why_it_matters text not null check (char_length(why_it_matters) between 20 and 1000),
  location text check (char_length(location) <= 120),
  image_path text check (char_length(image_path) <= 300),
  status public.submission_status not null default 'pending',
  created_at timestamptz not null default now()
);

alter table public.submissions enable row level security;

create policy "anyone can submit pending"
  on public.submissions for insert
  to anon, authenticated
  with check (status = 'pending');

create policy "public reads approved"
  on public.submissions for select
  to anon, authenticated
  using (status = 'approved');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'submission-images',
  'submission-images',
  true,
  2097152,
  array['image/webp', 'image/jpeg', 'image/png']
)
on conflict (id) do nothing;

create policy "anyone can upload submission images"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'submission-images');
