# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-4vcpu-pocketbun-jit-4
- timestamp: 2026-12-20T18:08:03.096Z
- tests: create,auth,search,custom,delete
- benchmark source: 76f31672094d015f272fbbcf6b5fe3551299f92b
- server mode: jit
- server workers: 4
- load generator: http://load-generator:19102
- benchmark target host: application-host
- warmup request target/cap: 1000
## Creating organizations (100)
#### Creating 50 organizations [reqs:50, conc:10, rule:`""`]
```
┌─ Best:      1.031133ms
├─ Worst:     8.896998ms
├─ Completed: 17.722937ms
├─ Workers:   0=10 1=13 2=10 3=17
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.167007ms
├─ Worst:     9.682149ms
├─ Completed: 20.159828ms
├─ Workers:   0=18 1=19 3=13
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      891.152µs
├─ Worst:     3.525699ms
├─ Completed: 9.308677ms
├─ Workers:   0=11 1=11 3=3
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.331705ms
├─ Worst:     7.58967ms
├─ Completed: 26.652604ms
├─ Workers:   0=9 1=7 2=5 3=4
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      124.928379ms
├─ Worst:     2.089018311s
├─ Completed: 4.087144974s
├─ Workers:   0=53 1=93 2=46 3=58
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      158.673703ms
├─ Worst:     2.603781099s
├─ Completed: 4.087479418s
├─ Workers:   0=47 1=47 2=71 3=85
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      1.638358ms
├─ Worst:     366.719664ms
├─ Completed: 497.739486ms
├─ Workers:   0=1340 1=1299 2=1402 3=959
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      9.584964ms
├─ Worst:     344.96237ms
├─ Completed: 656.784698ms
├─ Workers:   0=1307 1=1128 2=1458 3=1107
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      520.274µs
├─ Worst:     497.362848ms
├─ Completed: 1.121351791s
├─ Workers:   0=3199 1=2997 2=3031 3=3273
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      4.72902ms
├─ Worst:     436.03609ms
├─ Completed: 1.664846525s
├─ Workers:   0=2870 1=2818 2=3256 3=3556
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      546.904µs
├─ Worst:     506.483091ms
├─ Completed: 2.027830484s
├─ Workers:   0=5874 1=6903 2=5917 3=6306
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.63402ms
├─ Worst:     547.984184ms
├─ Completed: 2.654479902s
├─ Workers:   0=5455 1=5936 2=6885 3=6724
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      1.536194ms
├─ Worst:     599.565777ms
├─ Completed: 3.752142261s
├─ Workers:   0=12374 1=13554 2=11507 3=12565
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.565998ms
├─ Worst:     640.726847ms
├─ Completed: 5.105315774s
├─ Workers:   0=14291 1=12940 2=11931 3=10838
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      202.622103ms
├─ Worst:     4.040594268s
├─ Completed: 4.040939879s
├─ Workers:   0=89 1=28 2=77 3=56
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      65.935047ms
├─ Worst:     356.047723ms
├─ Completed: 4.037957427s
├─ Workers:   0=81 1=42 2=77 3=50
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      49.694661ms
├─ Worst:     93.809069ms
├─ Completed: 96.139328ms
├─ Workers:   0=197 1=277 2=251 3=275
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      435.645µs
├─ Worst:     27.487542ms
├─ Completed: 92.683193ms
├─ Workers:   0=190 1=265 2=295 3=250
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/rsyjm7ytsacjq2z`]
```
┌─ Best:      691.681µs
├─ Worst:     30.251304ms
├─ Completed: 77.110676ms
├─ Workers:   0=247 1=226 2=293 3=234
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/rsyjm7ytsacjq2z`]
```
┌─ Best:      33.284371ms
├─ Worst:     78.995845ms
├─ Completed: 81.432774ms
├─ Workers:   0=280 1=254 2=208 3=258
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      791.021µs
├─ Worst:     3.608183ms
├─ Completed: 1.053461221s
├─ Workers:   0=238 1=264 2=317 3=181
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      30.040766ms
├─ Worst:     138.641219ms
├─ Completed: 140.716224ms
├─ Workers:   0=217 1=244 2=273 3=266
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      40.715741ms
├─ Worst:     138.815751ms
├─ Completed: 141.403428ms
├─ Workers:   0=220 1=285 2=246 3=249
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      44.405637ms
├─ Worst:     160.210607ms
├─ Completed: 163.739742ms
├─ Workers:   0=224 1=283 2=244 3=249
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.641361ms
├─ Worst:     15.018045ms
├─ Completed: 63.130073ms
├─ Workers:   0=33 1=17 2=24 3=26
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.56135ms
├─ Worst:     15.933493ms
├─ Completed: 67.800927ms
├─ Workers:   0=31 1=5 2=25 3=39
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.741192ms
├─ Worst:     15.820022ms
├─ Completed: 67.12662ms
├─ Workers:   0=32 1=18 2=21 3=29
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      2.201195ms
├─ Worst:     19.000462ms
├─ Completed: 87.399087ms
├─ Workers:   0=26 1=17 2=32 3=25
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.309312ms
├─ Worst:     13.45487ms
├─ Completed: 42.439216ms
├─ Workers:   0=26 1=19 2=27 3=28
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.612243ms
├─ Worst:     39.735295ms
├─ Completed: 97.837526ms
├─ Workers:   0=28 1=21 2=25 3=26
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      917.782µs
├─ Worst:     5.012518ms
├─ Completed: 31.668738ms
├─ Workers:   0=36 1=8 2=24 3=32
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      946.536µs
├─ Worst:     6.045614ms
├─ Completed: 30.08256ms
├─ Workers:   0=34 1=15 2=17 3=34
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.437261ms
├─ Worst:     39.524307ms
├─ Completed: 115.855788ms
├─ Workers:   0=31 1=10 2=24 3=35
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      910.721µs
├─ Worst:     7.050507ms
├─ Completed: 33.793198ms
├─ Workers:   0=29 1=20 2=29 3=22
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      832.833µs
├─ Worst:     7.704131ms
├─ Completed: 38.321947ms
├─ Workers:   1=28 2=43 3=29
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.621241ms
├─ Worst:     39.980583ms
├─ Completed: 120.981865ms
├─ Workers:   1=48 2=52
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      8.578368ms
├─ Worst:     42.737996ms
├─ Completed: 161.305327ms
├─ Workers:   0=2 1=93 2=1 3=4
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.435603ms
├─ Worst:     7.947317ms
├─ Completed: 45.270879ms
├─ Workers:   0=33 1=17 2=25 3=25
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      11.095457ms
├─ Worst:     137.453509ms
├─ Completed: 626.222196ms
├─ Workers:   0=32 1=7 2=23 3=38
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.238084ms
├─ Worst:     9.226514ms
├─ Completed: 40.647678ms
├─ Workers:   0=30 1=18 2=23 3=29
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      6.550033ms
├─ Worst:     57.74247ms
├─ Completed: 214.815252ms
├─ Workers:   0=27 1=16 2=32 3=25
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.013336ms
├─ Worst:     8.857808ms
├─ Completed: 33.99557ms
├─ Workers:   0=25 1=20 2=27 3=28
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      8.399347ms
├─ Worst:     70.497427ms
├─ Completed: 324.224523ms
├─ Workers:   0=29 1=20 2=25 3=26
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.197813ms
├─ Worst:     9.6956ms
├─ Completed: 38.211439ms
├─ Workers:   0=36 1=9 2=22 3=33
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      5.892573ms
├─ Worst:     65.846233ms
├─ Completed: 277.627116ms
├─ Workers:   0=34 1=14 2=19 3=33
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.758078ms
├─ Worst:     19.778022ms
├─ Completed: 51.888867ms
├─ Workers:   0=31 1=10 2=24 3=35
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      6.749543ms
├─ Worst:     73.506879ms
├─ Completed: 336.355842ms
├─ Workers:   0=27 1=22 2=29 3=22
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.655603ms
├─ Worst:     15.930058ms
├─ Completed: 73.491956ms
├─ Workers:   1=29 2=44 3=27
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      634.445µs
├─ Worst:     3.654482ms
├─ Completed: 1.043217595s
├─ Workers:   0=252 1=259 2=247 3=242
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      38.199082ms
├─ Worst:     147.375382ms
├─ Completed: 149.574994ms
├─ Workers:   0=206 1=279 2=279 3=236
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.884725ms
├─ Worst:     120.500392ms
├─ Completed: 123.16858ms
├─ Workers:   0=301 1=257 2=168 3=274
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.754214ms
├─ Worst:     166.166216ms
├─ Completed: 168.524096ms
├─ Workers:   0=300 1=258 2=168 3=274
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.982335ms
├─ Worst:     10.224657ms
├─ Completed: 50.470269ms
├─ Workers:   0=6 1=40 2=18 3=36
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.08289ms
├─ Worst:     12.343658ms
├─ Completed: 63.382343ms
├─ Workers:   0=16 1=30 2=20 3=34
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.24148ms
├─ Worst:     15.697608ms
├─ Completed: 67.788278ms
├─ Workers:   0=28 1=30 2=16 3=26
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.663104ms
├─ Worst:     18.622002ms
├─ Completed: 76.379955ms
├─ Workers:   0=15 1=30 2=31 3=24
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.73349ms
├─ Worst:     10.044595ms
├─ Completed: 52.706136ms
├─ Workers:   0=24 1=19 2=37 3=20
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      5.953023ms
├─ Worst:     68.798749ms
├─ Completed: 210.850493ms
├─ Workers:   0=20 1=26 2=37 3=17
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.394169ms
├─ Worst:     8.845831ms
├─ Completed: 36.470138ms
├─ Workers:   0=23 1=28 2=25 3=24
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.404225ms
├─ Worst:     8.248621ms
├─ Completed: 40.626086ms
├─ Workers:   0=20 1=33 2=18 3=29
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.897129ms
├─ Worst:     68.91995ms
├─ Completed: 202.896846ms
├─ Workers:   0=28 1=18 2=16 3=38
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.424995ms
├─ Worst:     7.107823ms
├─ Completed: 37.552387ms
├─ Workers:   0=37 1=19 2=11 3=33
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.086226ms
├─ Worst:     9.134896ms
├─ Completed: 40.215317ms
├─ Workers:   0=36 1=13 2=19 3=32
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      7.263037ms
├─ Worst:     80.117102ms
├─ Completed: 340.648504ms
├─ Workers:   0=40 1=24 2=24 3=12
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.101357ms
├─ Worst:     63.360179ms
├─ Completed: 297.55951ms
├─ Workers:   0=15 1=11 2=71 3=3
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.32835ms
├─ Worst:     5.548224ms
├─ Completed: 33.196008ms
├─ Workers:   0=6 1=40 2=19 3=35
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      34.507533ms
├─ Worst:     381.143122ms
├─ Completed: 1.555724167s
├─ Workers:   0=16 1=30 2=21 3=33
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.266437ms
├─ Worst:     6.312935ms
├─ Completed: 39.588544ms
├─ Workers:   0=26 1=30 2=17 3=27
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      12.636679ms
├─ Worst:     129.737ms
├─ Completed: 562.494864ms
├─ Workers:   0=17 1=30 2=30 3=23
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.64687ms
├─ Worst:     6.780981ms
├─ Completed: 34.350967ms
├─ Workers:   0=23 1=19 2=37 3=21
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      18.381219ms
├─ Worst:     173.514581ms
├─ Completed: 911.212139ms
├─ Workers:   0=19 1=25 2=38 3=18
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.201068ms
├─ Worst:     12.287753ms
├─ Completed: 42.553478ms
├─ Workers:   0=25 1=29 2=23 3=23
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      15.44037ms
├─ Worst:     133.286325ms
├─ Completed: 584.004144ms
├─ Workers:   0=22 1=31 2=19 3=28
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.49447ms
├─ Worst:     33.020684ms
├─ Completed: 102.166424ms
├─ Workers:   0=27 1=18 2=15 3=40
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      14.048945ms
├─ Worst:     199.39979ms
├─ Completed: 770.37266ms
├─ Workers:   0=35 1=20 2=13 3=32
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.32201ms
├─ Worst:     11.413416ms
├─ Completed: 58.643777ms
├─ Workers:   0=37 1=13 2=18 3=32
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      597.099µs
├─ Worst:     6.420598ms
├─ Completed: 1.077161829s
├─ Workers:   0=207 1=272 2=300 3=221
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.801094ms
├─ Worst:     155.64344ms
├─ Completed: 158.10646ms
├─ Workers:   0=244 1=234 2=264 3=258
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.904039ms
├─ Worst:     127.509826ms
├─ Completed: 129.824302ms
├─ Workers:   0=268 1=265 2=180 3=287
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.01309ms
├─ Worst:     177.897812ms
├─ Completed: 180.181731ms
├─ Workers:   0=266 1=265 2=183 3=286
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.309803ms
├─ Worst:     15.037385ms
├─ Completed: 55.237407ms
├─ Workers:   0=11 1=18 2=36 3=35
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.055529ms
├─ Worst:     15.737859ms
├─ Completed: 68.702865ms
├─ Workers:   0=11 1=17 2=45 3=27
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      2.345372ms
├─ Worst:     16.916995ms
├─ Completed: 72.137085ms
├─ Workers:   0=29 1=16 2=30 3=25
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.367669ms
├─ Worst:     16.710773ms
├─ Completed: 91.116444ms
├─ Workers:   0=23 1=16 2=25 3=36
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.154299ms
├─ Worst:     13.57452ms
├─ Completed: 71.762512ms
├─ Workers:   0=24 1=32 2=35 3=9
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      16.519505ms
├─ Worst:     204.455853ms
├─ Completed: 739.110696ms
├─ Workers:   0=19 1=36 2=30 3=15
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.0291ms
├─ Worst:     9.998075ms
├─ Completed: 33.050418ms
├─ Workers:   0=19 1=32 2=33 3=16
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.610324ms
├─ Worst:     6.471515ms
├─ Completed: 36.645872ms
├─ Workers:   0=19 1=29 2=29 3=23
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      17.603867ms
├─ Worst:     118.505598ms
├─ Completed: 674.579513ms
├─ Workers:   0=18 1=29 2=28 3=25
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      886.715µs
├─ Worst:     9.061766ms
├─ Completed: 39.532128ms
├─ Workers:   0=13 1=29 2=29 3=29
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      918.613µs
├─ Worst:     7.628176ms
├─ Completed: 36.646464ms
├─ Workers:   0=22 1=41 2=23 3=14
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      16.232705ms
├─ Worst:     155.214235ms
├─ Completed: 889.63646ms
├─ Workers:   0=41 1=24 3=35
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      12.136656ms
├─ Worst:     122.898642ms
├─ Completed: 683.486846ms
├─ Workers:   0=57 1=1 2=3 3=39
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.04212ms
├─ Worst:     8.20131ms
├─ Completed: 33.837504ms
├─ Workers:   0=11 1=20 2=35 3=34
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      74.876581ms
├─ Worst:     1.028069785s
├─ Completed: 3.916466374s
├─ Workers:   0=14 1=16 2=44 3=26
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.219667ms
├─ Worst:     10.018456ms
├─ Completed: 45.53719ms
├─ Workers:   0=27 1=16 2=31 3=26
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      32.235862ms
├─ Worst:     378.907365ms
├─ Completed: 1.494808971s
├─ Workers:   0=24 1=15 2=25 3=36
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      978.855µs
├─ Worst:     8.192446ms
├─ Completed: 40.563352ms
├─ Workers:   0=24 1=34 2=35 3=7
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      44.109671ms
├─ Worst:     415.700859ms
├─ Completed: 1.949608514s
├─ Workers:   0=19 1=34 2=31 3=16
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.11618ms
├─ Worst:     9.092571ms
├─ Completed: 40.568499ms
├─ Workers:   0=20 1=33 2=32 3=15
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      42.33552ms
├─ Worst:     278.750757ms
├─ Completed: 1.68327198s
├─ Workers:   0=18 1=29 2=29 3=24
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.431977ms
├─ Worst:     18.086635ms
├─ Completed: 73.252135ms
├─ Workers:   0=18 1=28 2=28 3=26
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      50.463739ms
├─ Worst:     482.543503ms
├─ Completed: 2.208060055s
├─ Workers:   0=13 1=31 2=29 3=27
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.247059ms
├─ Worst:     14.451261ms
├─ Completed: 64.280304ms
├─ Workers:   0=23 1=41 2=21 3=15
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      625.652µs
├─ Worst:     7.612263ms
├─ Completed: 1.143642307s
├─ Workers:   0=254 1=220 2=267 3=259
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      49.203001ms
├─ Worst:     171.01047ms
├─ Completed: 173.165355ms
├─ Workers:   0=250 1=225 2=253 3=272
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.421684ms
├─ Worst:     126.858477ms
├─ Completed: 129.113832ms
├─ Workers:   0=236 1=255 2=329 3=180
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      40.120584ms
├─ Worst:     158.518199ms
├─ Completed: 160.782709ms
├─ Workers:   0=237 1=253 2=328 3=182
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.382702ms
├─ Worst:     14.073573ms
├─ Completed: 59.035277ms
├─ Workers:   0=20 1=20 2=15 3=45
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.089611ms
├─ Worst:     19.505802ms
├─ Completed: 90.341308ms
├─ Workers:   0=20 1=15 2=4 3=61
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      996.661µs
├─ Worst:     18.960511ms
├─ Completed: 63.9116ms
├─ Workers:   0=29 1=24 2=11 3=36
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.464706ms
├─ Worst:     26.944453ms
├─ Completed: 81.892215ms
├─ Workers:   0=28 1=16 2=32 3=24
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      2.278872ms
├─ Worst:     26.015294ms
├─ Completed: 79.436296ms
├─ Workers:   0=29 1=18 2=29 3=24
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      31.990611ms
├─ Worst:     253.71597ms
├─ Completed: 1.20670665s
├─ Workers:   0=25 1=25 2=28 3=22
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      909.42µs
├─ Worst:     12.148684ms
├─ Completed: 38.591903ms
├─ Workers:   0=28 1=16 2=31 3=25
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      842.889µs
├─ Worst:     8.468291ms
├─ Completed: 34.439971ms
├─ Workers:   0=30 1=11 2=32 3=27
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      32.336843ms
├─ Worst:     214.60162ms
├─ Completed: 1.251196023s
├─ Workers:   0=29 1=16 2=27 3=28
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.179226ms
├─ Worst:     8.433259ms
├─ Completed: 40.015066ms
├─ Workers:   0=26 1=19 2=29 3=26
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.168009ms
├─ Worst:     6.99284ms
├─ Completed: 35.707989ms
├─ Workers:   0=33 1=27 2=33 3=7
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      31.392711ms
├─ Worst:     319.872559ms
├─ Completed: 1.98336743s
├─ Workers:   0=9 1=34 2=57
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      38.215715ms
├─ Worst:     276.987983ms
├─ Completed: 1.98754464s
├─ Workers:   0=1 1=78 2=17 3=4
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.032535ms
├─ Worst:     5.695416ms
├─ Completed: 34.717017ms
├─ Workers:   0=21 1=20 2=13 3=46
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      152.565596ms
├─ Worst:     1.701913311s
├─ Completed: 9.496749691s
├─ Workers:   0=19 1=18 2=5 3=58
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.19522ms
├─ Worst:     7.639884ms
├─ Completed: 41.236465ms
├─ Workers:   0=29 1=23 2=12 3=36
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      71.432084ms
├─ Worst:     605.714555ms
├─ Completed: 2.646388388s
├─ Workers:   0=29 1=15 2=32 3=24
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.072875ms
├─ Worst:     5.615525ms
├─ Completed: 29.510168ms
├─ Workers:   0=29 1=18 2=29 3=24
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      87.790757ms
├─ Worst:     664.288077ms
├─ Completed: 3.418996235s
├─ Workers:   0=26 1=25 2=27 3=22
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      985.795µs
├─ Worst:     9.658384ms
├─ Completed: 39.282262ms
├─ Workers:   0=27 1=17 2=31 3=25
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      86.095955ms
├─ Worst:     684.960647ms
├─ Completed: 3.524964934s
├─ Workers:   0=29 1=11 2=33 3=27
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.853891ms
├─ Worst:     18.245685ms
├─ Completed: 81.23163ms
├─ Workers:   0=30 1=16 2=26 3=28
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      99.18235ms
├─ Worst:     1.024765289s
├─ Completed: 3.85737954s
├─ Workers:   0=27 1=18 2=29 3=26
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.778088ms
├─ Worst:     11.9812ms
├─ Completed: 58.478819ms
├─ Workers:   0=32 1=29 2=34 3=5
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      41.695646ms
├─ Worst:     618.52142ms
├─ Completed: 619.558482ms
├─ Workers:   0=79 1=172 2=104 3=145
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      33.905746ms
├─ Worst:     551.410192ms
├─ Completed: 553.591988ms
├─ Workers:   0=140 1=86 2=152 3=122
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      4.437203ms
├─ Worst:     182.318238ms
├─ Completed: 644.381681ms
├─ Workers:   0=140 1=114 2=142 3=104
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      5.465992ms
├─ Worst:     131.829301ms
├─ Completed: 564.514527ms
├─ Workers:   0=77 1=169 2=102 3=152
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.755239ms
├─ Worst:     16.452996ms
├─ Completed: 3.262941584s
├─ Workers:   0=130 1=81 2=162 3=127
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.552634ms
├─ Worst:     9.01836ms
├─ Completed: 3.284205234s
├─ Workers:   0=125 1=134 2=128 3=113
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.305435ms
├─ Worst:     8.928564ms
├─ Completed: 43.942319ms
├─ Workers:   0=13 1=36 2=14 3=37
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      998.164µs
├─ Worst:     11.002758ms
├─ Completed: 31.619564ms
├─ Workers:   0=25 1=24 2=26 3=25
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      965.384µs
├─ Worst:     18.685036ms
├─ Completed: 64.918506ms
├─ Workers:   0=15 1=46 2=15 3=24
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      863.34µs
├─ Worst:     12.400814ms
├─ Completed: 48.99002ms
├─ Workers:   0=25 1=24 2=25 3=26
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      875.899µs
├─ Worst:     21.838113ms
├─ Completed: 49.234188ms
├─ Workers:   0=35 1=10 2=28 3=27
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.011333ms
├─ Worst:     11.553468ms
├─ Completed: 42.146025ms
├─ Workers:   0=28 1=1 2=48 3=23
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      861.808µs
├─ Worst:     11.789363ms
├─ Completed: 38.937103ms
├─ Workers:   0=15 1=25 2=25 3=35
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      513.744µs
├─ Worst:     8.882685ms
├─ Completed: 39.297585ms
├─ Workers:   0=27 1=21 2=37 3=15
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      792.914µs
├─ Worst:     10.98431ms
├─ Completed: 40.276308ms
├─ Workers:   0=28 1=29 2=31 3=12
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      903.611µs
├─ Worst:     37.458716ms
├─ Completed: 63.807243ms
├─ Workers:   0=27 1=26 2=24 3=23
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      61.84059ms
├─ Worst:     2.265008409s
├─ Completed: 7.877962485s
├─ Workers:   0=45 1=16 2=24 3=15
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      48.805562ms
├─ Worst:     6.402002367s
├─ Completed: 17.716143901s
├─ Workers:   0=23 1=26 2=26 3=25
└─ Errors:    0
```

---------------------------------------------------
Completed!
