# FRAG//INDEX
Next.js App Router. Node 20+. `npm install`, copy `.env.example` to `.env.local`, set FACEIT_API_KEY, `npm run dev`. Deploy by importing repository in Vercel, set FACEIT_API_KEY in Project Settings > Environment Variables, redeploy. Demo at /profile/demo. No registration. Key is server-only. Live data not verified without key. ELO history, per-match ELO changes and weapon stats are shown only when available; additional historical data provider or demo parsing is needed. Artwork cropped from approved concepts; responsive UI is implemented in CSS, not a screenshot. No database required for current API lookup.

V2: animované vlastní SVG ranky 1–20 (11–20 nejsou oficiální FACEIT levely), plnošířkové pozadí, ELO změna pouze z dostupných hodnot API. Pokud FACEIT neposkytne historii ELO, změna zůstává nedostupná. Pro spolehlivé budoucí sledování je potřeba persistentní databáze a pravidelný sběr ELO.

## V3
Vlastní SVG emblémy pro FACEIT levely 1–10, barevně odlišené animace všech ranků, výraznější animace aktivního ranku a podpora omezeného pohybu.

V5: Official circular levels 1–10 and Challenger reference badge. Browser-local observed Elo changes only, polling every 90 seconds while profile is open. No historical backfill; Challenger status not automatically verified.

## V6 – Neon
Set DATABASE_URL (or POSTGRES_URL) and FACEIT_API_KEY in Vercel. Tables frag_players, frag_elo_history and frag_match_elo are created on first profile request. No existing tables are deleted. The first observation establishes a baseline. Only a single newly visible match with changed Elo is attributed; observations are not official match Elo and can be affected by adjustments. Historical gaps remain unknown. Open profiles refresh every 90 seconds. Optional protected GET /api/cron checks up to 10 tracked players; configure CRON_SECRET and a scheduler compatible with your Vercel plan. No schedule is enabled by default. Live database and build not tested.

V8: Experimental read-only ELO diagnostics: /api/elo-probe?nick=vajperka . No historical data is imported until response semantics are verified.

## V10
Skóre z pohledu hráče, čas Europe/Prague, K/D/A, K/R, MVP, multikilly a barevné metriky. Historické ELO bez zdroje zůstává nedostupné; neoficiální endpointy v diagnostice vrátily 403.

## V11
Scoreboard využívá oficiální match stats a match details. ELO: interní endpoint vrací 403; přesné starší hodnoty nejsou dostupné. Pro průběžné sledování nastav CRON_SECRET ve Vercelu a autorizovaný plánovač GET /api/cron (Bearer CRON_SECRET), ideálně každou minutu, pokud tarif dovolí. Bez plánovače zůstává kontrola při otevřeném profilu. Pozorované změny nejsou ověřená historická data a při více zápasech mezi kontrolami se nerozpočítávají.

## V12
Set WOK_API_KEY in Vercel (same key as old CS2STATS). WOK history is joined by match ID; missing values remain unavailable. FACEIT scoreboard-summary is optional and may reject server requests. No database migration required. Live provider access not verified.

## V14
Responsive rank grid without scrollbar; distinct motion presets for all FACEIT ranks and Challenger.

## V15
Distinct CSS effects for every FACEIT rank; no API changes.

## Friends League V16
Public `/league` page. Set `LEAGUE_JOIN_CODE` to a private shared code in Vercel to allow adding members without accounts. Existing DATABASE_URL and FACEIT_API_KEY are used. Monthly seasons use UTC. Baseline is first successful observation in the month (or at joining); no retroactive history. Refresh on page visit and every two minutes while open; no background scheduler. Previous season scores remain in the database. No deletion UI. Maximum 30 members.

## V17 – správa sezóny
Nastavte samostatný silný náhodný `LEAGUE_ADMIN_CODE` ve Vercelu (jiný než LEAGUE_JOIN_CODE). V /league otevřete Administrace, vyberte konec v místním čase a uložte. Termín je uložen v nové tabulce frag_league_schedule; skóre zůstává pod původním ID. Ručně nastavená sezóna po konci zůstává zobrazena, automatická další sezóna se nezakládá. Výsledky se přestanou aktualizovat po konci; poslední zaznamenané ELO nemusí odpovídat přesně okamžiku konce. Ukončenou sezónu nelze prodloužit.

## V19 Performance Lab
Profile tab: custom rating, recent match records, map analysis, calendar (only confirmed match deltas), manual matchroom lookup and uncalibrated ELO estimate. Existing league unchanged. Discord delivery, background match archival, season Wrapped and automatic live detection are not included in this release. Live API requires deployment verification.

## V21
Interactive ELO chart with hover, touch and keyboard points. Missing per-match changes remain unknown.

## V23
Map previews: Valve game assets via https://github.com/MurkyYT/cs2-map-icons (remote images; fallback to unnumbered thumbnail, then map icon, then neutral placeholder). Artwork belongs to Valve and respective creators.

## V24
Profile DNA, recent form, observed peak, next-level progress, daily league snapshots, season race, ELO comparison, ELO King and historical season winners. Daily snapshots begin at deployment; no historical interpolation. Other awards and match-level league analytics require persistent match ingestion. No new environment variables.

V27: profile trophies derived from completed league seasons by FACEIT player ID; tied leaders share the award. No new environment variables.

## V29
Redesigned landing only: responsive hero, existing operator artwork, feature cards, Friends League CTA, scoped animations.

V31: Compact Match Room next to ELO History; responsive single column on smaller screens.

V41: Recent Form – green wins, red losses, consistent tile sizing.

## V44
Redesigned profile map performance sidebar; existing MapArt images retained. Overall winrate weighted by match count.

## V45
Removed the unavailable weapons statistics panel from the player overview.

## V47
Redesign historie zápasů; zachovává všechny dostupné řádky a stávající zdroj dat.

## V54
WOK is the primary historical ELO source. Neon stores WOK values permanently in frag_wok_history; refresh attempts are limited to once per player per 10 minutes when match data is missing. No estimated +/-25 values. Existing tracking tables are retained.

## V55
Shared Player DNA-style section headings across profile, analytics and Friends League. No changes to WOK, Neon or ELO logic.

## V57 – persistent API cache
FACEIT profile, stats, history, match details, scoreboard, teammates, live and league lookups use Neon JSON cache. Successful responses only; stale responses are used on upstream failure. Rolling match records are archived individually. WOK retains its existing per-match persistent ELO store. League rejects stale upstream data for score updates; cron does not observe cached snapshots. Live fallback is historical, not guaranteed live. Existing database tables are retained. No new environment variables. Previously unseen data cannot be restored during an outage. Browser-local preferences remain local. Database quota and backup policy still apply.

## V58
Match Timeline validates explicit round histories against final scores; unavailable if source lacks individual rounds. Existing API cache stores source responses in Neon. No demo parser included.

## V59
Redesigned metric cards: lifetime totals, real five-match rolling trends, last 10 vs previous 10 changes; no invented history. Match count chart represents available history only.

## V60
Landing background replaced with wide artwork and responsive gradient blending.

## V61
Profile loading screen, indeterminate progress, animated metric counters, reduced-motion support, navigation links, skeletons, visual polish and locally observed rank-up notifications. No API or database changes. Loading labels describe requested data, not independently measured phases.

## V62
Souhrn výkonu: čtyři kompaktní karty, SVG ikony, minigrafy z historie a změny posledních 10 proti předchozím 10 zápasům. Bez dalších API požadavků. Graf zápasů zobrazuje kumulativní počet dostupných zápasů. Procentní změny jsou procentní body.

## V63
Recent Form: scoped CSS redesign, centered compact content, existing panel grid dimensions and statistics preserved.

## V66
Public /changelog page with selected release history and navigation link. Update releases in app/changelog/page.js for future versions. No API or database changes.
V67: Comparison, database status, cached profile preview, mobile navigation, compact mode, error pages and UI polish. API status indicates configuration only.

## V68
Removed public status page, navigation link and dedicated status endpoint. Existing database and caching functionality unchanged.

## V69
Removed compact mode toggle, stored preference handling and associated CSS. Default layout retained.

## V70 – FRAG Data Engine
Fresh profile requests record actual FACEIT ELO snapshots in the additive `frag_elo_samples` table. Existing WOK and Neon history is preserved. GET `/api/v1/elo?id=FACEIT_PLAYER_ID` returns up to 500 observed snapshots (not guaranteed per-match ELO). Existing profile charts retain their previous data pipeline. The protected `/api/cron` endpoint collects five oldest tracked players per invocation without WOK. Set `CRON_SECRET` in Vercel and call with `Authorization: Bearer <secret>` from a trusted scheduler. No automatic schedule is configured; profile visits collect automatically. Do not interpret differences across multiple matches as individual match changes. Rollback: redeploy V69; no database deletion required.

## V71 – ELO archive
Profile shows a separate observed FACEIT archive graph; WOK history stays separate. Daily Vercel cron at 03:00 UTC requires CRON_SECRET in project environment. It checks up to five tracked profiles per run. For more frequent checks an external scheduler may call the same endpoint with Authorization: Bearer CRON_SECRET. Webhook receiver POST /api/webhooks/faceit requires FACEIT_WEBHOOK_SECRET and FACEIT App Studio callback header x-frag-secret with the same value. Subscribe to match_status_finished for selected user IDs. Payload handling expects event/event_type and payload.id or payload.match_id; verify actual delivery in App Studio. Snapshot may precede rating update; subsequent polling collects later values. No exact per-match delta is inferred from webhook snapshots. Secrets must not be committed. 

## V72
Unified ELO graph, consecutive duplicate display suppression, observed changes labelled as snapshot differences. Daily Hobby cron uses existing CRON_SECRET and processes up to 30 registered players in batches, subject to time limit. Existing webhook subscriptions remain static; no automatic FACEIT subscription creation. No schema deletion. Existing WOK history retained. Old match-specific tracking remains unchanged; snapshot differences are not assigned to matches.

## V73
Match history displays observed FACEIT ELO and adjacent-match snapshot differences with an asterisk. WOK values retain priority. Missing history is not estimated.

## V74
Enable Match Created alongside Match Finished in the existing FACEIT subscription. The same callback and secret apply. New paired observations use a separate table; existing data remains. Finish retries at approximately 0, 8 and 20 seconds within the function budget. No exact delta is claimed if the baseline is absent, the latest matches disagree, or ELO has not changed. Paired observations are not authoritative FACEIT per-match deltas. Live deployment and event payloads require testing.

## V75 – Background Worker
Cloudflare Worker je v `worker/`. V terminálu v této složce spusť `npx wrangler login`, `npx wrangler deploy` a `npx wrangler secret put CRON_SECRET`. Zadej stejnou hodnotu jako ve Vercelu (nikdy do souboru). Worker volá chráněné API každých 5 minut, maximálně 10 hráčů v dávce. Denní Vercel cron zůstává jako záloha. Kontroluj Cloudflare logs a Vercel logs. Při 100 hráčích trvá oběh přibližně 50 minut. Dva FACEIT požadavky na hráče, maximálně 5760 denně při plných dávkách; ověř limity svého účtu. Snímky nejsou potvrzené změny konkrétního zápasu. Worker nevyžaduje vlastní databázový ani FACEIT klíč. V případě chyb nebo limitů změň cron na */15 * * * * a znovu nasaď. Worker není automaticky nasazen spolu s webem.

## V76
FACEIT history first, WOK fallback, stored exact ELO. Initial import up to five pages; subsequent refresh latest page every ten minutes. Diagnostic: /api/faceit-history-test?id=PLAYER_ID. HTTP 403 means direct access unavailable; existing collection remains unchanged.

## V78
PNG share card, history records, rank glow, collapsible ELO/map panels, hover polish. No API changes.

## V79
Redesigned dynamic 1600×900 PNG share card; no API changes.

V80: recovery of adjacent match ELO observations and profile fallback. Inferred changes are not official match results.

## V81
Favicon from existing brand logo; Open Graph and Twitter cards; player-specific metadata with five-minute FACEIT cache and generic branded image. No changes to ELO collection.

## V82 Premium polish
Visual-only update: hero particles and pointer glow, profile/rank entrance, navigation progress accent, session intro, share export toast, global footer and 404. Reduced-motion support. No API or database changes.

## V84
Removed duplicate Performance Lab tab; retained Analytics under Výkon na mapách and removed redundant dashboard on that tab.

V85: FACEIT autocomplete, parallel profile enrichment reads, reused cache schema initialization.

## V86
Comparison removed from global navigation and embedded in player profile. Existing /compare URL retained for old links. Second player selected through V85 autocomplete; current profile reused without refetching.

## V87
Redesigned in-profile comparison; removed footer service status link.

## V88
Removed the inner search input focus outline; retained the outer accessible focus indicator.

## V92
SteamID lookup and Steam profile URL support. Custom /id/ links require STEAM_API_KEY (or STEAM_WEB_API_KEY). Numeric links do not.

## V93
Live Match Scout: official FACEIT player and recent match stats, existing ELO prediction, map form and partial data handling. No WOK requests.

## V100
League administrator can remove a member and their league-only results using LEAGUE_ADMIN_CODE. Public player data is untouched.

## V104
Match Center: ELO from stored match-specific records, Rating and KAST columns removed. Missing values remain unknown.

## V107
Collector: výběr až 50 hráčů za cyklus, zachován časový rozpočet 40 sekund a stávající plán Cloudflare.

## V142 – Administrace
V produkčním prostředí nastav ADMIN_BASE_URL na veřejný HTTPS origin, ADMIN_SESSION_SECRET na náhodný tajný řetězec alespoň 32 znaků (např. openssl rand -hex 32). V Discord Developer Portal vytvoř OAuth aplikaci, nastav redirect URI https://cs2stats-cz.vercel.app/api/admin/callback, vyplň DISCORD_CLIENT_ID a DISCORD_CLIENT_SECRET a ADMIN_DISCORD_IDS (číselné ID povolených účtů oddělené čárkou). Pro FACEIT je nutná samostatná OAuth aplikace, FACEIT_CLIENT_ID, FACEIT_CLIENT_SECRET a ADMIN_FACEIT_IDS (ověřené OAuth subject ID). FACEIT OAuth integrace vyžaduje ověření proti skutečné aplikaci poskytovatele; běžný Data API klíč nestačí. Staré kódy ligy již neautorizují změny. Administrace /admin, veřejný GET ligy zachován. Návštěvnost se sbírá od nasazení, unikátní prohlížeče podle náhodného lokálního ID, nikoliv skutečné osoby; bez IP. Veřejný sběr může být ovlivněn blokováním nebo umělými požadavky. Zkontroluj požadavky na souhlas a ochranu soukromí před produkčním sběrem.

## V173 – Profile Badges
Profil zobrazuje nejvýše pět skutečně uložených ocenění a archivovaných sezónních trofejí podle vzácnosti. Tooltip funguje při najetí, fokusu a dotyku; +N otevře vitrínu. Používá stávající API bez změny databázového schématu. Demo profil odznaky nezobrazuje.

## V184 – Season Countdown Placement
Odpočet další sezóny je přímo pod souhrnnými statistikami Friends League, před pódiem a žebříčkem.

### V186 – Season Legacy (initial implementation)
Season MVP uses normalized archived match statistics, configurable weights and minimum matches. Season awards are finalized when a finished season is requested; archive coverage may be incomplete. Admin can assign titles and issue/revoke hashed private customization links for theme and frame. Audit log currently covers new admin actions only. No live database or production build verification.

### V188 – Identity & Competition
- New animated banners, nickname signatures, entrance effects, podium season collection accents, Best Duo (minimum five games, highest winrate), match reactions with private profile token, compact admin navigation. No ELO Race. Season collections use archived podium records; shared ELO is not calculated. Reactions are one per player per match.

### V189 – Match Reactions Removal
Removed match reaction UI, styles and API. Existing database records are left untouched. Other features unchanged.

## V190 – Profile Dashboard Layout
- Three-column desktop overview; five-match preview with full-history navigation. Existing data and card components retained.

## V191 – Profile Layout Refinement
Independent overview columns, larger ELO chart, readable match preview; existing cards and data retained.

## V193 – Visual Experience Update
Rank aura, podium effects, five animated banners in Profile Studio and subtle microanimations. No layout or database schema changes.

## V194 – Animated Navigation
Globální navigace: šikmé záložky, SVG ikony, aktivní stav, neonová linka, hover efekty a mobilní menu.
