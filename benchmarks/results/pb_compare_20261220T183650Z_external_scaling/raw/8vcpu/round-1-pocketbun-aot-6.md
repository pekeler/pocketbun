# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-8vcpu-pocketbun-aot-6
- timestamp: 2026-12-20T16:59:39.646Z
- tests: create,auth,search,custom,delete
- benchmark source: 76f31672094d015f272fbbcf6b5fe3551299f92b
- server mode: aot
- server workers: 6
- load generator: http://load-generator:19100
- benchmark target host: application-host
- warmup request target/cap: 1000
## Creating organizations (100)
#### Creating 50 organizations [reqs:50, conc:10, rule:`""`]
```
┌─ Best:      584.332µs
├─ Worst:     4.542928ms
├─ Completed: 11.621601ms
├─ Workers:   1=13 2=12 3=5 4=16 5=4
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      498.56µs
├─ Worst:     5.379534ms
├─ Completed: 10.234237ms
├─ Workers:   0=12 1=10 2=6 3=5 4=10 5=7
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      470.998µs
├─ Worst:     3.409289ms
├─ Completed: 6.248428ms
├─ Workers:   0=6 1=3 2=4 3=3 4=4 5=5
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      644.132µs
├─ Worst:     4.435965ms
├─ Completed: 7.788225ms
├─ Workers:   0=7 1=4 2=4 3=3 4=4 5=3
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      72.531057ms
├─ Worst:     951.250136ms
├─ Completed: 2.067352442s
├─ Workers:   0=53 1=54 2=34 3=35 4=36 5=38
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      170.788244ms
├─ Worst:     1.067200541s
├─ Completed: 2.057824033s
├─ Workers:   0=36 1=60 2=56 3=51 4=8 5=39
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      9.488168ms
├─ Worst:     213.917608ms
├─ Completed: 338.477611ms
├─ Workers:   0=967 1=818 2=803 3=779 4=911 5=722
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      410.036µs
├─ Worst:     333.924709ms
├─ Completed: 340.379241ms
├─ Workers:   0=919 1=815 2=813 3=1025 4=739 5=689
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      9.798741ms
├─ Worst:     537.397881ms
├─ Completed: 661.95509ms
├─ Workers:   0=2414 1=2101 2=1958 3=1995 4=2174 5=1858
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      353.439µs
├─ Worst:     545.040234ms
├─ Completed: 766.088896ms
├─ Workers:   0=2155 1=2051 2=2025 3=2782 4=1785 5=1702
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      8.350053ms
├─ Worst:     395.089484ms
├─ Completed: 1.747836585s
├─ Workers:   0=4827 1=4166 2=3994 3=3862 4=4489 5=3662
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      359.588µs
├─ Worst:     819.129533ms
├─ Completed: 1.46691015s
├─ Workers:   0=6361 1=4051 2=3668 3=3769 4=3653 5=3498
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      3.356719ms
├─ Worst:     299.657236ms
├─ Completed: 3.841858474s
├─ Workers:   0=9677 1=8363 2=8043 3=7761 4=8712 5=7444
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      402.845µs
├─ Worst:     442.16058ms
├─ Completed: 3.870450792s
├─ Workers:   0=9423 1=8754 2=7743 3=7749 4=8767 5=7564
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      153.494253ms
├─ Worst:     2.013309177s
├─ Completed: 2.014051338s
├─ Workers:   0=32 1=48 2=41 3=34 4=52 5=43
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      64.074363ms
├─ Worst:     143.304274ms
├─ Completed: 2.085528689s
├─ Workers:   0=47 1=49 2=39 3=39 4=38 5=38
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      32.174621ms
├─ Worst:     67.87668ms
├─ Completed: 69.935088ms
├─ Workers:   0=197 1=155 2=162 3=156 4=181 5=149
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.343269ms
├─ Worst:     21.214308ms
├─ Completed: 93.813841ms
├─ Workers:   0=176 1=172 2=158 3=165 4=180 5=149
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/kejs9ufhrzm7um2`]
```
┌─ Best:      1.589734ms
├─ Worst:     20.245431ms
├─ Completed: 92.545247ms
├─ Workers:   0=203 1=168 2=160 3=155 4=175 5=139
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/kejs9ufhrzm7um2`]
```
┌─ Best:      21.618915ms
├─ Worst:     51.347687ms
├─ Completed: 52.514456ms
├─ Workers:   0=199 1=166 2=157 3=141 4=180 5=157
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      444.168µs
├─ Worst:     3.67229ms
├─ Completed: 667.696434ms
├─ Workers:   0=183 1=165 2=158 3=162 4=180 5=152
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.54491ms
├─ Worst:     96.254962ms
├─ Completed: 97.792948ms
├─ Workers:   0=181 1=163 2=166 3=163 4=180 5=147
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      36.797349ms
├─ Worst:     96.841898ms
├─ Completed: 98.472193ms
├─ Workers:   0=199 1=170 2=166 3=155 4=186 5=124
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      40.795217ms
├─ Worst:     270.386073ms
├─ Completed: 274.691518ms
├─ Workers:   0=201 1=168 2=166 3=152 4=188 5=125
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      948.346µs
├─ Worst:     4.521835ms
├─ Completed: 19.837509ms
├─ Workers:   0=17 1=20 2=8 3=20 4=16 5=19
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      687.168µs
├─ Worst:     4.869796ms
├─ Completed: 20.147913ms
├─ Workers:   0=11 1=18 2=12 3=20 4=21 5=18
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.713793ms
├─ Worst:     6.353008ms
├─ Completed: 35.448082ms
├─ Workers:   0=20 1=11 2=19 3=8 4=9 5=33
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.213781ms
├─ Worst:     5.268743ms
├─ Completed: 24.796981ms
├─ Workers:   0=17 1=20 2=10 3=18 4=16 5=19
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      920.633µs
├─ Worst:     5.188521ms
├─ Completed: 30.241202ms
├─ Workers:   0=16 1=23 2=12 3=20 4=12 5=17
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.764441ms
├─ Worst:     15.212776ms
├─ Completed: 64.480282ms
├─ Workers:   0=17 1=14 2=4 3=29 4=25 5=11
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      722.051µs
├─ Worst:     3.488159ms
├─ Completed: 16.869223ms
├─ Workers:   0=23 1=13 2=15 3=16 4=27 5=6
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      579.173µs
├─ Worst:     3.662053ms
├─ Completed: 17.196933ms
├─ Workers:   0=14 1=21 2=8 3=16 4=24 5=17
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.743207ms
├─ Worst:     12.807689ms
├─ Completed: 52.150961ms
├─ Workers:   0=16 1=20 2=12 3=13 4=29 5=10
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      908.482µs
├─ Worst:     4.277408ms
├─ Completed: 24.153684ms
├─ Workers:   0=19 1=21 2=11 3=12 4=25 5=12
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      948.382µs
├─ Worst:     4.53649ms
├─ Completed: 23.768972ms
├─ Workers:   0=51 1=9 2=21 3=5 4=9 5=5
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.513626ms
├─ Worst:     18.119562ms
├─ Completed: 93.264406ms
├─ Workers:   0=10 1=7 2=62 3=6 4=10 5=5
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.425563ms
├─ Worst:     11.733869ms
├─ Completed: 51.956297ms
├─ Workers:   0=20 1=23 2=9 3=18 4=9 5=21
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      691.835µs
├─ Worst:     3.480416ms
├─ Completed: 16.320755ms
├─ Workers:   0=15 1=15 2=15 3=20 4=17 5=18
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      10.773389ms
├─ Worst:     63.872231ms
├─ Completed: 342.091812ms
├─ Workers:   0=19 1=17 2=7 3=15 4=15 5=27
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.181124ms
├─ Worst:     4.969494ms
├─ Completed: 25.890285ms
├─ Workers:   0=13 1=15 2=18 3=12 4=15 5=27
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      3.430621ms
├─ Worst:     26.777365ms
├─ Completed: 108.428074ms
├─ Workers:   0=16 1=18 2=11 3=20 4=13 5=22
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      901.882µs
├─ Worst:     4.748641ms
├─ Completed: 26.958749ms
├─ Workers:   0=16 1=25 2=9 3=23 4=15 5=12
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      6.109816ms
├─ Worst:     61.240037ms
├─ Completed: 226.639462ms
├─ Workers:   0=20 1=11 2=6 3=27 4=28 5=8
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      535.399µs
├─ Worst:     3.063186ms
├─ Completed: 12.049857ms
├─ Workers:   0=21 1=14 2=15 3=13 4=27 5=10
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      4.61552ms
├─ Worst:     32.603573ms
├─ Completed: 145.281635ms
├─ Workers:   0=13 1=23 2=6 3=19 4=24 5=15
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.359322ms
├─ Worst:     5.805887ms
├─ Completed: 29.169528ms
├─ Workers:   0=19 1=17 2=17 3=8 4=30 5=9
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      5.89362ms
├─ Worst:     37.76664ms
├─ Completed: 170.46896ms
├─ Workers:   0=21 1=22 2=12 3=13 4=19 5=13
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      830.525µs
├─ Worst:     5.156356ms
├─ Completed: 34.142166ms
├─ Workers:   0=41 1=3 2=47 3=1 4=7 5=1
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      511.502µs
├─ Worst:     5.454466ms
├─ Completed: 825.101618ms
├─ Workers:   0=169 1=177 2=131 3=177 4=177 5=169
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      17.775983ms
├─ Worst:     252.058606ms
├─ Completed: 252.704712ms
├─ Workers:   0=199 1=161 2=172 3=149 4=161 5=158
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      28.881924ms
├─ Worst:     83.059436ms
├─ Completed: 86.443526ms
├─ Workers:   0=183 1=174 2=161 3=156 4=161 5=165
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      39.080774ms
├─ Worst:     250.565041ms
├─ Completed: 252.966587ms
├─ Workers:   0=184 1=172 2=159 3=156 4=161 5=168
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.186382ms
├─ Worst:     5.42383ms
├─ Completed: 24.248938ms
├─ Workers:   0=16 1=11 2=13 3=13 4=31 5=16
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      760.879µs
├─ Worst:     4.770303ms
├─ Completed: 18.563462ms
├─ Workers:   0=26 1=12 2=17 3=11 4=30 5=4
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.008964ms
├─ Worst:     6.019348ms
├─ Completed: 25.32336ms
├─ Workers:   0=25 1=19 2=15 3=18 4=18 5=5
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      985.638µs
├─ Worst:     5.616391ms
├─ Completed: 24.48267ms
├─ Workers:   0=20 1=14 2=18 3=18 4=14 5=16
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      780.368µs
├─ Worst:     4.013721ms
├─ Completed: 18.955954ms
├─ Workers:   0=29 1=10 2=15 3=13 4=23 5=10
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.293844ms
├─ Worst:     33.598936ms
├─ Completed: 136.038558ms
├─ Workers:   0=39 1=6 2=13 3=14 4=18 5=10
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      854.32µs
├─ Worst:     10.523471ms
├─ Completed: 27.051099ms
├─ Workers:   0=25 1=8 2=9 3=15 4=31 5=12
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.069304ms
├─ Worst:     4.332783ms
├─ Completed: 22.331832ms
├─ Workers:   0=16 1=10 2=23 3=14 4=22 5=15
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.723502ms
├─ Worst:     40.140125ms
├─ Completed: 144.169546ms
├─ Workers:   0=9 1=14 2=25 3=26 4=2 5=24
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      811.034µs
├─ Worst:     3.842892ms
├─ Completed: 16.61559ms
├─ Workers:   1=21 2=22 3=22 4=3 5=32
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      614.588µs
├─ Worst:     4.181615ms
├─ Completed: 20.097158ms
├─ Workers:   1=61 2=7 3=5 4=1 5=26
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      3.525663ms
├─ Worst:     52.367399ms
├─ Completed: 215.460139ms
├─ Workers:   0=25 1=14 2=13 3=19 4=18 5=11
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      3.208756ms
├─ Worst:     36.47512ms
├─ Completed: 133.85481ms
├─ Workers:   0=20 1=15 2=16 3=9 4=27 5=13
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      745.646µs
├─ Worst:     4.097547ms
├─ Completed: 18.557672ms
├─ Workers:   0=18 1=10 2=16 3=15 4=28 5=13
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      29.263159ms
├─ Worst:     209.254778ms
├─ Completed: 919.175065ms
├─ Workers:   0=30 1=19 2=16 3=11 4=23 5=1
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.020731ms
├─ Worst:     5.281526ms
├─ Completed: 19.872359ms
├─ Workers:   0=22 1=14 2=14 3=19 4=22 5=9
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      8.973821ms
├─ Worst:     80.056069ms
├─ Completed: 353.359616ms
├─ Workers:   0=24 1=11 2=18 3=17 4=14 5=16
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.283539ms
├─ Worst:     5.903023ms
├─ Completed: 38.355409ms
├─ Workers:   0=28 1=10 2=14 3=14 4=25 5=9
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      18.602341ms
├─ Worst:     162.35038ms
├─ Completed: 687.728675ms
├─ Workers:   0=32 1=8 2=13 3=13 4=23 5=11
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.302077ms
├─ Worst:     5.764775ms
├─ Completed: 38.956738ms
├─ Workers:   0=29 1=7 2=10 3=18 4=20 5=16
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      8.766539ms
├─ Worst:     122.90206ms
├─ Completed: 355.099654ms
├─ Workers:   0=15 1=10 2=23 3=17 4=20 5=15
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.275225ms
├─ Worst:     8.984287ms
├─ Completed: 41.369501ms
├─ Workers:   0=1 1=18 2=26 3=25 4=3 5=27
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      11.76741ms
├─ Worst:     110.383537ms
├─ Completed: 543.232276ms
├─ Workers:   1=25 2=16 3=14 4=3 5=42
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.09934ms
├─ Worst:     6.767539ms
├─ Completed: 37.498615ms
├─ Workers:   0=13 1=55 2=12 3=11 4=3 5=6
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      442.699µs
├─ Worst:     5.623863ms
├─ Completed: 704.50657ms
├─ Workers:   0=231 1=119 2=156 3=154 4=217 5=123
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.571906ms
├─ Worst:     262.12066ms
├─ Completed: 263.190385ms
├─ Workers:   0=192 1=184 2=156 3=149 4=175 5=144
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      35.317371ms
├─ Worst:     83.8375ms
├─ Completed: 86.353258ms
├─ Workers:   0=175 1=175 2=159 3=181 4=158 5=152
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      44.821104ms
├─ Worst:     262.546241ms
├─ Completed: 266.547083ms
├─ Workers:   0=176 1=177 2=165 3=180 4=149 5=153
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.47009ms
├─ Worst:     7.15815ms
├─ Completed: 32.811158ms
├─ Workers:   0=17 1=12 2=33 3=14 4=8 5=16
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.499113ms
├─ Worst:     6.797385ms
├─ Completed: 32.529702ms
├─ Workers:   0=32 1=20 2=2 4=28 5=18
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      946.94µs
├─ Worst:     7.111448ms
├─ Completed: 31.118069ms
├─ Workers:   0=24 1=5 2=10 3=7 4=48 5=6
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      886.189µs
├─ Worst:     6.671735ms
├─ Completed: 24.525435ms
├─ Workers:   0=17 1=13 2=17 3=19 4=14 5=20
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      860.429µs
├─ Worst:     7.754199ms
├─ Completed: 21.451053ms
├─ Workers:   0=16 1=10 2=16 3=21 4=13 5=24
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      13.792188ms
├─ Worst:     111.422956ms
├─ Completed: 420.318497ms
├─ Workers:   0=22 1=12 2=18 3=16 4=17 5=15
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.185129ms
├─ Worst:     6.015083ms
├─ Completed: 34.674471ms
├─ Workers:   0=15 1=16 2=13 3=24 4=13 5=19
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.130207ms
├─ Worst:     5.782862ms
├─ Completed: 35.52759ms
├─ Workers:   0=17 1=22 2=6 3=26 4=15 5=14
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      13.729533ms
├─ Worst:     101.625611ms
├─ Completed: 431.296407ms
├─ Workers:   0=16 1=15 2=24 3=19 4=15 5=11
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      572.624µs
├─ Worst:     3.406165ms
├─ Completed: 14.545204ms
├─ Workers:   0=26 1=22 2=20 3=7 4=21 5=4
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.337249ms
├─ Worst:     4.666797ms
├─ Completed: 26.461709ms
├─ Workers:   0=16 1=34 2=7 3=17 4=16 5=10
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.790624ms
├─ Worst:     96.354322ms
├─ Completed: 435.631613ms
├─ Workers:   0=19 1=19 2=14 3=16 4=16 5=16
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      12.270559ms
├─ Worst:     80.351806ms
├─ Completed: 381.332017ms
├─ Workers:   0=16 1=15 2=31 3=14 4=5 5=19
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.184218ms
├─ Worst:     4.925207ms
├─ Completed: 26.431773ms
├─ Workers:   0=16 1=18 2=25 3=9 4=12 5=20
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      64.245266ms
├─ Worst:     452.412202ms
├─ Completed: 2.715650962s
├─ Workers:   0=41 1=9 4=39 5=11
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      707.989µs
├─ Worst:     3.398181ms
├─ Completed: 15.831397ms
├─ Workers:   0=13 1=10 2=15 3=15 4=35 5=12
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      25.321437ms
├─ Worst:     228.26786ms
├─ Completed: 697.00256ms
├─ Workers:   0=17 1=14 2=18 3=17 4=16 5=18
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      704.463µs
├─ Worst:     2.995694ms
├─ Completed: 14.103608ms
├─ Workers:   0=15 1=7 2=17 3=23 4=13 5=25
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      38.053715ms
├─ Worst:     254.365468ms
├─ Completed: 1.000532741s
├─ Workers:   0=24 1=14 2=16 3=16 4=15 5=15
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      842.973µs
├─ Worst:     3.726407ms
├─ Completed: 16.295937ms
├─ Workers:   0=15 1=20 2=13 3=18 4=16 5=18
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      34.813961ms
├─ Worst:     315.596041ms
├─ Completed: 1.135520781s
├─ Workers:   0=18 1=21 2=3 3=30 4=13 5=15
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      951.007µs
├─ Worst:     10.312512ms
├─ Completed: 35.065571ms
├─ Workers:   0=19 1=17 2=27 3=15 4=16 5=6
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      41.685408ms
├─ Worst:     422.13387ms
├─ Completed: 1.655486123s
├─ Workers:   0=17 1=34 2=21 3=7 4=18 5=3
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.455358ms
├─ Worst:     6.378202ms
├─ Completed: 36.147905ms
├─ Workers:   0=22 1=17 2=9 3=22 4=15 5=15
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      423.41µs
├─ Worst:     4.160953ms
├─ Completed: 678.091743ms
├─ Workers:   0=193 1=146 2=150 3=159 4=183 5=169
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      39.01143ms
├─ Worst:     257.838203ms
├─ Completed: 258.631962ms
├─ Workers:   0=195 1=162 2=176 3=134 4=187 5=146
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.138953ms
├─ Worst:     93.442194ms
├─ Completed: 94.712092ms
├─ Workers:   0=183 1=170 2=165 3=144 4=193 5=145
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.412636ms
├─ Worst:     80.701855ms
├─ Completed: 82.834285ms
├─ Workers:   0=180 1=169 2=170 3=144 4=190 5=147
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      924.096µs
├─ Worst:     8.285221ms
├─ Completed: 24.2108ms
├─ Workers:   0=20 1=18 2=17 3=16 4=17 5=12
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      724.304µs
├─ Worst:     6.426364ms
├─ Completed: 22.047482ms
├─ Workers:   0=15 1=23 2=12 3=18 4=17 5=15
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.195806ms
├─ Worst:     8.878407ms
├─ Completed: 39.87283ms
├─ Workers:   0=33 1=7 2=6 3=22 4=15 5=17
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.089986ms
├─ Worst:     7.772096ms
├─ Completed: 29.979491ms
├─ Workers:   0=16 1=22 2=16 3=16 4=15 5=15
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.174404ms
├─ Worst:     7.964186ms
├─ Completed: 33.768683ms
├─ Workers:   0=16 1=20 2=16 3=17 4=15 5=16
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      25.220474ms
├─ Worst:     132.551981ms
├─ Completed: 703.627494ms
├─ Workers:   0=20 1=17 2=21 3=25 4=6 5=11
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.200713ms
├─ Worst:     5.489339ms
├─ Completed: 26.539036ms
├─ Workers:   0=12 1=11 2=16 3=35 4=13 5=13
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      687.889µs
├─ Worst:     3.453776ms
├─ Completed: 15.914321ms
├─ Workers:   0=16 1=20 2=31 3=10 4=13 5=10
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      25.250751ms
├─ Worst:     210.403674ms
├─ Completed: 694.080347ms
├─ Workers:   0=18 1=20 2=12 3=18 4=10 5=22
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.382017ms
├─ Worst:     5.587037ms
├─ Completed: 25.174004ms
├─ Workers:   0=27 1=11 2=11 3=5 4=20 5=26
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      839.769µs
├─ Worst:     8.288315ms
├─ Completed: 42.816056ms
├─ Workers:   0=15 1=14 2=22 3=5 4=34 5=10
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      25.500877ms
├─ Worst:     140.705575ms
├─ Completed: 709.659783ms
├─ Workers:   0=21 1=21 2=18 3=8 4=17 5=15
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      20.114995ms
├─ Worst:     223.374029ms
├─ Completed: 1.069646898s
├─ Workers:   0=22 1=12 2=10 3=5 4=42 5=9
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      640.007µs
├─ Worst:     8.064949ms
├─ Completed: 33.877567ms
├─ Workers:   0=18 1=21 2=16 3=16 4=17 5=12
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      135.941851ms
├─ Worst:     1.013938673s
├─ Completed: 4.741097148s
├─ Workers:   0=24 1=14 2=6 3=25 4=9 5=22
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      638.324µs
├─ Worst:     4.314115ms
├─ Completed: 16.989845ms
├─ Workers:   0=25 1=13 2=13 3=16 4=20 5=13
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      51.018251ms
├─ Worst:     262.241802ms
├─ Completed: 1.292687624s
├─ Workers:   0=16 1=22 2=15 3=17 4=15 5=15
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      961.362µs
├─ Worst:     3.708549ms
├─ Completed: 19.808573ms
├─ Workers:   0=18 1=23 2=16 3=18 4=11 5=14
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      76.541212ms
├─ Worst:     403.172828ms
├─ Completed: 2.023616294s
├─ Workers:   0=16 1=13 2=22 3=25 4=11 5=13
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.20537ms
├─ Worst:     5.011968ms
├─ Completed: 29.814972ms
├─ Workers:   0=14 1=11 2=16 3=35 4=12 5=12
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      65.661753ms
├─ Worst:     635.010146ms
├─ Completed: 1.951568989s
├─ Workers:   0=17 1=24 2=24 3=9 4=13 5=13
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.144648ms
├─ Worst:     6.019911ms
├─ Completed: 27.706818ms
├─ Workers:   0=19 1=16 2=16 3=11 4=8 5=30
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      81.018293ms
├─ Worst:     594.701019ms
├─ Completed: 2.628902546s
├─ Workers:   0=23 1=13 2=20 3=6 4=23 5=15
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.507406ms
├─ Worst:     6.713399ms
├─ Completed: 37.668263ms
├─ Workers:   0=16 1=15 2=16 3=6 4=37 5=10
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      30.029777ms
├─ Worst:     309.215846ms
├─ Completed: 310.308546ms
├─ Workers:   0=111 1=79 2=61 3=75 4=102 5=72
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      18.052411ms
├─ Worst:     299.517531ms
├─ Completed: 300.623371ms
├─ Workers:   0=82 1=92 2=95 3=103 4=60 5=68
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.213232ms
├─ Worst:     72.427081ms
├─ Completed: 272.408686ms
├─ Workers:   0=87 1=81 2=76 3=52 4=99 5=105
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.13218ms
├─ Worst:     115.165007ms
├─ Completed: 312.298762ms
├─ Workers:   0=112 1=64 2=81 3=97 4=93 5=53
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.295015ms
├─ Worst:     8.063396ms
├─ Completed: 1.876027676s
├─ Workers:   0=84 1=107 2=85 3=64 4=78 5=82
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.150868ms
├─ Worst:     8.744624ms
├─ Completed: 1.753659281s
├─ Workers:   0=95 1=77 2=67 3=78 4=113 5=70
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      660.458µs
├─ Worst:     5.25194ms
├─ Completed: 21.673839ms
├─ Workers:   0=14 1=12 2=16 3=24 4=22 5=12
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      441.776µs
├─ Worst:     7.817855ms
├─ Completed: 11.644053ms
├─ Workers:   0=18 1=11 2=19 3=24 4=11 5=17
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      553.155µs
├─ Worst:     21.109426ms
├─ Completed: 27.034484ms
├─ Workers:   0=39 1=8 2=21 3=14 4=6 5=12
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      534.107µs
├─ Worst:     5.858527ms
├─ Completed: 20.044249ms
├─ Workers:   0=15 1=11 2=22 3=24 4=12 5=16
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      437.54µs
├─ Worst:     5.481938ms
├─ Completed: 17.156748ms
├─ Workers:   0=24 1=21 2=15 3=13 4=18 5=9
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      397.109µs
├─ Worst:     5.537673ms
├─ Completed: 21.44908ms
├─ Workers:   0=14 1=38 2=14 3=10 4=10 5=14
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      423.029µs
├─ Worst:     5.278541ms
├─ Completed: 14.127183ms
├─ Workers:   0=15 1=21 2=15 3=5 4=19 5=25
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      414.486µs
├─ Worst:     14.108755ms
├─ Completed: 22.892699ms
├─ Workers:   0=15 1=16 2=17 3=9 4=21 5=22
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      433.755µs
├─ Worst:     6.018919ms
├─ Completed: 18.127213ms
├─ Workers:   0=14 1=17 2=15 3=15 4=14 5=25
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      407.876µs
├─ Worst:     11.114723ms
├─ Completed: 20.19124ms
├─ Workers:   0=17 1=17 2=15 3=13 4=19 5=19
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      51.503854ms
├─ Worst:     1.902806403s
├─ Completed: 6.204039748s
├─ Workers:   0=23 1=12 2=12 3=11 4=27 5=15
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      2.268715ms
├─ Worst:     6.621585509s
├─ Completed: 14.794477876s
├─ Workers:   0=15 1=24 2=17 3=22 4=22
└─ Errors:    0
```

---------------------------------------------------
Completed!
