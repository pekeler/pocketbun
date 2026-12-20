# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-8vcpu-pocketbun-jit-8
- timestamp: 2026-12-20T18:00:13.571Z
- tests: create,auth,search,custom,delete
- benchmark source: 76f31672094d015f272fbbcf6b5fe3551299f92b
- server mode: jit
- server workers: 8
- load generator: http://load-generator:19100
- benchmark target host: application-host
- warmup request target/cap: 1000
## Creating organizations (100)
#### Creating 50 organizations [reqs:50, conc:10, rule:`""`]
```
┌─ Best:      561.616µs
├─ Worst:     4.406536ms
├─ Completed: 8.588994ms
├─ Workers:   2=13 3=11 4=11 6=15
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      566.994µs
├─ Worst:     6.243001ms
├─ Completed: 11.544587ms
├─ Workers:   1=7 2=7 3=7 4=4 5=6 6=18 7=1
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      463.728µs
├─ Worst:     3.332379ms
├─ Completed: 7.309308ms
├─ Workers:   0=2 1=1 2=4 3=1 4=5 5=3 6=5 7=4
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      658.842µs
├─ Worst:     3.34018ms
├─ Completed: 8.239869ms
├─ Workers:   0=3 1=3 2=5 3=1 4=3 5=3 6=3 7=4
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      73.162791ms
├─ Worst:     846.696729ms
├─ Completed: 2.090471358s
├─ Workers:   0=24 1=30 2=36 3=14 4=30 5=31 6=44 7=41
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      127.398289ms
├─ Worst:     1.040281383s
├─ Completed: 2.072917144s
├─ Workers:   0=67 1=7 2=39 3=8 4=38 5=54 6=1 7=36
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      423.398µs
├─ Worst:     312.663516ms
├─ Completed: 375.452214ms
├─ Workers:   0=694 1=669 2=647 3=529 4=546 5=591 6=698 7=626
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      576.378µs
├─ Worst:     339.587752ms
├─ Completed: 389.560531ms
├─ Workers:   0=470 1=581 2=716 3=508 4=616 5=713 6=660 7=736
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      1.051183ms
├─ Worst:     334.922416ms
├─ Completed: 972.643573ms
├─ Workers:   0=1583 1=1706 2=1616 3=1444 4=1406 5=1520 6=1681 7=1544
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      8.565981ms
├─ Worst:     286.272912ms
├─ Completed: 957.026172ms
├─ Workers:   0=1635 1=1614 2=1750 3=1429 4=1374 5=1509 6=1660 7=1529
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      1.292015ms
├─ Worst:     494.266755ms
├─ Completed: 1.87100782s
├─ Workers:   0=3373 1=3291 2=3478 3=2834 4=2727 5=2962 6=3263 7=3072
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      5.51133ms
├─ Worst:     480.899455ms
├─ Completed: 1.920783913s
├─ Workers:   0=3285 1=3322 2=3463 3=2853 4=2752 5=2943 6=3279 7=3103
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      287.323µs
├─ Worst:     1.072831624s
├─ Completed: 2.570798222s
├─ Workers:   0=6608 1=6608 2=6984 3=5760 4=5422 5=6017 6=6327 7=6274
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      426.152µs
├─ Worst:     1.069608759s
├─ Completed: 2.98765456s
├─ Workers:   0=6383 1=6714 2=6833 3=5434 4=5421 5=6233 6=6677 7=6305
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      373.295785ms
├─ Worst:     2.036518126s
├─ Completed: 2.036608491s
├─ Workers:   0=41 1=36 2=40 3=17 4=33 5=23 6=44 7=16
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      63.618849ms
├─ Worst:     148.099514ms
├─ Completed: 2.107407022s
├─ Workers:   0=39 1=23 2=24 3=31 4=39 5=37 6=36 7=21
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      34.445654ms
├─ Worst:     64.880137ms
├─ Completed: 66.908442ms
├─ Workers:   0=128 1=142 2=148 3=112 4=99 5=113 6=123 7=135
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.054548ms
├─ Worst:     14.830403ms
├─ Completed: 67.405912ms
├─ Workers:   0=136 1=86 2=143 3=130 4=109 5=128 6=129 7=139
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/ca1kowj83h8wwyc`]
```
┌─ Best:      1.26129ms
├─ Worst:     14.811004ms
├─ Completed: 65.631449ms
├─ Workers:   0=155 1=141 2=116 3=127 4=102 5=132 6=152 7=75
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/ca1kowj83h8wwyc`]
```
┌─ Best:      33.957649ms
├─ Worst:     58.408732ms
├─ Completed: 60.451518ms
├─ Workers:   0=114 1=154 2=145 3=100 4=124 5=112 6=121 7=130
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      462.026µs
├─ Worst:     2.800207ms
├─ Completed: 670.433909ms
├─ Workers:   0=144 1=143 2=150 3=97 4=107 5=95 6=123 7=141
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      31.603424ms
├─ Worst:     82.848688ms
├─ Completed: 83.950378ms
├─ Workers:   0=133 1=101 2=148 3=119 4=112 5=135 6=128 7=124
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      32.820667ms
├─ Worst:     90.077215ms
├─ Completed: 91.143781ms
├─ Workers:   0=97 1=143 2=153 3=115 4=123 5=117 6=115 7=137
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      40.863109ms
├─ Worst:     264.912814ms
├─ Completed: 266.943992ms
├─ Workers:   0=101 1=140 2=154 3=118 4=124 5=121 6=108 7=134
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.11492ms
├─ Worst:     8.639021ms
├─ Completed: 32.312571ms
├─ Workers:   0=22 1=13 2=11 3=17 4=6 5=17 6=5 7=9
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.085304ms
├─ Worst:     6.499749ms
├─ Completed: 28.488573ms
├─ Workers:   0=22 1=14 2=10 3=8 4=8 5=12 6=13 7=13
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.403243ms
├─ Worst:     8.582654ms
├─ Completed: 46.910516ms
├─ Workers:   0=26 1=6 2=1 3=4 4=3 5=6 6=49 7=5
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.38053ms
├─ Worst:     5.961679ms
├─ Completed: 34.105362ms
├─ Workers:   0=2 1=19 2=19 3=10 4=16 5=5 6=12 7=17
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      774.977µs
├─ Worst:     4.312375ms
├─ Completed: 17.737412ms
├─ Workers:   0=6 1=25 2=17 3=11 4=15 5=6 6=1 7=19
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.696555ms
├─ Worst:     15.544841ms
├─ Completed: 51.566108ms
├─ Workers:   0=6 1=16 2=15 3=7 4=9 5=16 6=17 7=14
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      732.292µs
├─ Worst:     3.623035ms
├─ Completed: 16.873741ms
├─ Workers:   0=18 1=16 2=11 3=8 4=4 5=17 6=15 7=11
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      753.845µs
├─ Worst:     3.387932ms
├─ Completed: 15.339942ms
├─ Workers:   0=16 1=13 2=13 3=8 4=11 5=17 6=12 7=10
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.761623ms
├─ Worst:     15.246801ms
├─ Completed: 56.294208ms
├─ Workers:   0=14 1=14 2=11 3=9 4=13 5=17 6=19 7=3
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      806.905µs
├─ Worst:     3.874355ms
├─ Completed: 16.561101ms
├─ Workers:   0=18 1=9 2=15 3=11 4=15 5=10 6=4 7=18
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.073497ms
├─ Worst:     4.583973ms
├─ Completed: 25.669087ms
├─ Workers:   0=3 1=6 2=28 3=24 4=17 5=9 6=1 7=12
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.740971ms
├─ Worst:     19.600717ms
├─ Completed: 82.638842ms
├─ Workers:   0=8 1=7 2=19 3=20 4=12 5=9 6=8 7=17
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.490785ms
├─ Worst:     13.099638ms
├─ Completed: 51.539096ms
├─ Workers:   0=19 1=10 2=8 3=13 4=13 5=16 6=12 7=9
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      566.914µs
├─ Worst:     4.383121ms
├─ Completed: 17.016796ms
├─ Workers:   0=18 1=16 2=18 3=15 4=3 5=13 6=6 7=11
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      10.696148ms
├─ Worst:     102.824592ms
├─ Completed: 461.777909ms
├─ Workers:   0=37 1=10 2=1 3=3 4=7 5=9 6=23 7=10
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      957.692µs
├─ Worst:     3.706271ms
├─ Completed: 19.398724ms
├─ Workers:   0=6 1=14 2=7 3=8 4=5 5=7 6=41 7=12
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      3.73879ms
├─ Worst:     31.963006ms
├─ Completed: 116.937877ms
├─ Workers:   0=4 1=21 2=20 3=9 4=18 5=6 6=7 7=15
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      856.81µs
├─ Worst:     3.943489ms
├─ Completed: 17.360625ms
├─ Workers:   0=4 1=22 2=15 3=10 4=11 5=9 6=8 7=21
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      6.49416ms
├─ Worst:     40.904431ms
├─ Completed: 166.596241ms
├─ Workers:   0=11 1=14 2=13 3=9 4=11 5=16 6=14 7=12
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      822.858µs
├─ Worst:     3.579982ms
├─ Completed: 18.336315ms
├─ Workers:   0=19 1=14 2=12 3=6 4=5 5=18 6=17 7=9
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      4.960821ms
├─ Worst:     33.389094ms
├─ Completed: 151.190079ms
├─ Workers:   0=15 1=21 2=14 3=7 4=12 5=16 6=8 7=7
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.109561ms
├─ Worst:     5.481644ms
├─ Completed: 26.856405ms
├─ Workers:   0=16 1=6 2=13 3=13 4=9 5=17 6=17 7=9
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      6.116071ms
├─ Worst:     33.322853ms
├─ Completed: 172.211888ms
├─ Workers:   0=11 1=6 2=18 3=11 4=20 5=11 6=4 7=19
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      911.493µs
├─ Worst:     4.363952ms
├─ Completed: 20.573173ms
├─ Workers:   0=4 1=10 2=23 3=32 4=12 5=3 6=6 7=10
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      465.31µs
├─ Worst:     4.537904ms
├─ Completed: 687.194371ms
├─ Workers:   0=144 1=148 2=123 3=92 4=104 5=125 6=146 7=118
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.707503ms
├─ Worst:     274.876329ms
├─ Completed: 276.918004ms
├─ Workers:   0=128 1=125 2=146 3=121 4=112 5=105 6=128 7=135
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      39.148477ms
├─ Worst:     272.426128ms
├─ Completed: 274.729548ms
├─ Workers:   0=133 1=147 2=147 3=101 4=98 5=120 6=137 7=117
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      26.17526ms
├─ Worst:     266.893657ms
├─ Completed: 269.037576ms
├─ Workers:   0=138 1=149 2=146 3=103 4=96 5=115 6=136 7=117
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.854011ms
├─ Worst:     6.904217ms
├─ Completed: 36.90666ms
├─ Workers:   0=10 1=10 2=14 3=7 4=20 5=14 6=12 7=13
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      906.296µs
├─ Worst:     5.515996ms
├─ Completed: 23.91825ms
├─ Workers:   0=18 1=4 2=10 3=13 4=10 5=16 6=7 7=22
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.158806ms
├─ Worst:     7.061785ms
├─ Completed: 32.988499ms
├─ Workers:   0=13 1=8 2=9 3=24 4=15 5=6 6=15 7=10
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.240528ms
├─ Worst:     8.435593ms
├─ Completed: 37.739985ms
├─ Workers:   0=17 1=10 2=17 3=9 4=8 5=8 6=10 7=21
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      767.716µs
├─ Worst:     5.275115ms
├─ Completed: 17.428295ms
├─ Workers:   0=26 1=9 2=19 3=9 4=7 5=5 6=13 7=12
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.690472ms
├─ Worst:     36.007116ms
├─ Completed: 144.502347ms
├─ Workers:   0=26 1=6 2=17 3=11 4=3 5=7 6=12 7=18
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.127729ms
├─ Worst:     5.013009ms
├─ Completed: 27.972335ms
├─ Workers:   0=15 1=18 2=16 3=15 4=3 5=5 6=15 7=13
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.241821ms
├─ Worst:     5.526443ms
├─ Completed: 35.720985ms
├─ Workers:   0=11 1=14 2=20 3=14 4=5 5=4 6=14 7=18
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.662379ms
├─ Worst:     28.388733ms
├─ Completed: 103.382262ms
├─ Workers:   0=11 1=16 2=24 3=14 4=4 5=7 6=15 7=9
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      604.901µs
├─ Worst:     3.739442ms
├─ Completed: 17.691453ms
├─ Workers:   0=6 1=20 2=18 3=18 4=8 5=3 6=20 7=7
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      573.173µs
├─ Worst:     4.299526ms
├─ Completed: 18.486901ms
├─ Workers:   1=32 4=30 5=14 6=24
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      7.04452ms
├─ Worst:     80.694714ms
├─ Completed: 262.926432ms
├─ Workers:   0=15 1=13 2=3 3=5 4=22 5=28 6=6 7=8
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      3.683417ms
├─ Worst:     73.010842ms
├─ Completed: 274.865922ms
├─ Workers:   0=11 1=10 2=13 3=6 4=8 5=35 6=10 7=7
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.04928ms
├─ Worst:     6.987793ms
├─ Completed: 27.449988ms
├─ Workers:   0=6 1=8 2=18 3=7 4=17 5=21 6=5 7=18
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      31.629655ms
├─ Worst:     161.462509ms
├─ Completed: 875.186705ms
├─ Workers:   0=17 1=6 2=6 3=16 4=17 5=9 6=12 7=17
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.247019ms
├─ Worst:     5.70389ms
├─ Completed: 33.786101ms
├─ Workers:   0=14 1=10 2=11 3=23 4=10 5=5 6=14 7=13
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      8.778491ms
├─ Worst:     69.495097ms
├─ Completed: 326.317987ms
├─ Workers:   0=22 1=6 2=18 3=8 4=6 5=10 6=9 7=21
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      721.096µs
├─ Worst:     3.468803ms
├─ Completed: 15.727505ms
├─ Workers:   0=24 1=10 2=20 3=6 4=7 5=3 6=17 7=13
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      16.02953ms
├─ Worst:     151.346315ms
├─ Completed: 522.636921ms
├─ Workers:   0=25 1=11 2=14 3=17 4=2 5=7 6=7 7=17
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.278746ms
├─ Worst:     4.884546ms
├─ Completed: 25.86359ms
├─ Workers:   0=11 1=17 2=17 3=13 4=5 5=4 6=18 7=15
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      14.716514ms
├─ Worst:     58.749895ms
├─ Completed: 318.695058ms
├─ Workers:   0=11 1=15 2=21 3=16 4=3 5=6 6=13 7=15
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.177374ms
├─ Worst:     14.988852ms
├─ Completed: 38.972041ms
├─ Workers:   0=10 1=17 2=28 3=10 4=7 5=5 6=17 7=6
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      13.487151ms
├─ Worst:     115.618258ms
├─ Completed: 582.742778ms
├─ Workers:   0=5 1=24 2=7 3=16 4=12 5=7 6=23 7=6
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.110823ms
├─ Worst:     6.330554ms
├─ Completed: 27.501566ms
├─ Workers:   0=6 1=29 2=1 3=1 4=30 5=14 6=16 7=3
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      484.76µs
├─ Worst:     4.279765ms
├─ Completed: 783.061154ms
├─ Workers:   0=155 1=102 2=146 3=121 4=92 5=126 6=116 7=142
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      31.085153ms
├─ Worst:     259.136854ms
├─ Completed: 259.552741ms
├─ Workers:   0=134 1=124 2=127 3=104 4=126 5=137 6=128 7=120
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      32.647747ms
├─ Worst:     269.091807ms
├─ Completed: 270.316481ms
├─ Workers:   0=114 1=137 2=135 3=116 4=107 5=124 6=149 7=118
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      54.136949ms
├─ Worst:     266.289727ms
├─ Completed: 271.86978ms
├─ Workers:   0=120 1=135 2=132 3=113 4=110 5=122 6=151 7=117
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      912.165µs
├─ Worst:     7.188556ms
├─ Completed: 45.779122ms
├─ Workers:   0=23 1=6 2=12 3=11 4=11 5=8 6=13 7=16
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      915.259µs
├─ Worst:     5.636769ms
├─ Completed: 25.129265ms
├─ Workers:   0=24 1=13 2=20 3=2 4=15 5=14 7=12
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.670235ms
├─ Worst:     10.77684ms
├─ Completed: 53.984339ms
├─ Workers:   0=10 1=15 2=17 3=23 4=2 5=7 6=9 7=17
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.263513ms
├─ Worst:     7.326894ms
├─ Completed: 35.570859ms
├─ Workers:   0=13 1=11 2=15 3=13 4=7 5=13 6=11 7=17
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.037723ms
├─ Worst:     5.791261ms
├─ Completed: 21.363033ms
├─ Workers:   0=16 1=11 2=19 3=14 4=4 5=6 6=17 7=13
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      15.30526ms
├─ Worst:     78.642184ms
├─ Completed: 357.179695ms
├─ Workers:   0=13 1=15 2=13 3=17 4=7 5=6 6=15 7=14
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      587.404µs
├─ Worst:     2.820408ms
├─ Completed: 11.788043ms
├─ Workers:   0=14 1=13 2=14 3=10 4=5 5=7 6=21 7=16
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      659.884µs
├─ Worst:     3.583147ms
├─ Completed: 16.711126ms
├─ Workers:   0=7 1=21 2=6 3=3 4=22 5=16 6=23 7=2
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      14.96753ms
├─ Worst:     167.175093ms
├─ Completed: 714.256795ms
├─ Workers:   0=2 1=11 2=8 3=4 4=45 5=26 6=2 7=2
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.391105ms
├─ Worst:     7.089007ms
├─ Completed: 41.001307ms
├─ Workers:   0=13 1=12 2=18 3=14 5=24 6=12 7=7
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      912.715µs
├─ Worst:     9.81423ms
├─ Completed: 43.97811ms
├─ Workers:   0=17 1=12 2=11 3=7 4=6 5=13 6=17 7=17
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      14.543872ms
├─ Worst:     88.593179ms
├─ Completed: 390.897905ms
├─ Workers:   0=12 1=16 2=13 3=11 4=12 5=8 6=14 7=14
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      12.408757ms
├─ Worst:     67.28543ms
├─ Completed: 330.474398ms
├─ Workers:   0=15 1=11 2=15 3=17 4=5 5=3 6=19 7=15
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      760.576µs
├─ Worst:     3.949517ms
├─ Completed: 15.421834ms
├─ Workers:   0=25 1=11 2=13 3=10 4=12 5=8 6=6 7=15
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      67.863091ms
├─ Worst:     441.258937ms
├─ Completed: 2.158386036s
├─ Workers:   0=17 1=15 2=24 4=13 5=17 7=14
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      706.774µs
├─ Worst:     4.12394ms
├─ Completed: 19.108016ms
├─ Workers:   0=12 1=10 2=12 3=27 4=3 5=8 6=11 7=17
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      27.431039ms
├─ Worst:     136.673277ms
├─ Completed: 689.313502ms
├─ Workers:   0=14 1=13 2=17 3=14 4=4 5=11 6=15 7=12
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      694.196µs
├─ Worst:     3.666651ms
├─ Completed: 20.410188ms
├─ Workers:   0=15 1=10 2=17 3=14 4=5 5=6 6=17 7=16
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      42.666945ms
├─ Worst:     167.629116ms
├─ Completed: 988.163734ms
├─ Workers:   0=13 1=17 2=12 3=16 4=7 5=3 6=18 7=14
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.153117ms
├─ Worst:     4.608029ms
├─ Completed: 25.774656ms
├─ Workers:   0=12 1=15 2=13 3=9 4=9 5=10 6=19 7=13
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      37.494556ms
├─ Worst:     220.775704ms
├─ Completed: 1.122727315s
├─ Workers:   0=4 1=24 2=3 4=29 5=24 6=16
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      933.155µs
├─ Worst:     7.686466ms
├─ Completed: 38.359989ms
├─ Workers:   0=11 1=1 2=19 3=10 4=33 5=15 6=8 7=3
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      43.45973ms
├─ Worst:     427.219694ms
├─ Completed: 1.5705977s
├─ Workers:   0=10 1=12 2=13 3=11 4=1 5=30 6=8 7=15
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.446018ms
├─ Worst:     6.411465ms
├─ Completed: 30.559112ms
├─ Workers:   0=16 1=17 2=8 3=5 4=13 5=12 6=17 7=12
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      490.949µs
├─ Worst:     4.705726ms
├─ Completed: 757.474231ms
├─ Workers:   0=134 1=137 2=136 3=117 4=109 5=108 6=133 7=126
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      37.809521ms
├─ Worst:     268.488989ms
├─ Completed: 269.822778ms
├─ Workers:   0=150 1=123 2=156 3=128 4=81 5=101 6=122 7=139
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      19.266526ms
├─ Worst:     259.707364ms
├─ Completed: 260.0304ms
├─ Workers:   0=118 1=128 2=141 3=109 4=113 5=116 6=140 7=135
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      36.615262ms
├─ Worst:     255.580289ms
├─ Completed: 257.88474ms
├─ Workers:   0=113 1=123 2=141 3=109 4=116 5=121 6=141 7=136
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      930.291µs
├─ Worst:     11.93887ms
├─ Completed: 48.651058ms
├─ Workers:   0=18 1=7 2=17 3=13 4=9 5=17 6=12 7=7
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      792.353µs
├─ Worst:     6.397323ms
├─ Completed: 25.46491ms
├─ Workers:   0=26 1=10 2=18 3=3 4=12 5=9 6=11 7=11
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.013617ms
├─ Worst:     11.405426ms
├─ Completed: 35.606763ms
├─ Workers:   0=28 1=28 2=1 3=20 4=4 5=3 6=9 7=7
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.035359ms
├─ Worst:     10.612953ms
├─ Completed: 33.620312ms
├─ Workers:   0=20 1=6 2=10 3=14 4=17 5=9 6=12 7=12
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.163983ms
├─ Worst:     11.116621ms
├─ Completed: 41.566349ms
├─ Workers:   0=17 1=11 2=14 3=12 4=13 5=8 6=12 7=13
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      26.426048ms
├─ Worst:     144.479824ms
├─ Completed: 672.788816ms
├─ Workers:   0=22 1=12 2=14 3=7 4=13 5=2 6=18 7=12
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      836.58µs
├─ Worst:     3.608594ms
├─ Completed: 16.306056ms
├─ Workers:   0=17 1=13 2=14 3=9 4=12 5=6 6=17 7=12
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.380018ms
├─ Worst:     5.900576ms
├─ Completed: 26.961985ms
├─ Workers:   0=14 1=12 2=13 3=11 4=12 5=9 6=17 7=12
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      26.245776ms
├─ Worst:     139.272391ms
├─ Completed: 666.223279ms
├─ Workers:   1=15 2=16 3=15 4=11 5=8 6=20 7=15
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      643.39µs
├─ Worst:     3.576987ms
├─ Completed: 16.159646ms
├─ Workers:   0=5 1=20 2=17 3=14 4=1 5=5 6=22 7=16
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      794.677µs
├─ Worst:     3.26016ms
├─ Completed: 16.618868ms
├─ Workers:   1=22 2=19 3=13 4=19 5=8 6=1 7=18
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      27.254064ms
├─ Worst:     277.999622ms
├─ Completed: 1.552926747s
├─ Workers:   0=2 1=6 2=7 3=6 4=6 5=56 6=9 7=8
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      22.549198ms
├─ Worst:     143.729654ms
├─ Completed: 630.834975ms
├─ Workers:   0=10 1=6 2=21 3=7 4=11 5=18 6=10 7=17
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.523535ms
├─ Worst:     5.974397ms
├─ Completed: 35.240862ms
├─ Workers:   0=17 1=10 2=21 3=12 4=8 5=15 6=8 7=9
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      129.03839ms
├─ Worst:     1.230366236s
├─ Completed: 4.534511525s
├─ Workers:   0=32 1=14 2=9 3=11 4=11 5=3 6=13 7=7
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.275511ms
├─ Worst:     6.474681ms
├─ Completed: 35.656869ms
├─ Workers:   0=23 1=24 2=3 3=18 4=9 5=7 6=7 7=9
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      52.33148ms
├─ Worst:     324.790608ms
├─ Completed: 1.329637809s
├─ Workers:   0=17 1=4 2=13 3=12 4=16 5=9 6=17 7=12
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.176161ms
├─ Worst:     5.121383ms
├─ Completed: 34.544202ms
├─ Workers:   0=17 1=14 2=14 3=9 4=14 5=6 6=12 7=14
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      78.361261ms
├─ Worst:     525.607545ms
├─ Completed: 2.150419569s
├─ Workers:   0=23 1=10 2=13 3=10 4=12 5=3 6=19 7=10
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.239527ms
├─ Worst:     5.373702ms
├─ Completed: 32.629047ms
├─ Workers:   0=15 1=14 2=13 3=10 4=12 5=6 6=16 7=14
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      69.464441ms
├─ Worst:     385.14403ms
├─ Completed: 1.528459789s
├─ Workers:   0=10 1=13 2=15 3=11 4=12 5=9 6=18 7=12
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.588783ms
├─ Worst:     7.405382ms
├─ Completed: 44.349599ms
├─ Workers:   1=16 2=17 3=13 4=7 5=8 6=25 7=14
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      81.343572ms
├─ Worst:     384.70631ms
├─ Completed: 2.021230234s
├─ Workers:   0=5 1=20 2=18 3=17 4=7 5=4 6=11 7=18
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      918.214µs
├─ Worst:     6.293868ms
├─ Completed: 21.774371ms
├─ Workers:   1=20 2=16 3=9 4=19 5=14 6=4 7=18
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      22.242808ms
├─ Worst:     280.826188ms
├─ Completed: 281.913306ms
├─ Workers:   0=90 1=58 2=61 3=56 4=43 5=94 6=49 7=49
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      19.638455ms
├─ Worst:     230.671207ms
├─ Completed: 231.784102ms
├─ Workers:   0=76 1=57 2=69 3=52 4=67 5=33 6=83 7=63
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      3.104715ms
├─ Worst:     63.156112ms
├─ Completed: 230.280177ms
├─ Workers:   0=29 1=92 2=70 3=68 4=45 5=57 6=70 7=69
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.877042ms
├─ Worst:     85.802556ms
├─ Completed: 247.130614ms
├─ Workers:   0=98 1=49 2=62 3=53 4=57 5=89 6=45 7=47
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.136488ms
├─ Worst:     10.470608ms
├─ Completed: 1.80796553s
├─ Workers:   0=49 1=74 2=76 3=58 4=54 5=24 6=86 7=79
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.10459ms
├─ Worst:     8.731358ms
├─ Completed: 1.709402527s
├─ Workers:   0=64 1=63 2=69 3=56 4=54 5=90 6=49 7=55
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      792.635µs
├─ Worst:     5.784951ms
├─ Completed: 21.832578ms
├─ Workers:   0=13 1=12 2=12 3=13 4=13 5=15 6=13 7=9
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      656.638µs
├─ Worst:     8.800264ms
├─ Completed: 22.569049ms
├─ Workers:   0=12 1=14 2=10 3=13 4=13 5=15 6=14 7=9
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      652.574µs
├─ Worst:     13.686091ms
├─ Completed: 31.081107ms
├─ Workers:   0=37 1=9 2=13 3=8 4=8 5=10 6=8 7=7
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      697.389µs
├─ Worst:     11.03653ms
├─ Completed: 25.941177ms
├─ Workers:   0=14 1=14 2=12 3=14 4=14 6=20 7=12
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      551.46µs
├─ Worst:     10.399552ms
├─ Completed: 21.14196ms
├─ Workers:   0=23 1=7 2=14 3=3 4=18 6=22 7=13
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      540.023µs
├─ Worst:     4.739888ms
├─ Completed: 19.790744ms
├─ Workers:   0=3 1=15 2=25 3=14 4=2 5=5 6=15 7=21
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      607.064µs
├─ Worst:     9.277241ms
├─ Completed: 22.773748ms
├─ Workers:   0=5 1=21 2=11 3=19 4=8 5=5 6=16 7=15
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      556.498µs
├─ Worst:     10.296826ms
├─ Completed: 20.862458ms
├─ Workers:   0=1 1=17 2=13 3=7 4=11 5=16 6=14 7=21
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      544.54µs
├─ Worst:     10.324408ms
├─ Completed: 21.951188ms
├─ Workers:   0=7 1=15 2=11 3=13 4=10 5=14 6=15 7=15
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      685.712µs
├─ Worst:     6.144062ms
├─ Completed: 21.566288ms
├─ Workers:   0=14 1=14 2=13 3=13 4=11 5=12 6=14 7=9
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      54.982252ms
├─ Worst:     3.612984423s
├─ Completed: 7.019441711s
├─ Workers:   0=10 1=20 2=17 3=10 4=12 5=14 6=11 7=6
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      33.634924ms
├─ Worst:     10.741620799s
├─ Completed: 15.130220564s
├─ Workers:   0=13 1=8 2=12 3=15 4=16 5=21 6=3 7=12
└─ Errors:    0
```

---------------------------------------------------
Completed!
