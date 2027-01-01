-- Visit counter of Iramala Games. Totals only: no IP address, no visitor identifier.
-- Applied to the same Supabase project as the Whereabouts leaderboard.
create schema iramala;
revoke all on schema iramala from public;
create table iramala.tally(
  day date not null,
  game text not null,
  event text not null check (event in ('view','visit','start','finish')),
  country text not null default '',
  source text not null default '',
  back boolean not null default false,
  n int not null default 1,
  primary key(day,game,event,country,source,back));
alter table iramala.tally enable row level security;

create function public.ig_count(p_game text,p_event text,p_source text default '',p_back boolean default false) returns void
language plpgsql security definer set search_path='' as $$
declare d date:=(now() at time zone 'Europe/London')::date; c text; s text:=lower(coalesce(p_source,''));
begin
  if p_game is null or p_game !~ '^[a-z]{2,20}$' or p_event is null or p_event not in ('view','visit','start','finish') then return; end if;
  begin c:=upper(coalesce(current_setting('request.headers',true)::json->>'cf-ipcountry','')); exception when others then c:=''; end;
  if c !~ '^[A-Z]{2}$' then c:=''; end if;
  if p_event<>'visit' or s !~ '^[a-z0-9.-]{3,60}$' then s:=''; end if;
  update iramala.tally t set n=t.n+1 where t.day=d and t.game=p_game and t.event=p_event and t.country=c and t.source=s and t.back=coalesce(p_back,false) and t.n<1000000;
  if found then return; end if;
  if (select count(*) from iramala.tally t where t.day=d)>=3000 then return; end if;
  insert into iramala.tally(day,game,event,country,source,back) values(d,p_game,p_event,c,s,coalesce(p_back,false))
  on conflict (day,game,event,country,source,back) do update set n=iramala.tally.n+1 where iramala.tally.n<1000000;
end $$;
revoke all on function public.ig_count(text,text,text,boolean) from public;
grant execute on function public.ig_count(text,text,text,boolean) to anon,authenticated;
