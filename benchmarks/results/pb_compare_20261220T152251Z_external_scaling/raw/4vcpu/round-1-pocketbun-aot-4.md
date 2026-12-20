# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-4vcpu-pocketbun-aot-4
- timestamp: 2026-12-20T13:19:06.138Z
- tests: create,auth,search,custom,delete
- benchmark source: 76f31672094d015f272fbbcf6b5fe3551299f92b
- server mode: aot
- server workers: 4
- load generator: http://load-generator:19102
- benchmark target host: application-host
- warmup request target/cap: 1000
## Creating organizations (100)
#### Creating 50 organizations [reqs:50, conc:10, rule:`""`]
```
┌─ Best:      737.301µs
├─ Worst:     6.202895ms
├─ Completed: 13.722925ms
├─ Workers:   1=24 3=26
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.08915ms
├─ Worst:     5.197091ms
├─ Completed: 17.560908ms
├─ Workers:   0=2 1=16 2=1 3=31
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      928.599µs
├─ Worst:     4.203504ms
├─ Completed: 9.054411ms
├─ Workers:   0=5 1=4 2=4 3=12
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      940.237µs
├─ Worst:     4.510455ms
├─ Completed: 10.79259ms
├─ Workers:   0=5 1=6 2=5 3=9
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      86.646491ms
├─ Worst:     2.27701973s
├─ Completed: 4.052475879s
├─ Workers:   0=52 1=49 2=57 3=92
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      198.307969ms
├─ Worst:     2.028485812s
├─ Completed: 4.053397768s
├─ Workers:   0=81 1=69 2=76 3=24
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      3.922729ms
├─ Worst:     348.784104ms
├─ Completed: 447.984298ms
├─ Workers:   0=1429 1=908 2=1396 3=1267
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      6.80331ms
├─ Worst:     543.206578ms
├─ Completed: 572.354262ms
├─ Workers:   0=1413 1=937 2=1393 3=1257
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      493.835µs
├─ Worst:     598.232359ms
├─ Completed: 1.017400884s
├─ Workers:   0=3594 1=3492 2=2200 3=3214
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      12.879424ms
├─ Worst:     487.776138ms
├─ Completed: 1.351169325s
├─ Workers:   0=3499 1=3583 2=2307 3=3111
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      2.441058ms
├─ Worst:     507.540845ms
├─ Completed: 2.047943156s
├─ Workers:   0=6960 1=7026 2=5081 3=5933
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      2.072603ms
├─ Worst:     564.579378ms
├─ Completed: 2.821041785s
├─ Workers:   0=6771 1=5401 2=6757 3=6071
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      622.167µs
├─ Worst:     539.024858ms
├─ Completed: 3.984148578s
├─ Workers:   0=14099 1=9087 2=12650 3=14164
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.690897ms
├─ Worst:     632.704034ms
├─ Completed: 5.358090571s
├─ Workers:   0=13965 1=9289 2=12559 3=14187
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      279.586422ms
├─ Worst:     4.014041134s
├─ Completed: 4.014183318s
├─ Workers:   0=51 1=65 2=67 3=67
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      63.878278ms
├─ Worst:     386.767179ms
├─ Completed: 4.039104574s
├─ Workers:   0=75 1=41 2=56 3=78
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      30.202063ms
├─ Worst:     88.639362ms
├─ Completed: 90.781199ms
├─ Workers:   0=263 1=275 2=226 3=236
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      369.887µs
├─ Worst:     24.223565ms
├─ Completed: 85.154754ms
├─ Workers:   0=187 1=263 2=250 3=300
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/zmctvz7npd2kb9n`]
```
┌─ Best:      399.412µs
├─ Worst:     25.326246ms
├─ Completed: 82.128413ms
├─ Workers:   0=293 1=205 2=243 3=259
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/zmctvz7npd2kb9n`]
```
┌─ Best:      32.863782ms
├─ Worst:     82.794838ms
├─ Completed: 85.058448ms
├─ Workers:   0=292 1=254 2=231 3=223
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      624.792µs
├─ Worst:     3.614125ms
├─ Completed: 1.055137898s
├─ Workers:   0=269 1=289 2=243 3=199
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.475574ms
├─ Worst:     135.106389ms
├─ Completed: 137.261186ms
├─ Workers:   0=253 1=239 2=229 3=279
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      52.087955ms
├─ Worst:     142.342452ms
├─ Completed: 144.758351ms
├─ Workers:   0=281 1=211 2=258 3=250
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      74.099507ms
├─ Worst:     145.995445ms
├─ Completed: 148.6678ms
├─ Workers:   0=281 1=212 2=257 3=250
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.401502ms
├─ Worst:     13.04331ms
├─ Completed: 47.792282ms
├─ Workers:   0=26 1=27 2=20 3=27
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      2.049448ms
├─ Worst:     10.357685ms
├─ Completed: 56.038106ms
├─ Workers:   0=31 1=35 2=14 3=20
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.77819ms
├─ Worst:     17.822051ms
├─ Completed: 70.26589ms
├─ Workers:   0=22 1=29 2=13 3=36
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.151184ms
├─ Worst:     17.465713ms
├─ Completed: 75.723854ms
├─ Workers:   0=24 1=34 2=17 3=25
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.457465ms
├─ Worst:     10.289132ms
├─ Completed: 37.585195ms
├─ Workers:   0=29 1=24 2=20 3=27
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.221286ms
├─ Worst:     33.847935ms
├─ Completed: 88.027881ms
├─ Workers:   0=28 1=28 2=17 3=27
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.642995ms
├─ Worst:     6.835268ms
├─ Completed: 35.838303ms
├─ Workers:   0=30 1=27 2=14 3=29
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.306918ms
├─ Worst:     6.480373ms
├─ Completed: 34.227777ms
├─ Workers:   0=31 1=24 2=14 3=31
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.02486ms
├─ Worst:     35.170647ms
├─ Completed: 95.425326ms
├─ Workers:   0=29 1=25 2=16 3=30
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.507962ms
├─ Worst:     6.011387ms
├─ Completed: 34.967671ms
├─ Workers:   0=29 1=26 2=16 3=29
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.357746ms
├─ Worst:     7.138174ms
├─ Completed: 35.798653ms
├─ Workers:   0=29 1=24 2=18 3=29
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      2.125342ms
├─ Worst:     37.533778ms
├─ Completed: 119.299846ms
├─ Workers:   0=30 1=22 2=33 3=15
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      4.17477ms
├─ Worst:     44.407484ms
├─ Completed: 180.391997ms
├─ Workers:   0=3 1=5 2=86 3=6
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.35396ms
├─ Worst:     6.182925ms
├─ Completed: 35.534476ms
├─ Workers:   0=28 1=27 2=20 3=25
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      11.396039ms
├─ Worst:     112.89084ms
├─ Completed: 572.940405ms
├─ Workers:   0=31 1=35 2=15 3=19
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.422603ms
├─ Worst:     9.134352ms
├─ Completed: 41.13263ms
├─ Workers:   0=21 1=29 2=12 3=38
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      5.533037ms
├─ Worst:     70.711613ms
├─ Completed: 291.233128ms
├─ Workers:   0=24 1=34 2=17 3=25
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.080467ms
├─ Worst:     7.101899ms
├─ Completed: 33.545359ms
├─ Workers:   0=29 1=24 2=21 3=26
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      6.71015ms
├─ Worst:     71.41955ms
├─ Completed: 335.033267ms
├─ Workers:   0=30 1=27 2=16 3=27
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      647.365µs
├─ Worst:     8.725755ms
├─ Completed: 31.078211ms
├─ Workers:   0=30 1=27 2=12 3=31
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      7.571707ms
├─ Worst:     69.032133ms
├─ Completed: 240.073642ms
├─ Workers:   0=29 1=25 2=17 3=29
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.161166ms
├─ Worst:     14.966458ms
├─ Completed: 69.050902ms
├─ Workers:   0=30 1=24 2=15 3=31
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      12.761527ms
├─ Worst:     71.695795ms
├─ Completed: 370.558109ms
├─ Workers:   0=28 1=25 2=17 3=30
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.306875ms
├─ Worst:     10.111403ms
├─ Completed: 56.302283ms
├─ Workers:   0=30 1=26 2=17 3=27
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      567.465µs
├─ Worst:     4.224585ms
├─ Completed: 1.150283913s
├─ Workers:   0=255 1=255 2=249 3=241
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.901189ms
├─ Worst:     149.932196ms
├─ Completed: 152.128014ms
├─ Workers:   0=253 1=250 2=253 3=244
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      39.501632ms
├─ Worst:     127.939912ms
├─ Completed: 130.545569ms
├─ Workers:   0=270 1=280 2=161 3=289
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      37.742203ms
├─ Worst:     155.973377ms
├─ Completed: 158.931654ms
├─ Workers:   0=270 1=280 2=161 3=289
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.805802ms
├─ Worst:     9.308274ms
├─ Completed: 45.18171ms
├─ Workers:   0=26 1=30 2=15 3=29
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      2.006313ms
├─ Worst:     13.788865ms
├─ Completed: 63.685167ms
├─ Workers:   0=42 1=27 2=10 3=21
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.751989ms
├─ Worst:     14.706848ms
├─ Completed: 69.82652ms
├─ Workers:   0=16 1=28 2=28 3=28
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.653271ms
├─ Worst:     22.280027ms
├─ Completed: 76.424701ms
├─ Workers:   0=20 1=23 2=33 3=24
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.857458ms
├─ Worst:     9.54424ms
├─ Completed: 51.981724ms
├─ Workers:   0=19 1=25 2=33 3=23
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      6.519193ms
├─ Worst:     71.5795ms
├─ Completed: 236.419516ms
├─ Workers:   0=22 1=25 2=25 3=28
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.453279ms
├─ Worst:     6.656558ms
├─ Completed: 35.294845ms
├─ Workers:   0=25 1=29 2=16 3=30
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.454621ms
├─ Worst:     7.333339ms
├─ Completed: 37.68782ms
├─ Workers:   0=28 1=31 2=13 3=28
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      7.45983ms
├─ Worst:     73.020252ms
├─ Completed: 232.53931ms
├─ Workers:   0=23 1=28 2=17 3=32
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.407431ms
├─ Worst:     8.01177ms
├─ Completed: 37.338294ms
├─ Workers:   0=26 1=31 2=15 3=28
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.353359ms
├─ Worst:     6.168343ms
├─ Completed: 33.2541ms
├─ Workers:   0=25 1=30 2=16 3=29
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      9.137256ms
├─ Worst:     82.376839ms
├─ Completed: 369.189387ms
├─ Workers:   0=32 1=18 2=25 3=25
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.196876ms
├─ Worst:     71.129804ms
├─ Completed: 357.48992ms
├─ Workers:   0=40 1=5 2=49 3=6
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.064364ms
├─ Worst:     8.712736ms
├─ Completed: 34.401298ms
├─ Workers:   0=25 1=30 2=17 3=28
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      34.782113ms
├─ Worst:     448.243357ms
├─ Completed: 1.651157323s
├─ Workers:   0=37 1=27 2=14 3=22
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.118105ms
├─ Worst:     11.452514ms
├─ Completed: 44.162685ms
├─ Workers:   0=20 1=28 2=26 3=26
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      13.125724ms
├─ Worst:     149.912306ms
├─ Completed: 632.81487ms
├─ Workers:   0=20 1=22 2=34 3=24
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      970.242µs
├─ Worst:     8.683643ms
├─ Completed: 36.847704ms
├─ Workers:   0=18 1=26 2=33 3=23
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      29.359863ms
├─ Worst:     161.080363ms
├─ Completed: 841.946916ms
├─ Workers:   0=23 1=24 2=24 3=29
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.04814ms
├─ Worst:     10.556884ms
├─ Completed: 39.770246ms
├─ Workers:   0=26 1=30 2=15 3=29
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      16.373928ms
├─ Worst:     106.792742ms
├─ Completed: 657.084976ms
├─ Workers:   0=27 1=30 2=14 3=29
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.945411ms
├─ Worst:     15.793233ms
├─ Completed: 70.303918ms
├─ Workers:   0=24 1=29 2=16 3=31
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      19.027446ms
├─ Worst:     173.80298ms
├─ Completed: 792.47984ms
├─ Workers:   0=25 1=31 2=15 3=29
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.847093ms
├─ Worst:     9.442106ms
├─ Completed: 53.281694ms
├─ Workers:   0=25 1=29 2=18 3=28
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      685.233µs
├─ Worst:     5.444372ms
├─ Completed: 1.175274755s
├─ Workers:   0=269 1=241 2=249 3=241
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      42.689776ms
├─ Worst:     151.910086ms
├─ Completed: 154.314559ms
├─ Workers:   0=264 1=245 2=248 3=243
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      35.767798ms
├─ Worst:     127.246398ms
├─ Completed: 129.623419ms
├─ Workers:   0=189 1=284 2=240 3=287
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.834257ms
├─ Worst:     171.193187ms
├─ Completed: 173.278018ms
├─ Workers:   0=194 1=279 2=241 3=286
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.399279ms
├─ Worst:     14.102818ms
├─ Completed: 50.555817ms
├─ Workers:   0=26 1=15 2=26 3=33
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.55291ms
├─ Worst:     16.597395ms
├─ Completed: 68.99774ms
├─ Workers:   0=47 1=11 2=29 3=13
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.065936ms
├─ Worst:     15.645381ms
├─ Completed: 66.640409ms
├─ Workers:   0=44 1=23 2=16 3=17
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.306999ms
├─ Worst:     21.243375ms
├─ Completed: 92.595713ms
├─ Workers:   0=38 1=12 2=25 3=25
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.160488ms
├─ Worst:     14.265242ms
├─ Completed: 70.334776ms
├─ Workers:   0=25 1=22 2=27 3=26
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      21.613033ms
├─ Worst:     136.16874ms
├─ Completed: 677.89696ms
├─ Workers:   0=23 1=17 2=30 3=30
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.064765ms
├─ Worst:     9.058118ms
├─ Completed: 37.699148ms
├─ Workers:   0=24 1=17 2=30 3=29
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.605619ms
├─ Worst:     6.090986ms
├─ Completed: 35.609079ms
├─ Workers:   0=28 1=14 2=29 3=29
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      21.204225ms
├─ Worst:     138.264577ms
├─ Completed: 671.460233ms
├─ Workers:   0=22 1=18 2=30 3=30
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.962697ms
├─ Worst:     8.730804ms
├─ Completed: 38.512023ms
├─ Workers:   0=24 1=16 2=31 3=29
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.888095ms
├─ Worst:     6.610449ms
├─ Completed: 37.518644ms
├─ Workers:   0=26 1=18 2=22 3=34
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      16.423643ms
├─ Worst:     162.796958ms
├─ Completed: 1.166846557s
├─ Workers:   0=11 1=59 3=30
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      15.682898ms
├─ Worst:     174.277903ms
├─ Completed: 1.208163464s
├─ Workers:   0=5 1=85 2=4 3=6
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.31393ms
├─ Worst:     5.636142ms
├─ Completed: 35.80906ms
├─ Workers:   0=29 1=13 2=27 3=31
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      75.379787ms
├─ Worst:     941.66541ms
├─ Completed: 3.924851191s
├─ Workers:   0=44 1=16 2=27 3=13
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.171024ms
├─ Worst:     8.760018ms
├─ Completed: 40.698195ms
├─ Workers:   0=46 1=18 2=18 3=18
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      31.477412ms
├─ Worst:     392.982824ms
├─ Completed: 1.475989737s
├─ Workers:   0=35 1=16 2=25 3=24
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.253688ms
├─ Worst:     10.403753ms
├─ Completed: 36.139717ms
├─ Workers:   0=25 1=22 2=27 3=26
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      62.965273ms
├─ Worst:     406.711687ms
├─ Completed: 1.875445713s
├─ Workers:   0=23 1=17 2=29 3=31
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.047879ms
├─ Worst:     10.422543ms
├─ Completed: 40.025983ms
├─ Workers:   0=24 1=15 2=31 3=30
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      52.984464ms
├─ Worst:     307.15121ms
├─ Completed: 1.635051608s
├─ Workers:   0=28 1=16 2=29 3=27
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.792491ms
├─ Worst:     19.791968ms
├─ Completed: 78.591424ms
├─ Workers:   0=23 1=17 2=30 3=30
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      67.7898ms
├─ Worst:     411.886513ms
├─ Completed: 1.998203638s
├─ Workers:   0=24 1=17 2=30 3=29
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      953.857µs
├─ Worst:     13.403384ms
├─ Completed: 68.16009ms
├─ Workers:   0=28 1=18 2=18 3=36
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      561.365µs
├─ Worst:     8.369829ms
├─ Completed: 1.023154101s
├─ Workers:   0=267 1=278 2=221 3=234
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      37.722772ms
├─ Worst:     177.195209ms
├─ Completed: 179.872863ms
├─ Workers:   0=268 1=279 2=211 3=242
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      36.631077ms
├─ Worst:     131.036738ms
├─ Completed: 133.816767ms
├─ Workers:   0=180 1=256 2=295 3=269
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      39.348952ms
├─ Worst:     177.833451ms
├─ Completed: 179.615997ms
├─ Workers:   0=184 1=256 2=289 3=271
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.08838ms
├─ Worst:     16.730426ms
├─ Completed: 56.531389ms
├─ Workers:   0=30 1=31 2=6 3=33
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.265867ms
├─ Worst:     17.100513ms
├─ Completed: 64.544892ms
├─ Workers:   0=42 1=37 3=21
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.330214ms
├─ Worst:     22.386488ms
├─ Completed: 93.604402ms
├─ Workers:   0=67 1=13 2=10 3=10
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.76515ms
├─ Worst:     28.967041ms
├─ Completed: 79.348064ms
├─ Workers:   0=34 1=25 2=17 3=24
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.649455ms
├─ Worst:     23.096317ms
├─ Completed: 89.263174ms
├─ Workers:   0=24 1=32 2=18 3=26
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      42.784879ms
├─ Worst:     222.376679ms
├─ Completed: 1.281982569s
├─ Workers:   0=30 1=30 2=17 3=23
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.075961ms
├─ Worst:     8.62259ms
├─ Completed: 35.354785ms
├─ Workers:   0=30 1=28 2=15 3=27
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      858.172µs
├─ Worst:     9.375003ms
├─ Completed: 36.242442ms
├─ Workers:   0=27 1=30 2=16 3=27
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      41.760445ms
├─ Worst:     208.675478ms
├─ Completed: 1.222618642s
├─ Workers:   0=30 1=28 2=18 3=24
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.230814ms
├─ Worst:     11.223709ms
├─ Completed: 42.031754ms
├─ Workers:   0=24 1=32 2=18 3=26
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.207959ms
├─ Worst:     9.045858ms
├─ Completed: 40.170259ms
├─ Workers:   1=39 2=27 3=34
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      33.354632ms
├─ Worst:     300.336392ms
├─ Completed: 1.74404041s
├─ Workers:   2=50 3=50
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      31.302711ms
├─ Worst:     320.789888ms
├─ Completed: 2.500922728s
├─ Workers:   0=3 1=5 2=87 3=5
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      985.975µs
├─ Worst:     9.998504ms
├─ Completed: 39.570286ms
├─ Workers:   0=31 1=34 2=2 3=33
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      206.758791ms
├─ Worst:     1.679565702s
├─ Completed: 8.464022439s
├─ Workers:   0=47 1=32 2=3 3=18
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.045716ms
├─ Worst:     10.173277ms
├─ Completed: 56.950712ms
├─ Workers:   0=67 1=12 2=10 3=11
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      61.323019ms
├─ Worst:     588.877606ms
├─ Completed: 2.787565412s
├─ Workers:   0=30 1=27 2=17 3=26
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.033586ms
├─ Worst:     13.772489ms
├─ Completed: 37.759187ms
├─ Workers:   0=24 1=32 2=19 3=25
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      126.105168ms
├─ Worst:     644.360676ms
├─ Completed: 3.630662902s
├─ Workers:   0=30 1=28 2=17 3=25
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      982.181µs
├─ Worst:     9.383237ms
├─ Completed: 39.271326ms
├─ Workers:   0=31 1=29 2=13 3=27
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      111.369027ms
├─ Worst:     651.994286ms
├─ Completed: 3.234148447s
├─ Workers:   0=25 1=31 2=18 3=26
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.928315ms
├─ Worst:     20.338382ms
├─ Completed: 77.435383ms
├─ Workers:   0=31 1=27 2=18 3=24
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      133.349573ms
├─ Worst:     796.456361ms
├─ Completed: 4.236446367s
├─ Workers:   0=19 1=36 2=19 3=26
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.080277ms
├─ Worst:     19.350042ms
├─ Completed: 80.658409ms
├─ Workers:   1=32 2=30 3=38
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      54.359406ms
├─ Worst:     2.089018669s
├─ Completed: 2.090143573s
├─ Workers:   0=152 1=89 2=147 3=112
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      42.68546ms
├─ Worst:     2.060235985s
├─ Completed: 2.061391557s
├─ Workers:   0=141 1=145 2=85 3=129
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      14.676381ms
├─ Worst:     513.447213ms
├─ Completed: 1.895977446s
├─ Workers:   0=98 1=145 2=117 3=140
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      12.988419ms
├─ Worst:     444.495472ms
├─ Completed: 1.881150928s
├─ Workers:   0=152 1=89 2=147 3=112
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      8.072121ms
├─ Worst:     26.45721ms
├─ Completed: 10.193183612s
├─ Workers:   0=133 1=147 2=83 3=137
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      7.653862ms
├─ Worst:     26.021774ms
├─ Completed: 10.491214512s
├─ Workers:   0=109 1=124 2=135 3=132
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      944.503µs
├─ Worst:     8.127294ms
├─ Completed: 35.243228ms
├─ Workers:   0=31 1=19 2=30 3=20
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.005686ms
├─ Worst:     6.155024ms
├─ Completed: 29.017056ms
├─ Workers:   0=25 1=25 2=24 3=26
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      881.288µs
├─ Worst:     12.689488ms
├─ Completed: 47.507805ms
├─ Workers:   0=45 1=14 2=27 3=14
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      842.2µs
├─ Worst:     9.708315ms
├─ Completed: 31.341689ms
├─ Workers:   0=24 1=26 2=24 3=26
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      843.39µs
├─ Worst:     11.34314ms
├─ Completed: 42.928236ms
├─ Workers:   0=28 1=40 2=3 3=29
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      756.701µs
├─ Worst:     9.845072ms
├─ Completed: 46.364533ms
├─ Workers:   0=39 1=29 2=9 3=23
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      829.6µs
├─ Worst:     26.276457ms
├─ Completed: 55.477312ms
├─ Workers:   0=25 1=26 2=24 3=25
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      796.15µs
├─ Worst:     11.081705ms
├─ Completed: 38.73755ms
├─ Workers:   0=12 1=28 2=23 3=37
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      816.841µs
├─ Worst:     14.146774ms
├─ Completed: 34.4031ms
├─ Workers:   0=22 1=26 2=25 3=27
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      890.472µs
├─ Worst:     9.297077ms
├─ Completed: 35.297108ms
├─ Workers:   0=24 1=26 2=25 3=25
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      63.50123ms
├─ Worst:     2.275707713s
├─ Completed: 7.672481924s
├─ Workers:   0=15 1=39 2=20 3=26
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      80.25482ms
├─ Worst:     7.009411321s
├─ Completed: 19.098926342s
├─ Workers:   0=25 1=26 2=24 3=25
└─ Errors:    0
```

---------------------------------------------------
Completed!
