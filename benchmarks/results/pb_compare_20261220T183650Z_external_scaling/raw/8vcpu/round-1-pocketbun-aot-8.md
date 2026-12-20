# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-8vcpu-pocketbun-aot-8
- timestamp: 2026-12-20T17:23:52.153Z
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
┌─ Best:      570.32µs
├─ Worst:     6.559021ms
├─ Completed: 9.054911ms
├─ Workers:   0=6 1=6 2=4 3=6 4=10 5=2 6=12 7=4
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      463.768µs
├─ Worst:     3.81676ms
├─ Completed: 7.754201ms
├─ Workers:   0=8 1=6 2=4 3=5 4=7 5=5 6=7 7=8
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      451.77µs
├─ Worst:     2.733869ms
├─ Completed: 5.389809ms
├─ Workers:   0=2 1=2 2=1 3=4 4=4 5=4 6=3 7=5
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      485.842µs
├─ Worst:     8.705213ms
├─ Completed: 8.725233ms
├─ Workers:   0=4 1=4 2=2 3=4 4=4 5=2 6=2 7=3
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      170.265806ms
├─ Worst:     1.141868506s
├─ Completed: 1.957112497s
├─ Workers:   0=30 1=28 2=17 3=30 4=49 5=36 6=25 7=35
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      110.29723ms
├─ Worst:     1.006088558s
├─ Completed: 1.972345615s
├─ Workers:   0=44 1=27 2=41 3=24 4=43 5=31 6=22 7=18
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      4.519538ms
├─ Worst:     321.362636ms
├─ Completed: 339.075281ms
├─ Workers:   0=602 1=607 2=608 3=608 4=711 5=583 6=666 7=615
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.931426ms
├─ Worst:     280.657347ms
├─ Completed: 356.85677ms
├─ Workers:   0=468 1=665 2=599 3=595 4=691 5=615 6=717 7=650
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      7.546968ms
├─ Worst:     162.923692ms
├─ Completed: 898.211498ms
├─ Workers:   0=1498 1=1466 2=1497 3=1528 4=1788 5=1585 6=1636 7=1502
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      5.267239ms
├─ Worst:     329.357807ms
├─ Completed: 916.830112ms
├─ Workers:   0=1518 1=1486 2=1511 3=1486 4=1800 5=1533 6=1661 7=1505
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      7.099318ms
├─ Worst:     191.076043ms
├─ Completed: 2.044082053s
├─ Workers:   0=3020 1=2930 2=2989 3=3058 4=3579 5=3171 6=3262 7=2991
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.155494ms
├─ Worst:     464.200343ms
├─ Completed: 1.781948136s
├─ Workers:   0=3051 1=2588 2=3100 3=3065 4=3553 5=3294 6=3224 7=3125
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      10.192998ms
├─ Worst:     251.755821ms
├─ Completed: 3.737393222s
├─ Workers:   0=6024 1=5871 2=5997 3=6105 4=7148 5=6322 6=6553 7=5980
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      867.521µs
├─ Worst:     773.259466ms
├─ Completed: 3.527220807s
├─ Workers:   0=6049 1=5931 2=6392 3=6432 4=7082 5=6361 6=5520 7=6233
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      395.064272ms
├─ Worst:     2.0206773s
├─ Completed: 2.021067585s
├─ Workers:   0=33 1=30 2=44 3=37 4=33 5=23 6=16 7=34
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      62.199466ms
├─ Worst:     138.154353ms
├─ Completed: 2.069641375s
├─ Workers:   0=21 1=30 2=37 3=34 4=42 5=30 6=21 7=35
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      29.932704ms
├─ Worst:     57.076463ms
├─ Completed: 58.841931ms
├─ Workers:   0=131 1=116 2=112 3=119 4=137 5=128 6=142 7=115
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.484246ms
├─ Worst:     20.525893ms
├─ Completed: 97.039239ms
├─ Workers:   0=121 1=114 2=99 3=118 4=147 5=139 6=148 7=114
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/msimddanu96ptkk`]
```
┌─ Best:      1.24711ms
├─ Worst:     20.214277ms
├─ Completed: 96.005788ms
├─ Workers:   0=124 1=122 2=146 3=133 4=141 5=121 6=85 7=128
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/msimddanu96ptkk`]
```
┌─ Best:      33.013403ms
├─ Worst:     59.437343ms
├─ Completed: 61.435209ms
├─ Workers:   0=113 1=118 2=134 3=122 4=139 5=114 6=129 7=131
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      465.358µs
├─ Worst:     4.956603ms
├─ Completed: 751.293712ms
├─ Workers:   0=119 1=115 2=108 3=113 4=152 5=132 6=147 7=114
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      31.134604ms
├─ Worst:     96.331466ms
├─ Completed: 97.891425ms
├─ Workers:   0=128 1=107 2=114 3=126 4=136 5=134 6=144 7=111
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.087563ms
├─ Worst:     89.396725ms
├─ Completed: 91.022904ms
├─ Workers:   0=117 1=125 2=110 3=117 4=141 5=126 6=141 7=123
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      40.323246ms
├─ Worst:     261.439814ms
├─ Completed: 263.622889ms
├─ Workers:   0=119 1=127 2=107 3=117 4=142 5=128 6=140 7=120
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      888.193µs
├─ Worst:     4.418717ms
├─ Completed: 19.018463ms
├─ Workers:   0=11 1=11 2=12 3=16 4=14 5=15 6=9 7=12
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      734.322µs
├─ Worst:     4.940058ms
├─ Completed: 20.011804ms
├─ Workers:   0=15 1=7 2=19 3=14 4=14 5=10 6=9 7=12
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      900.751µs
├─ Worst:     8.148151ms
├─ Completed: 30.80397ms
├─ Workers:   0=16 1=9 2=18 3=11 4=18 5=9 6=9 7=10
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.032829ms
├─ Worst:     4.874301ms
├─ Completed: 23.375298ms
├─ Workers:   0=9 1=17 2=16 3=14 4=15 5=11 6=7 7=11
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      809.733µs
├─ Worst:     4.46696ms
├─ Completed: 17.014638ms
├─ Workers:   0=20 1=2 2=5 3=17 4=18 5=17 6=7 7=14
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.637426ms
├─ Worst:     13.618314ms
├─ Completed: 49.82743ms
├─ Workers:   0=21 1=3 2=17 3=13 4=16 5=13 6=5 7=12
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      630.896µs
├─ Worst:     3.277846ms
├─ Completed: 15.18893ms
├─ Workers:   0=21 1=6 2=19 3=16 4=9 5=16 6=3 7=10
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      692.65µs
├─ Worst:     3.489473ms
├─ Completed: 15.607759ms
├─ Workers:   1=11 2=8 3=7 4=12 5=21 6=21 7=20
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.608353ms
├─ Worst:     20.190051ms
├─ Completed: 80.562027ms
├─ Workers:   0=3 1=13 2=3 3=13 4=18 5=4 6=37 7=9
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      719.189µs
├─ Worst:     4.042292ms
├─ Completed: 16.177433ms
├─ Workers:   1=27 2=6 3=1 4=7 5=6 6=42 7=11
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      828.243µs
├─ Worst:     3.656465ms
├─ Completed: 16.712245ms
├─ Workers:   0=13 1=35 2=13 3=7 4=8 5=12 6=6 7=6
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.658397ms
├─ Worst:     18.376681ms
├─ Completed: 71.245362ms
├─ Workers:   0=11 1=2 2=8 3=15 4=21 5=20 6=7 7=16
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      2.050015ms
├─ Worst:     13.21539ms
├─ Completed: 51.101872ms
├─ Workers:   0=16 1=9 2=11 3=17 4=17 5=11 6=6 7=13
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      577.866µs
├─ Worst:     3.156865ms
├─ Completed: 14.180146ms
├─ Workers:   0=18 1=12 2=13 3=13 4=9 5=16 6=9 7=10
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      10.656993ms
├─ Worst:     101.252037ms
├─ Completed: 359.007486ms
├─ Workers:   0=9 1=2 2=25 3=15 4=18 5=9 6=9 7=13
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.038718ms
├─ Worst:     4.234811ms
├─ Completed: 24.725703ms
├─ Workers:   0=12 1=17 2=15 3=13 4=19 5=7 6=7 7=10
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      4.080639ms
├─ Worst:     24.44406ms
├─ Completed: 116.610681ms
├─ Workers:   0=18 1=9 2=10 3=15 4=16 5=16 6=6 7=10
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      517.577µs
├─ Worst:     2.591526ms
├─ Completed: 12.770764ms
├─ Workers:   0=19 1=3 2=7 3=17 4=16 5=17 6=5 7=16
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      6.276022ms
├─ Worst:     39.624709ms
├─ Completed: 194.898556ms
├─ Workers:   0=22 1=2 2=21 3=8 4=16 5=14 6=6 7=11
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.214702ms
├─ Worst:     4.677255ms
├─ Completed: 25.497451ms
├─ Workers:   0=9 1=9 2=16 3=16 4=13 5=19 6=6 7=12
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      4.667ms
├─ Worst:     46.507781ms
├─ Completed: 174.607214ms
├─ Workers:   0=3 1=11 2=4 3=11 4=9 5=7 6=35 7=20
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.116245ms
├─ Worst:     8.163473ms
├─ Completed: 37.759662ms
├─ Workers:   1=14 2=3 3=5 4=14 5=9 6=48 7=7
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      6.185327ms
├─ Worst:     82.595005ms
├─ Completed: 407.702007ms
├─ Workers:   0=3 1=52 2=6 3=3 4=5 5=4 6=18 7=9
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      965.939µs
├─ Worst:     5.504987ms
├─ Completed: 20.765704ms
├─ Workers:   0=15 1=4 2=18 3=15 4=11 5=18 6=7 7=12
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      472.528µs
├─ Worst:     4.142462ms
├─ Completed: 707.549395ms
├─ Workers:   0=132 1=86 2=123 3=134 4=158 5=131 6=111 7=125
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      35.988494ms
├─ Worst:     260.028718ms
├─ Completed: 260.861656ms
├─ Workers:   0=141 1=117 2=129 3=122 4=146 5=130 6=101 7=114
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      32.860164ms
├─ Worst:     90.291688ms
├─ Completed: 91.560992ms
├─ Workers:   0=100 1=137 2=97 3=142 4=130 5=127 6=138 7=129
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      39.742164ms
├─ Worst:     267.614695ms
├─ Completed: 269.388366ms
├─ Workers:   0=108 1=135 2=92 3=136 4=134 5=126 6=135 7=134
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      823.405µs
├─ Worst:     7.402311ms
├─ Completed: 20.848488ms
├─ Workers:   0=19 1=9 2=12 3=14 4=8 5=17 6=8 7=13
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      697.867µs
├─ Worst:     5.131556ms
├─ Completed: 20.707968ms
├─ Workers:   0=22 1=1 2=15 3=2 4=23 5=15 6=20 7=2
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.040621ms
├─ Worst:     8.14739ms
├─ Completed: 34.842846ms
├─ Workers:   0=3 1=13 2=36 3=7 4=19 5=10 6=3 7=9
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.109704ms
├─ Worst:     6.143434ms
├─ Completed: 25.817451ms
├─ Workers:   0=13 1=15 2=11 3=10 4=10 5=16 6=9 7=16
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      610.235µs
├─ Worst:     4.53438ms
├─ Completed: 18.740887ms
├─ Workers:   0=17 1=15 2=8 3=15 4=14 5=10 6=8 7=13
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.4475ms
├─ Worst:     27.046995ms
├─ Completed: 112.226035ms
├─ Workers:   0=9 1=8 2=15 3=12 4=13 5=7 6=15 7=21
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      868.242µs
├─ Worst:     4.770695ms
├─ Completed: 16.442019ms
├─ Workers:   0=10 1=7 2=6 3=29 4=13 5=10 6=16 7=9
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      696.415µs
├─ Worst:     3.302954ms
├─ Completed: 17.106166ms
├─ Workers:   0=11 1=21 2=3 3=8 4=15 5=13 6=15 7=14
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.577816ms
├─ Worst:     36.77173ms
├─ Completed: 144.396595ms
├─ Workers:   0=7 1=6 2=3 3=13 4=11 5=11 6=42 7=7
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      691.658µs
├─ Worst:     3.908291ms
├─ Completed: 17.920887ms
├─ Workers:   0=13 1=7 2=13 3=13 4=24 5=20 7=10
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      985.208µs
├─ Worst:     3.057075ms
├─ Completed: 19.457662ms
├─ Workers:   0=10 1=20 2=12 3=11 4=10 5=11 6=13 7=13
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      4.022001ms
├─ Worst:     33.532342ms
├─ Completed: 160.305334ms
├─ Workers:   0=13 1=18 2=11 3=10 4=12 5=15 6=8 7=13
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      3.135973ms
├─ Worst:     28.602036ms
├─ Completed: 126.677479ms
├─ Workers:   0=12 1=11 2=13 3=16 4=11 5=11 6=9 7=17
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      685.118µs
├─ Worst:     3.672178ms
├─ Completed: 17.272295ms
├─ Workers:   0=22 1=5 2=10 3=8 4=15 5=20 6=14 7=6
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      32.09196ms
├─ Worst:     303.16891ms
├─ Completed: 1.344160437s
├─ Workers:   0=11 1=5 2=39 4=24 5=7 6=11 7=3
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      616.294µs
├─ Worst:     4.095112ms
├─ Completed: 20.543871ms
├─ Workers:   0=6 1=17 2=11 3=13 4=13 5=16 6=7 7=17
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      8.909643ms
├─ Worst:     79.36501ms
├─ Completed: 324.176867ms
├─ Workers:   0=23 1=13 2=7 3=15 4=10 5=13 6=8 7=11
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      678.086µs
├─ Worst:     4.302483ms
├─ Completed: 15.285364ms
├─ Workers:   0=7 1=14 2=17 3=8 4=17 5=8 6=11 7=18
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      14.61564ms
├─ Worst:     157.26165ms
├─ Completed: 573.363676ms
├─ Workers:   0=9 1=5 2=7 3=26 4=16 5=6 6=19 7=12
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      860.862µs
├─ Worst:     3.805437ms
├─ Completed: 17.570232ms
├─ Workers:   0=9 1=14 2=5 3=18 4=9 5=18 6=15 7=12
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      8.864154ms
├─ Worst:     115.622259ms
├─ Completed: 408.071782ms
├─ Workers:   0=12 1=17 2=2 3=12 4=12 5=11 6=24 7=10
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.076015ms
├─ Worst:     7.778235ms
├─ Completed: 33.095647ms
├─ Workers:   0=10 1=5 2=11 3=4 4=17 5=15 6=24 7=14
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      17.232866ms
├─ Worst:     93.39989ms
├─ Completed: 427.282032ms
├─ Workers:   0=12 1=13 2=12 3=19 4=15 5=12 6=6 7=11
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      792.879µs
├─ Worst:     4.454852ms
├─ Completed: 19.41631ms
├─ Workers:   0=10 1=19 2=8 3=9 4=14 5=13 6=15 7=12
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      468.863µs
├─ Worst:     2.897065ms
├─ Completed: 690.280555ms
├─ Workers:   0=121 1=110 2=122 3=124 4=139 5=124 6=140 7=120
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      36.157749ms
├─ Worst:     268.534986ms
├─ Completed: 270.139232ms
├─ Workers:   0=126 1=116 2=139 3=122 4=150 5=124 6=103 7=120
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      35.780142ms
├─ Worst:     272.034284ms
├─ Completed: 272.857279ms
├─ Workers:   0=138 1=119 2=110 3=123 4=151 5=115 6=126 7=118
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      34.894544ms
├─ Worst:     263.957712ms
├─ Completed: 266.147265ms
├─ Workers:   0=143 1=122 2=111 3=116 4=154 5=110 6=122 7=122
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.144287ms
├─ Worst:     5.305897ms
├─ Completed: 20.956541ms
├─ Workers:   0=4 1=17 2=10 3=7 4=18 5=19 6=13 7=12
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      797.967µs
├─ Worst:     6.720148ms
├─ Completed: 22.901217ms
├─ Workers:   0=3 1=6 2=20 3=14 4=6 5=27 6=11 7=13
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      911.247µs
├─ Worst:     7.412457ms
├─ Completed: 28.99713ms
├─ Workers:   0=8 1=12 2=11 3=18 4=6 5=11 6=24 7=10
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.191678ms
├─ Worst:     5.885607ms
├─ Completed: 24.465705ms
├─ Workers:   0=13 1=15 2=15 3=8 4=10 5=14 6=14 7=11
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      899.62µs
├─ Worst:     5.002272ms
├─ Completed: 20.392895ms
├─ Workers:   0=14 1=15 2=11 3=9 4=15 5=14 6=12 7=10
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      14.386527ms
├─ Worst:     84.348956ms
├─ Completed: 412.268335ms
├─ Workers:   0=12 1=15 2=8 3=14 4=20 5=4 6=11 7=16
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      736.105µs
├─ Worst:     3.7467ms
├─ Completed: 19.026215ms
├─ Workers:   0=8 1=8 2=8 3=15 4=28 5=9 6=13 7=11
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      884.376µs
├─ Worst:     3.48028ms
├─ Completed: 16.966316ms
├─ Workers:   0=19 1=4 2=9 3=19 4=18 5=11 6=7 7=13
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      14.109131ms
├─ Worst:     106.660948ms
├─ Completed: 418.746342ms
├─ Workers:   0=11 1=6 2=13 3=19 4=19 5=9 6=6 7=17
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.205819ms
├─ Worst:     4.658627ms
├─ Completed: 27.360685ms
├─ Workers:   0=14 1=12 2=15 3=17 4=13 5=7 6=12 7=10
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.371046ms
├─ Worst:     5.659908ms
├─ Completed: 30.029108ms
├─ Workers:   0=20 1=9 2=9 3=6 4=15 5=12 6=17 7=12
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      14.289641ms
├─ Worst:     90.551318ms
├─ Completed: 403.912914ms
├─ Workers:   0=16 1=21 2=12 3=2 4=8 5=14 6=16 7=11
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      10.616883ms
├─ Worst:     53.307ms
├─ Completed: 263.929119ms
├─ Workers:   0=12 1=13 2=13 3=6 4=13 5=16 6=16 7=11
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.140349ms
├─ Worst:     4.811887ms
├─ Completed: 28.722147ms
├─ Workers:   0=2 1=16 2=13 3=11 4=13 5=24 6=9 7=12
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      66.125965ms
├─ Worst:     513.167743ms
├─ Completed: 1.975066724s
├─ Workers:   0=2 1=4 2=20 3=23 4=1 5=18 6=23 7=9
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      881.953µs
├─ Worst:     6.030084ms
├─ Completed: 26.611041ms
├─ Workers:   0=15 1=17 2=10 3=6 4=11 5=14 6=15 7=12
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      26.157581ms
├─ Worst:     122.466033ms
├─ Completed: 627.850965ms
├─ Workers:   0=13 1=16 2=14 3=9 4=12 5=13 6=12 7=11
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      942.864µs
├─ Worst:     4.858897ms
├─ Completed: 26.981516ms
├─ Workers:   0=14 1=11 2=7 3=11 4=17 5=10 6=16 7=14
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      40.975304ms
├─ Worst:     305.854707ms
├─ Completed: 1.230368862s
├─ Workers:   0=8 1=15 2=9 3=18 4=26 5=7 6=8 7=9
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      869.544µs
├─ Worst:     3.865528ms
├─ Completed: 16.331153ms
├─ Workers:   0=10 1=5 2=11 3=12 4=28 5=12 6=9 7=13
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      33.785341ms
├─ Worst:     212.040236ms
├─ Completed: 1.008058564s
├─ Workers:   0=20 1=5 2=10 3=26 4=9 5=5 6=9 7=16
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.114352ms
├─ Worst:     6.090866ms
├─ Completed: 29.042367ms
├─ Workers:   0=10 1=8 2=9 3=22 4=21 5=9 6=8 7=13
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      41.053171ms
├─ Worst:     299.692576ms
├─ Completed: 1.253566676s
├─ Workers:   0=18 1=9 2=18 3=2 4=15 5=10 6=18 7=10
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      722.944µs
├─ Worst:     4.143555ms
├─ Completed: 19.139725ms
├─ Workers:   0=20 1=15 2=10 3=5 4=8 5=13 6=14 7=15
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      386.519µs
├─ Worst:     4.502513ms
├─ Completed: 685.824132ms
├─ Workers:   0=109 1=118 2=118 3=129 4=147 5=132 6=126 7=121
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      35.072882ms
├─ Worst:     263.581216ms
├─ Completed: 264.334756ms
├─ Workers:   0=114 1=132 2=122 3=111 4=130 5=135 6=144 7=112
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      39.410807ms
├─ Worst:     270.94469ms
├─ Completed: 273.450497ms
├─ Workers:   0=122 1=106 2=137 3=129 4=145 5=110 6=124 7=127
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      21.602178ms
├─ Worst:     74.207796ms
├─ Completed: 75.197ms
├─ Workers:   0=125 1=107 2=133 3=131 4=149 5=103 6=129 7=123
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      938.728µs
├─ Worst:     6.946388ms
├─ Completed: 22.804622ms
├─ Workers:   0=13 1=11 2=12 3=16 4=11 5=7 6=10 7=20
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      768.193µs
├─ Worst:     6.675202ms
├─ Completed: 26.038944ms
├─ Workers:   0=11 1=23 2=4 3=4 4=18 5=12 6=22 7=6
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      943.355µs
├─ Worst:     7.644814ms
├─ Completed: 32.157038ms
├─ Workers:   0=10 1=11 2=9 3=9 4=5 5=36 6=9 7=11
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.14657ms
├─ Worst:     7.73422ms
├─ Completed: 26.441356ms
├─ Workers:   0=12 1=14 2=16 3=14 4=17 6=16 7=11
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.220049ms
├─ Worst:     8.477194ms
├─ Completed: 28.840555ms
├─ Workers:   0=13 1=12 2=16 3=14 4=13 5=5 6=15 7=12
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      26.779634ms
├─ Worst:     121.467676ms
├─ Completed: 587.58311ms
├─ Workers:   0=13 1=14 2=12 3=13 4=13 5=5 6=15 7=15
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      615.303µs
├─ Worst:     2.889844ms
├─ Completed: 11.68193ms
├─ Workers:   0=10 1=11 2=17 3=11 4=20 5=7 6=14 7=10
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      868.673µs
├─ Worst:     2.979587ms
├─ Completed: 13.923802ms
├─ Workers:   0=12 1=13 2=9 3=11 4=17 5=9 6=11 7=18
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      26.543459ms
├─ Worst:     127.080583ms
├─ Completed: 668.74112ms
├─ Workers:   0=15 1=11 2=17 3=12 4=12 5=4 6=19 7=10
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.013ms
├─ Worst:     3.352278ms
├─ Completed: 18.033956ms
├─ Workers:   0=13 1=12 2=14 3=15 4=14 5=3 6=14 7=15
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      976.315µs
├─ Worst:     3.729192ms
├─ Completed: 17.944302ms
├─ Workers:   0=11 1=4 2=14 3=17 4=29 5=7 6=9 7=9
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      26.631683ms
├─ Worst:     278.238178ms
├─ Completed: 1.022179984s
├─ Workers:   0=15 1=10 2=9 3=16 4=9 5=23 6=9 7=9
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      21.140205ms
├─ Worst:     250.086587ms
├─ Completed: 1.06827673s
├─ Workers:   0=7 1=9 2=6 3=8 4=7 5=44 6=6 7=13
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      716.926µs
├─ Worst:     3.590915ms
├─ Completed: 17.251714ms
├─ Workers:   0=18 1=6 2=8 3=10 4=16 5=6 6=20 7=16
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      133.95667ms
├─ Worst:     1.660390566s
├─ Completed: 6.550162711s
├─ Workers:   0=3 1=25 2=6 3=5 4=7 5=41 6=10 7=3
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      681.397µs
├─ Worst:     4.369646ms
├─ Completed: 15.05141ms
├─ Workers:   0=14 1=12 2=14 3=15 4=14 5=4 6=14 7=13
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      52.810282ms
├─ Worst:     267.936447ms
├─ Completed: 1.262892181s
├─ Workers:   0=12 1=13 2=16 3=12 4=14 5=3 6=16 7=14
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.212648ms
├─ Worst:     3.479786ms
├─ Completed: 18.098053ms
├─ Workers:   0=15 1=12 2=13 3=15 4=14 5=5 6=14 7=12
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      78.428621ms
├─ Worst:     331.229381ms
├─ Completed: 1.685637604s
├─ Workers:   0=11 1=14 2=14 3=11 4=15 5=7 6=15 7=13
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.244764ms
├─ Worst:     6.340118ms
├─ Completed: 36.514816ms
├─ Workers:   0=12 1=10 2=15 3=9 4=20 5=8 6=13 7=13
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      67.464594ms
├─ Worst:     332.678776ms
├─ Completed: 1.563894426s
├─ Workers:   0=10 1=15 2=14 3=11 4=15 5=5 6=15 7=15
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.201742ms
├─ Worst:     5.95717ms
├─ Completed: 27.996225ms
├─ Workers:   0=15 1=12 2=14 3=17 4=11 5=3 6=17 7=11
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      83.590544ms
├─ Worst:     803.632415ms
├─ Completed: 2.866805267s
├─ Workers:   0=16 1=4 2=11 3=10 4=32 5=7 6=7 7=13
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      772.835µs
├─ Worst:     6.499308ms
├─ Completed: 20.966497ms
├─ Workers:   0=14 1=11 2=15 3=23 4=13 5=2 6=14 7=8
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      21.59893ms
├─ Worst:     335.140076ms
├─ Completed: 336.171121ms
├─ Workers:   0=53 1=64 2=45 3=50 4=53 5=118 6=60 7=57
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      16.120822ms
├─ Worst:     216.620397ms
├─ Completed: 217.70376ms
├─ Workers:   0=61 1=61 2=70 3=63 4=73 5=30 6=75 7=67
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.15587ms
├─ Worst:     58.353388ms
├─ Completed: 219.736966ms
├─ Workers:   0=71 1=55 2=68 3=66 4=87 5=37 6=62 7=54
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.140447ms
├─ Worst:     123.411434ms
├─ Completed: 282.30038ms
├─ Workers:   0=50 1=60 2=47 3=55 4=50 5=121 6=57 7=60
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.139396ms
├─ Worst:     8.484991ms
├─ Completed: 1.882496933s
├─ Workers:   0=67 1=58 2=67 3=66 4=84 5=15 6=78 7=65
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.044281ms
├─ Worst:     7.72107ms
├─ Completed: 1.787689778s
├─ Workers:   0=58 1=64 2=53 3=60 4=69 5=78 6=60 7=58
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      604.361µs
├─ Worst:     6.738017ms
├─ Completed: 13.645881ms
├─ Workers:   0=12 1=13 2=11 3=10 4=13 5=16 6=13 7=12
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      535.557µs
├─ Worst:     8.267363ms
├─ Completed: 14.169561ms
├─ Workers:   0=12 1=11 2=10 3=12 4=12 5=17 6=12 7=14
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      401.705µs
├─ Worst:     10.393238ms
├─ Completed: 20.195295ms
├─ Workers:   0=8 1=7 2=16 3=15 4=8 5=32 6=7 7=7
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      408.076µs
├─ Worst:     8.750061ms
├─ Completed: 17.196885ms
├─ Workers:   0=14 1=13 2=13 3=20 4=13 6=14 7=13
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      439.291µs
├─ Worst:     20.023986ms
├─ Completed: 29.090895ms
├─ Workers:   0=10 1=12 2=14 3=1 4=21 5=2 6=24 7=16
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      537.52µs
├─ Worst:     35.034185ms
├─ Completed: 41.629166ms
├─ Workers:   0=13 1=9 2=12 3=13 4=17 5=6 6=13 7=17
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      611.502µs
├─ Worst:     5.327352ms
├─ Completed: 18.514431ms
├─ Workers:   0=16 1=11 2=15 3=15 4=18 5=3 6=15 7=7
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      532.312µs
├─ Worst:     35.264261ms
├─ Completed: 44.927778ms
├─ Workers:   0=15 1=13 2=11 3=13 4=14 5=10 6=12 7=12
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      455.036µs
├─ Worst:     8.75663ms
├─ Completed: 18.181489ms
├─ Workers:   0=12 1=13 2=13 3=13 4=13 5=11 6=13 7=12
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      493.544µs
├─ Worst:     4.754848ms
├─ Completed: 13.850238ms
├─ Workers:   0=14 1=10 2=17 3=12 4=26 5=6 6=9 7=6
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      50.861092ms
├─ Worst:     3.70694227s
├─ Completed: 6.480810325s
├─ Workers:   0=13 1=13 2=10 3=12 4=13 5=14 6=13 7=12
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      34.771928ms
├─ Worst:     8.373001332s
├─ Completed: 14.75600417s
├─ Workers:   0=5 1=16 2=2 3=11 4=4 5=33 6=13 7=16
└─ Errors:    0
```

---------------------------------------------------
Completed!
