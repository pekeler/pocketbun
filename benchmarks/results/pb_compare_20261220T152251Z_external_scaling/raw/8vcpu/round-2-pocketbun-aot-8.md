# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-8vcpu-pocketbun-aot-8
- timestamp: 2026-12-20T15:15:40.003Z
- tests: create,auth,search,custom,delete
- benchmark source: 76f31672094d015f272fbbcf6b5fe3551299f92b
- server mode: aot
- server workers: 8
- load generator: http://load-generator:19100
- benchmark target host: application-host
- warmup request target/cap: 1000
## Creating organizations (100)
#### Creating 50 organizations [reqs:50, conc:10, rule:`""`]
```
┌─ Best:      569.156µs
├─ Worst:     4.731927ms
├─ Completed: 10.924532ms
├─ Workers:   0=5 1=6 2=6 3=5 4=7 5=9 6=6 7=6
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      547.194µs
├─ Worst:     5.084637ms
├─ Completed: 11.119635ms
├─ Workers:   0=7 1=7 2=6 3=5 4=5 5=7 6=7 7=6
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      529.478µs
├─ Worst:     3.968896ms
├─ Completed: 6.831729ms
├─ Workers:   0=3 1=3 2=4 3=2 4=4 5=3 6=3 7=3
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      602.247µs
├─ Worst:     3.958141ms
├─ Completed: 7.126753ms
├─ Workers:   0=3 1=3 2=3 3=4 4=1 5=4 6=3 7=4
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      85.109885ms
├─ Worst:     1.286546152s
├─ Completed: 2.009210121s
├─ Workers:   0=27 1=28 2=28 3=21 4=27 5=63 6=31 7=25
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      144.57563ms
├─ Worst:     969.55248ms
├─ Completed: 1.968566811s
├─ Workers:   0=43 1=15 2=31 3=36 4=44 5=14 6=34 7=33
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      8.974316ms
├─ Worst:     387.823491ms
├─ Completed: 394.239673ms
├─ Workers:   0=580 1=584 2=574 3=573 4=729 5=714 6=619 7=627
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      9.321637ms
├─ Worst:     164.66833ms
├─ Completed: 401.861261ms
├─ Workers:   0=582 1=591 2=565 3=568 4=730 5=721 6=616 7=627
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      6.490394ms
├─ Worst:     298.994544ms
├─ Completed: 917.602675ms
├─ Workers:   0=1466 1=1485 2=1431 3=1385 4=1829 5=1795 6=1549 7=1560
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      632.492µs
├─ Worst:     673.6417ms
├─ Completed: 750.371605ms
├─ Workers:   0=1632 1=1679 2=1714 3=1703 4=944 5=1756 6=1533 7=1539
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      5.237819ms
├─ Worst:     691.0047ms
├─ Completed: 1.358206102s
├─ Workers:   0=2993 1=2913 2=2911 3=2910 4=3711 5=3364 6=3066 7=3132
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      10.765574ms
├─ Worst:     195.615106ms
├─ Completed: 2.111097973s
├─ Workers:   0=2919 1=2935 2=2854 3=2837 4=3657 5=3568 6=3098 7=3132
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      11.174739ms
├─ Worst:     307.976661ms
├─ Completed: 4.050201083s
├─ Workers:   0=5836 1=5866 2=5704 3=5697 4=7295 5=7169 6=6171 7=6262
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.172917ms
├─ Worst:     635.673172ms
├─ Completed: 3.320352834s
├─ Workers:   0=5782 1=6089 2=5736 3=5737 4=7115 5=7021 6=6414 7=6106
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      94.758165ms
├─ Worst:     1.945829559s
├─ Completed: 1.946386859s
├─ Workers:   0=26 1=35 2=17 3=31 4=43 5=39 6=28 7=31
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      60.880556ms
├─ Worst:     144.365924ms
├─ Completed: 1.994987782s
├─ Workers:   0=29 1=27 2=33 3=25 4=36 5=35 6=32 7=33
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      37.720627ms
├─ Worst:     66.104413ms
├─ Completed: 68.106308ms
├─ Workers:   0=117 1=119 2=109 3=119 4=146 5=144 6=123 7=123
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.799029ms
├─ Worst:     25.287904ms
├─ Completed: 103.165015ms
├─ Workers:   0=122 1=114 2=99 3=111 4=144 5=145 6=136 7=129
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/ghvl25xjcn4ub75`]
```
┌─ Best:      1.880172ms
├─ Worst:     22.531142ms
├─ Completed: 102.710653ms
├─ Workers:   0=106 1=117 2=119 3=123 4=142 5=142 6=122 7=129
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/ghvl25xjcn4ub75`]
```
┌─ Best:      37.48249ms
├─ Worst:     64.865947ms
├─ Completed: 66.997928ms
├─ Workers:   0=119 1=117 2=125 3=110 4=151 5=148 6=111 7=119
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      449.336µs
├─ Worst:     5.484028ms
├─ Completed: 732.217277ms
├─ Workers:   0=118 1=119 2=117 3=109 4=147 5=142 6=121 7=127
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      34.613748ms
├─ Worst:     84.544053ms
├─ Completed: 85.741127ms
├─ Workers:   0=117 1=118 2=108 3=116 4=149 5=143 6=129 7=120
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      36.567169ms
├─ Worst:     86.805109ms
├─ Completed: 88.676055ms
├─ Workers:   0=109 1=131 2=122 3=115 4=141 5=142 6=116 7=124
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      38.861766ms
├─ Worst:     262.27098ms
├─ Completed: 264.498214ms
├─ Workers:   0=105 1=133 2=119 3=114 4=140 5=141 6=122 7=126
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      919.094µs
├─ Worst:     4.094226ms
├─ Completed: 18.576836ms
├─ Workers:   0=5 1=12 2=16 3=14 4=7 5=14 6=18 7=14
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      706.273µs
├─ Worst:     5.166311ms
├─ Completed: 21.019035ms
├─ Workers:   0=7 1=1 2=7 3=14 4=18 5=23 6=14 7=16
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      851.933µs
├─ Worst:     7.845996ms
├─ Completed: 27.440215ms
├─ Workers:   0=32 1=5 2=9 3=3 4=23 5=12 6=7 7=9
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.09508ms
├─ Worst:     5.289826ms
├─ Completed: 26.805708ms
├─ Workers:   0=9 1=7 2=11 3=12 4=15 5=18 6=11 7=17
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      674.696µs
├─ Worst:     3.707884ms
├─ Completed: 16.005394ms
├─ Workers:   0=6 1=11 2=10 3=9 4=15 5=16 6=16 7=17
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.5078ms
├─ Worst:     14.934661ms
├─ Completed: 42.249106ms
├─ Workers:   0=8 1=13 2=15 3=15 4=6 5=18 6=12 7=13
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      852.805µs
├─ Worst:     3.55905ms
├─ Completed: 15.053499ms
├─ Workers:   0=8 1=10 2=9 3=9 4=15 5=18 6=14 7=17
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      673.334µs
├─ Worst:     3.474734ms
├─ Completed: 16.831348ms
├─ Workers:   0=7 1=14 2=13 3=14 4=13 5=14 6=10 7=15
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.442813ms
├─ Worst:     14.69431ms
├─ Completed: 52.439644ms
├─ Workers:   0=6 1=26 2=14 3=14 4=14 5=9 6=15 7=2
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.58752ms
├─ Worst:     4.482471ms
├─ Completed: 27.277159ms
├─ Workers:   0=44 1=8 2=3 3=7 4=19 5=7 6=6 7=6
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.096671ms
├─ Worst:     4.238403ms
├─ Completed: 28.016434ms
├─ Workers:   0=4 1=21 2=15 3=13 4=17 5=5 6=14 7=11
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.698387ms
├─ Worst:     21.859039ms
├─ Completed: 64.659527ms
├─ Workers:   0=6 1=17 2=16 3=9 4=15 5=14 6=9 7=14
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.435412ms
├─ Worst:     10.852083ms
├─ Completed: 42.571413ms
├─ Workers:   0=6 1=9 2=13 3=14 4=10 5=20 6=18 7=10
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.209331ms
├─ Worst:     4.358614ms
├─ Completed: 25.343627ms
├─ Workers:   0=4 1=4 2=14 3=20 4=8 5=14 6=17 7=19
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      10.768037ms
├─ Worst:     83.01532ms
├─ Completed: 414.306333ms
├─ Workers:   0=32 1=1 2=3 3=3 4=30 5=18 6=5 7=8
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.007427ms
├─ Worst:     3.459611ms
├─ Completed: 16.081589ms
├─ Workers:   0=11 1=8 2=13 3=10 4=13 5=14 6=15 7=16
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      3.45275ms
├─ Worst:     28.398769ms
├─ Completed: 124.767418ms
├─ Workers:   0=3 1=11 2=7 3=10 4=15 5=23 6=13 7=18
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.136781ms
├─ Worst:     4.491413ms
├─ Completed: 25.318778ms
├─ Workers:   0=11 1=10 2=14 3=13 4=10 5=14 6=14 7=14
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      6.456553ms
├─ Worst:     45.765002ms
├─ Completed: 163.626881ms
├─ Workers:   0=9 1=13 2=14 3=12 4=10 5=16 6=13 7=13
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.126517ms
├─ Worst:     5.614947ms
├─ Completed: 28.608595ms
├─ Workers:   0=5 1=10 2=11 3=9 4=16 5=19 6=10 7=20
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      4.996535ms
├─ Worst:     25.043213ms
├─ Completed: 119.02424ms
├─ Workers:   0=9 1=16 2=11 3=17 4=10 5=14 6=16 7=7
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.024132ms
├─ Worst:     7.508096ms
├─ Completed: 39.404022ms
├─ Workers:   0=36 1=19 2=9 3=5 4=26 5=1 6=4
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      5.98279ms
├─ Worst:     44.930545ms
├─ Completed: 199.913669ms
├─ Workers:   0=11 1=15 2=12 3=14 4=11 5=9 6=16 7=12
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      806.975µs
├─ Worst:     4.745117ms
├─ Completed: 18.620633ms
├─ Workers:   0=7 1=26 2=12 3=11 4=17 5=8 6=6 7=13
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      444.349µs
├─ Worst:     3.468192ms
├─ Completed: 689.280162ms
├─ Workers:   0=97 1=104 2=117 3=117 4=140 5=162 6=132 7=131
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      48.555174ms
├─ Worst:     97.819626ms
├─ Completed: 99.424282ms
├─ Workers:   0=125 1=103 2=112 3=113 4=146 5=147 6=124 7=130
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      45.135564ms
├─ Worst:     264.006834ms
├─ Completed: 264.958076ms
├─ Workers:   0=132 1=110 2=124 3=125 4=164 5=143 6=87 7=115
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      28.126397ms
├─ Worst:     265.877741ms
├─ Completed: 267.566154ms
├─ Workers:   0=135 1=114 2=124 3=131 4=163 5=136 6=81 7=116
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.542954ms
├─ Worst:     7.280924ms
├─ Completed: 34.324904ms
├─ Workers:   0=1 1=25 2=7 3=8 4=3 5=17 6=17 7=22
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      837.492µs
├─ Worst:     5.074543ms
├─ Completed: 20.515886ms
├─ Workers:   0=8 1=5 2=9 3=2 4=16 5=21 6=22 7=17
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.114718ms
├─ Worst:     7.034674ms
├─ Completed: 36.931128ms
├─ Workers:   0=6 1=11 2=7 3=7 4=8 5=9 6=43 7=9
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.037753ms
├─ Worst:     4.711065ms
├─ Completed: 23.361943ms
├─ Workers:   0=16 1=16 2=14 3=11 4=15 5=5 6=7 7=16
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      737.151µs
├─ Worst:     6.014758ms
├─ Completed: 20.052469ms
├─ Workers:   0=17 1=16 2=17 3=14 4=14 5=7 6=3 7=12
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.085997ms
├─ Worst:     32.138019ms
├─ Completed: 127.229617ms
├─ Workers:   0=14 1=14 2=10 3=12 4=19 5=3 6=9 7=19
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      706.253µs
├─ Worst:     3.682336ms
├─ Completed: 15.760685ms
├─ Workers:   0=14 1=19 2=14 3=12 4=18 5=6 6=1 7=16
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      688.937µs
├─ Worst:     3.424158ms
├─ Completed: 16.360108ms
├─ Workers:   0=17 1=7 2=12 3=12 4=27 5=9 6=5 7=11
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.828711ms
├─ Worst:     50.477408ms
├─ Completed: 156.099485ms
├─ Workers:   0=17 2=14 3=26 4=12 5=9 6=22
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      960.966µs
├─ Worst:     3.707293ms
├─ Completed: 17.205701ms
├─ Workers:   0=10 1=12 2=10 3=10 4=13 5=24 6=11 7=10
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.118765ms
├─ Worst:     4.456992ms
├─ Completed: 29.431033ms
├─ Workers:   0=7 1=7 2=10 3=16 4=11 5=40 6=6 7=3
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.339458ms
├─ Worst:     69.089509ms
├─ Completed: 255.410537ms
├─ Workers:   0=13 1=11 2=10 3=5 4=16 5=27 6=5 7=13
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      3.87066ms
├─ Worst:     38.292468ms
├─ Completed: 166.882955ms
├─ Workers:   0=6 1=17 2=13 3=8 4=12 5=11 6=11 7=22
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      647.265µs
├─ Worst:     3.495684ms
├─ Completed: 15.268595ms
├─ Workers:   0=6 1=14 2=6 3=8 4=9 5=21 6=21 7=15
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      30.620174ms
├─ Worst:     291.085895ms
├─ Completed: 1.368009636s
├─ Workers:   0=3 1=6 2=7 3=3 4=10 5=13 6=45 7=13
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      773.305µs
├─ Worst:     4.267507ms
├─ Completed: 19.094516ms
├─ Workers:   0=14 1=15 2=13 3=11 4=14 5=6 6=15 7=12
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      7.731344ms
├─ Worst:     85.388916ms
├─ Completed: 310.91134ms
├─ Workers:   0=17 1=16 2=17 3=13 4=15 5=5 6=2 7=15
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      940.767µs
├─ Worst:     7.219833ms
├─ Completed: 26.283874ms
├─ Workers:   0=17 1=15 2=14 3=15 4=15 5=8 6=2 7=14
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      16.59334ms
├─ Worst:     96.626849ms
├─ Completed: 485.275483ms
├─ Workers:   0=10 1=18 2=10 3=10 4=20 5=3 6=9 7=20
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.003912ms
├─ Worst:     4.111903ms
├─ Completed: 24.680729ms
├─ Workers:   0=15 1=15 2=13 3=10 4=19 5=7 6=3 7=18
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      8.510857ms
├─ Worst:     81.064904ms
├─ Completed: 364.506956ms
├─ Workers:   0=24 2=18 3=17 4=27 5=5 6=8 7=1
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      964.051µs
├─ Worst:     7.490751ms
├─ Completed: 38.910759ms
├─ Workers:   0=4 1=7 2=4 3=21 4=6 5=27 6=27 7=4
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      13.354111ms
├─ Worst:     103.337266ms
├─ Completed: 422.869178ms
├─ Workers:   0=16 1=9 2=15 3=17 4=17 5=13 6=6 7=7
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      950.661µs
├─ Worst:     8.91116ms
├─ Completed: 37.969191ms
├─ Workers:   0=5 1=8 2=3 3=6 4=9 5=58 6=2 7=9
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      404.94µs
├─ Worst:     5.561115ms
├─ Completed: 608.830274ms
├─ Workers:   0=123 1=122 2=121 3=116 4=151 5=93 6=137 7=137
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      34.459766ms
├─ Worst:     258.429603ms
├─ Completed: 260.023384ms
├─ Workers:   0=104 1=133 2=110 3=99 4=136 5=156 6=125 7=137
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      36.150742ms
├─ Worst:     266.801713ms
├─ Completed: 268.192797ms
├─ Workers:   0=114 1=114 2=110 3=119 4=139 5=175 6=120 7=109
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      30.089795ms
├─ Worst:     262.044888ms
├─ Completed: 264.412504ms
├─ Workers:   0=125 1=125 2=103 3=120 4=126 5=169 6=123 7=109
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.829475ms
├─ Worst:     9.019884ms
├─ Completed: 50.209084ms
├─ Workers:   0=9 1=5 2=10 3=11 4=21 5=2 6=21 7=21
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      845.854µs
├─ Worst:     5.721868ms
├─ Completed: 24.578505ms
├─ Workers:   0=10 1=15 2=8 3=7 4=28 5=5 6=9 7=18
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.463483ms
├─ Worst:     9.712717ms
├─ Completed: 50.761405ms
├─ Workers:   0=10 1=9 2=22 3=9 4=12 5=13 6=12 7=13
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.421ms
├─ Worst:     6.634943ms
├─ Completed: 27.186292ms
├─ Workers:   0=12 1=11 2=6 3=12 4=16 5=21 6=11 7=11
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.472978ms
├─ Worst:     7.672876ms
├─ Completed: 39.505466ms
├─ Workers:   0=12 1=23 2=7 3=9 4=8 5=10 6=19 7=12
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      13.736467ms
├─ Worst:     63.076513ms
├─ Completed: 334.718483ms
├─ Workers:   0=14 1=16 2=6 3=11 4=10 5=15 6=17 7=11
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.217933ms
├─ Worst:     5.849549ms
├─ Completed: 36.261178ms
├─ Workers:   0=14 1=17 2=9 3=10 4=12 5=15 6=15 7=8
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.436624ms
├─ Worst:     6.036191ms
├─ Completed: 38.351999ms
├─ Workers:   0=17 1=15 2=8 3=14 4=15 5=15 6=8 7=8
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      13.994235ms
├─ Worst:     104.845347ms
├─ Completed: 501.431082ms
├─ Workers:   0=2 2=22 3=18 4=14 5=30 6=2 7=12
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.184414ms
├─ Worst:     7.206514ms
├─ Completed: 42.313924ms
├─ Workers:   0=13 1=8 2=9 3=13 4=16 5=24 6=8 7=9
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.238646ms
├─ Worst:     7.343ms
├─ Completed: 42.378232ms
├─ Workers:   0=23 1=14 2=9 3=8 4=6 5=11 6=10 7=19
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.420732ms
├─ Worst:     157.003527ms
├─ Completed: 459.513626ms
├─ Workers:   0=5 1=13 2=20 3=7 4=12 5=15 6=17 7=11
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      11.534812ms
├─ Worst:     70.016765ms
├─ Completed: 339.60912ms
├─ Workers:   0=9 1=2 2=10 3=21 4=20 5=5 6=18 7=15
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      720.555µs
├─ Worst:     3.339328ms
├─ Completed: 18.802427ms
├─ Workers:   0=8 1=10 2=11 3=3 4=32 5=2 6=17 7=17
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      64.692556ms
├─ Worst:     661.205022ms
├─ Completed: 2.444644964s
├─ Workers:   0=9 1=9 2=24 3=12 4=16 5=8 6=4 7=18
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      811.972µs
├─ Worst:     3.366911ms
├─ Completed: 14.96059ms
├─ Workers:   0=13 1=14 2=4 3=11 4=14 5=19 6=14 7=11
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      25.824032ms
├─ Worst:     173.314571ms
├─ Completed: 735.317635ms
├─ Workers:   0=11 1=19 2=6 3=8 4=12 5=16 6=16 7=12
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      929.94µs
├─ Worst:     3.495705ms
├─ Completed: 16.781052ms
├─ Workers:   0=15 1=17 2=8 3=12 4=7 5=12 6=18 7=11
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      38.051325ms
├─ Worst:     164.236189ms
├─ Completed: 850.054316ms
├─ Workers:   0=14 1=17 2=7 3=11 4=12 5=15 6=16 7=8
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      943.921µs
├─ Worst:     3.495404ms
├─ Completed: 16.093155ms
├─ Workers:   0=15 1=17 2=7 3=11 4=15 5=15 6=13 7=7
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      34.346005ms
├─ Worst:     194.577453ms
├─ Completed: 866.427695ms
├─ Workers:   0=9 1=6 2=10 3=19 4=18 5=22 6=1 7=15
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.057853ms
├─ Worst:     5.978673ms
├─ Completed: 32.704403ms
├─ Workers:   0=10 1=3 2=21 3=14 4=8 5=28 6=7 7=9
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      40.960507ms
├─ Worst:     258.56692ms
├─ Completed: 1.146273302s
├─ Workers:   0=18 1=14 2=10 3=12 4=14 5=15 6=7 7=10
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      950.501µs
├─ Worst:     6.160618ms
├─ Completed: 21.560621ms
├─ Workers:   0=13 1=10 2=21 3=4 4=9 5=14 6=12 7=17
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      470.459µs
├─ Worst:     6.883746ms
├─ Completed: 736.429719ms
├─ Workers:   0=107 1=119 2=106 3=120 4=153 5=140 6=130 7=125
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.660962ms
├─ Worst:     270.148752ms
├─ Completed: 270.960606ms
├─ Workers:   0=119 1=124 2=111 3=104 4=148 5=125 6=139 7=130
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      35.856581ms
├─ Worst:     267.306782ms
├─ Completed: 268.457215ms
├─ Workers:   0=112 1=107 2=121 3=123 4=151 5=141 6=112 7=133
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      50.440633ms
├─ Worst:     271.724286ms
├─ Completed: 275.234982ms
├─ Workers:   0=108 1=106 2=125 3=122 4=144 5=149 6=110 7=136
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.644937ms
├─ Worst:     7.427666ms
├─ Completed: 33.298697ms
├─ Workers:   0=7 1=13 2=13 3=13 4=19 5=17 6=6 7=12
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      874.808µs
├─ Worst:     7.392333ms
├─ Completed: 22.591564ms
├─ Workers:   0=13 1=12 2=9 3=10 4=18 5=18 6=7 7=13
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.051584ms
├─ Worst:     8.020089ms
├─ Completed: 44.159244ms
├─ Workers:   0=22 1=20 2=2 3=2 4=6 5=9 6=35 7=4
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.412677ms
├─ Worst:     8.555805ms
├─ Completed: 26.659138ms
├─ Workers:   0=12 1=11 2=14 3=15 4=15 5=14 6=10 7=9
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.422913ms
├─ Worst:     8.388704ms
├─ Completed: 31.910928ms
├─ Workers:   0=11 1=15 2=15 3=13 4=12 5=11 6=6 7=17
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      25.154152ms
├─ Worst:     143.699691ms
├─ Completed: 599.586172ms
├─ Workers:   0=13 1=13 2=10 3=10 4=16 5=16 6=6 7=16
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.219887ms
├─ Worst:     4.177992ms
├─ Completed: 26.179556ms
├─ Workers:   0=11 1=11 2=18 3=14 4=16 5=16 6=5 7=9
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.351195ms
├─ Worst:     4.322771ms
├─ Completed: 26.646389ms
├─ Workers:   0=10 1=12 2=14 3=14 4=15 5=13 6=9 7=13
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      25.689408ms
├─ Worst:     220.75034ms
├─ Completed: 765.233137ms
├─ Workers:   0=10 1=3 2=5 3=3 4=19 5=22 6=18 7=20
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      777.912µs
├─ Worst:     3.680814ms
├─ Completed: 17.646646ms
├─ Workers:   0=8 1=7 2=7 3=15 4=12 5=17 6=26 7=8
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      701.205µs
├─ Worst:     3.189574ms
├─ Completed: 15.32587ms
├─ Workers:   0=10 1=15 2=14 3=4 4=13 5=15 6=11 7=18
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      26.092434ms
├─ Worst:     238.956937ms
├─ Completed: 802.700012ms
├─ Workers:   0=18 1=6 2=14 3=13 4=18 5=13 6=10 7=8
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      21.450536ms
├─ Worst:     176.335951ms
├─ Completed: 602.522276ms
├─ Workers:   0=5 1=13 2=14 3=21 4=8 5=12 6=9 7=18
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.209723ms
├─ Worst:     5.011538ms
├─ Completed: 26.291936ms
├─ Workers:   0=7 1=13 2=13 3=13 4=19 5=17 6=6 7=12
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      137.401887ms
├─ Worst:     752.257896ms
├─ Completed: 3.561838051s
├─ Workers:   0=13 1=12 2=9 3=10 4=18 5=18 6=7 7=13
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.222462ms
├─ Worst:     5.118948ms
├─ Completed: 29.392966ms
├─ Workers:   0=22 1=20 2=2 3=2 4=6 5=9 6=35 7=4
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      49.07143ms
├─ Worst:     212.976771ms
├─ Completed: 1.177582294s
├─ Workers:   0=12 1=11 2=14 3=15 4=15 5=14 6=10 7=9
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.196341ms
├─ Worst:     4.819668ms
├─ Completed: 26.422692ms
├─ Workers:   0=11 1=15 2=15 3=13 4=12 5=11 6=6 7=17
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      75.304348ms
├─ Worst:     310.652452ms
├─ Completed: 1.694866531s
├─ Workers:   0=13 1=13 2=10 3=10 4=16 5=16 6=6 7=16
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.016677ms
├─ Worst:     4.493176ms
├─ Completed: 27.307996ms
├─ Workers:   0=11 1=11 2=18 3=14 4=16 5=16 6=5 7=9
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      65.529327ms
├─ Worst:     268.383725ms
├─ Completed: 1.463876982s
├─ Workers:   0=10 1=12 2=14 3=14 4=15 5=13 6=9 7=13
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      871.463µs
├─ Worst:     4.432264ms
├─ Completed: 23.158787ms
├─ Workers:   0=10 1=3 2=5 3=3 4=19 5=22 6=18 7=20
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      80.21984ms
├─ Worst:     787.501693ms
├─ Completed: 2.660553402s
├─ Workers:   0=8 1=7 2=7 3=15 4=12 5=17 6=26 7=8
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.04986ms
├─ Worst:     7.157609ms
├─ Completed: 31.170973ms
├─ Workers:   0=10 1=15 2=14 3=4 4=13 5=15 6=11 7=18
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      27.528828ms
├─ Worst:     966.020642ms
├─ Completed: 967.273639ms
├─ Workers:   0=65 1=64 2=52 3=59 4=69 5=69 6=67 7=55
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      25.827916ms
├─ Worst:     944.103194ms
├─ Completed: 945.256291ms
├─ Workers:   0=57 1=62 2=71 3=66 4=74 5=70 6=36 7=64
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      8.445839ms
├─ Worst:     291.076489ms
├─ Completed: 1.002554852s
├─ Workers:   0=52 1=50 2=51 3=50 4=73 5=77 6=77 7=70
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      12.950532ms
├─ Worst:     279.085981ms
├─ Completed: 935.846819ms
├─ Workers:   0=67 1=65 2=52 3=57 4=66 5=68 6=71 7=54
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      7.453795ms
├─ Worst:     14.247246ms
├─ Completed: 5.106542185s
├─ Workers:   0=51 1=50 2=63 3=62 4=80 5=79 6=41 7=74
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      7.952676ms
├─ Worst:     14.772897ms
├─ Completed: 4.99508979s
├─ Workers:   0=59 1=63 2=58 3=50 4=68 5=68 6=72 7=62
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      542.767µs
├─ Worst:     6.467871ms
├─ Completed: 14.353677ms
├─ Workers:   0=15 1=15 2=8 3=11 4=13 5=11 6=16 7=11
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      559.583µs
├─ Worst:     4.125394ms
├─ Completed: 13.588204ms
├─ Workers:   0=15 1=13 2=12 3=11 4=13 5=11 6=14 7=11
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      416.708µs
├─ Worst:     81.021658ms
├─ Completed: 85.998464ms
├─ Workers:   0=10 1=10 2=8 3=13 4=13 5=24 6=15 7=7
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      495.627µs
├─ Worst:     35.536267ms
├─ Completed: 40.296036ms
├─ Workers:   0=13 1=15 2=13 3=14 4=14 5=11 6=10 7=10
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      493.593µs
├─ Worst:     37.009566ms
├─ Completed: 42.535488ms
├─ Workers:   0=14 1=21 2=13 3=14 4=14 5=12 7=12
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      595.577µs
├─ Worst:     10.141413ms
├─ Completed: 21.734702ms
├─ Workers:   0=4 2=20 3=12 4=20 5=25 7=19
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      649.567µs
├─ Worst:     10.766765ms
├─ Completed: 22.189536ms
├─ Workers:   0=13 1=7 2=10 3=7 4=17 5=16 6=14 7=16
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      646.062µs
├─ Worst:     5.56467ms
├─ Completed: 19.712587ms
├─ Workers:   0=7 1=7 2=7 3=15 4=15 5=15 6=17 7=17
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      377.009µs
├─ Worst:     14.525104ms
├─ Completed: 23.882647ms
├─ Workers:   0=13 1=12 2=13 3=5 4=18 5=12 6=14 7=13
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      682.106µs
├─ Worst:     5.527965ms
├─ Completed: 19.617804ms
├─ Workers:   0=12 1=12 2=12 3=13 4=13 5=12 6=13 7=13
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      49.96645ms
├─ Worst:     2.40450999s
├─ Completed: 6.308929927s
├─ Workers:   0=7 1=12 2=9 3=10 4=10 5=22 6=19 7=11
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      1.022239ms
├─ Worst:     6.314182197s
├─ Completed: 14.646199031s
├─ Workers:   0=13 1=14 2=12 3=11 4=14 5=11 6=13 7=12
└─ Errors:    0
```

---------------------------------------------------
Completed!
