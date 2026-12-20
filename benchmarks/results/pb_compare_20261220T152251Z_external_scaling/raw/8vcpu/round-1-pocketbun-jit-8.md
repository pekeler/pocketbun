# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-8vcpu-pocketbun-jit-8
- timestamp: 2026-12-20T14:14:23.064Z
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
┌─ Best:      728.187µs
├─ Worst:     5.537471ms
├─ Completed: 10.18511ms
├─ Workers:   0=10 1=8 2=9 4=8 6=15
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      752.594µs
├─ Worst:     6.491677ms
├─ Completed: 11.829496ms
├─ Workers:   0=10 1=8 2=7 3=1 4=9 5=6 6=6 7=3
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      681.587µs
├─ Worst:     3.148672ms
├─ Completed: 6.942207ms
├─ Workers:   0=5 1=6 2=3 3=3 4=2 5=4 6=1 7=1
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      556.208µs
├─ Worst:     3.890509ms
├─ Completed: 7.166725ms
├─ Workers:   0=6 1=4 2=1 3=3 4=2 5=5 6=1 7=3
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      69.79355ms
├─ Worst:     831.132534ms
├─ Completed: 2.004143672s
├─ Workers:   0=22 1=50 2=31 3=26 4=48 5=28 6=20 7=25
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      128.842897ms
├─ Worst:     906.987534ms
├─ Completed: 2.000760916s
├─ Workers:   0=3 1=30 2=61 3=30 4=38 5=41 6=3 7=44
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      6.848014ms
├─ Worst:     141.894345ms
├─ Completed: 431.949903ms
├─ Workers:   0=586 1=696 2=692 3=527 4=707 5=670 6=564 7=558
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      497.28µs
├─ Worst:     326.02868ms
├─ Completed: 405.037389ms
├─ Workers:   0=542 1=696 2=740 3=559 4=612 5=758 6=531 7=562
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      359.411µs
├─ Worst:     622.089443ms
├─ Completed: 699.531743ms
├─ Workers:   0=1564 1=1715 2=1749 3=1369 4=1629 5=1663 6=1412 7=1399
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      516.268µs
├─ Worst:     732.091484ms
├─ Completed: 849.294709ms
├─ Workers:   0=1363 1=1875 2=1603 3=1311 4=1913 5=1555 6=1508 7=1372
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      380.103µs
├─ Worst:     647.023969ms
├─ Completed: 1.663744768s
├─ Workers:   0=2918 1=3378 2=3521 3=2706 4=3549 5=3391 6=2762 7=2775
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      9.330012ms
├─ Worst:     260.580354ms
├─ Completed: 2.08842348s
├─ Workers:   0=2856 1=3451 2=3555 3=2650 4=3529 5=3322 6=2810 7=2827
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      10.130398ms
├─ Worst:     279.236864ms
├─ Completed: 3.796146185s
├─ Workers:   0=5840 1=6917 2=7094 3=5294 4=7030 5=6652 6=5574 7=5599
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      479.923µs
├─ Worst:     938.120024ms
├─ Completed: 3.396801631s
├─ Workers:   0=5865 1=6658 2=7002 3=5340 4=7177 5=6698 6=5425 7=5835
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      355.970788ms
├─ Worst:     2.035886902s
├─ Completed: 2.03605132s
├─ Workers:   0=45 1=38 2=35 3=26 4=27 5=15 6=36 7=28
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      63.502435ms
├─ Worst:     160.557705ms
├─ Completed: 2.0958338s
├─ Workers:   0=22 1=36 2=27 3=28 4=31 5=34 6=42 7=30
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      40.07534ms
├─ Worst:     73.765211ms
├─ Completed: 76.449605ms
├─ Workers:   0=114 1=136 2=152 3=106 4=147 5=135 6=98 7=112
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.237053ms
├─ Worst:     13.21263ms
├─ Completed: 65.239511ms
├─ Workers:   0=108 1=130 2=133 3=110 4=146 5=157 6=107 7=109
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/avf55gz87okmpg2`]
```
┌─ Best:      890.212µs
├─ Worst:     16.964121ms
├─ Completed: 68.978583ms
├─ Workers:   0=116 1=154 2=149 3=113 4=131 5=97 6=117 7=123
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/avf55gz87okmpg2`]
```
┌─ Best:      35.170522ms
├─ Worst:     61.339967ms
├─ Completed: 63.428633ms
├─ Workers:   0=118 1=145 2=141 3=88 4=140 5=138 6=127 7=103
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      421.034µs
├─ Worst:     2.870283ms
├─ Completed: 688.344884ms
├─ Workers:   0=133 1=130 2=138 3=110 4=140 5=132 6=104 7=113
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      36.053072ms
├─ Worst:     100.714392ms
├─ Completed: 101.683551ms
├─ Workers:   0=109 1=123 2=147 3=104 4=150 5=152 6=100 7=115
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      38.20244ms
├─ Worst:     93.527146ms
├─ Completed: 94.828187ms
├─ Workers:   0=69 1=162 2=128 3=67 4=144 5=153 6=138 7=139
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.893017ms
├─ Worst:     81.778931ms
├─ Completed: 87.479468ms
├─ Workers:   0=68 1=161 2=127 3=70 4=151 5=155 6=133 7=135
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.663345ms
├─ Worst:     7.533586ms
├─ Completed: 40.28832ms
├─ Workers:   0=14 1=14 2=14 3=23 4=25 5=6 6=2 7=2
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      913.265µs
├─ Worst:     11.805601ms
├─ Completed: 30.657676ms
├─ Workers:   0=18 1=1 2=33 3=26 4=2 5=8 6=7 7=5
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      985.916µs
├─ Worst:     6.145406ms
├─ Completed: 32.03488ms
├─ Workers:   0=52 1=4 2=12 3=23 4=1 6=6 7=2
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.156381ms
├─ Worst:     8.792012ms
├─ Completed: 34.291098ms
├─ Workers:   0=17 1=17 2=17 3=3 4=16 5=5 6=20 7=5
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      638.152µs
├─ Worst:     3.769267ms
├─ Completed: 15.438684ms
├─ Workers:   0=7 1=18 2=4 3=9 4=18 5=3 6=22 7=19
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.657167ms
├─ Worst:     19.34769ms
├─ Completed: 63.331408ms
├─ Workers:   0=14 1=18 2=17 4=14 5=8 6=15 7=14
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      648.215µs
├─ Worst:     3.334152ms
├─ Completed: 14.430124ms
├─ Workers:   0=11 1=18 2=17 3=6 4=15 5=2 6=17 7=14
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      838.513µs
├─ Worst:     4.052714ms
├─ Completed: 22.524266ms
├─ Workers:   0=6 1=18 2=20 3=3 4=13 5=18 6=17 7=5
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.940273ms
├─ Worst:     16.671871ms
├─ Completed: 67.619435ms
├─ Workers:   0=3 1=16 2=19 3=4 4=16 5=16 6=17 7=9
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      505.281µs
├─ Worst:     3.236765ms
├─ Completed: 14.428011ms
├─ Workers:   0=6 1=15 2=17 3=3 4=18 5=13 6=17 7=11
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      554.705µs
├─ Worst:     3.435785ms
├─ Completed: 16.249134ms
├─ Workers:   1=18 2=10 3=9 4=27 5=17 6=2 7=17
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.483245ms
├─ Worst:     24.10755ms
├─ Completed: 66.979081ms
├─ Workers:   1=19 3=10 4=13 5=31 7=27
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.220689ms
├─ Worst:     14.146527ms
├─ Completed: 65.524079ms
├─ Workers:   0=4 1=4 2=8 3=22 4=6 5=44 7=12
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      623.438µs
├─ Worst:     3.075552ms
├─ Completed: 14.646401ms
├─ Workers:   0=15 1=11 2=12 3=20 4=21 5=11 6=5 7=5
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      9.954723ms
├─ Worst:     103.307206ms
├─ Completed: 422.157424ms
├─ Workers:   0=24 2=33 3=36 5=1 6=4 7=2
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      756.3µs
├─ Worst:     4.343522ms
├─ Completed: 17.559838ms
├─ Workers:   0=47 1=10 2=10 3=11 4=5 6=11 7=6
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      4.213545ms
├─ Worst:     20.970564ms
├─ Completed: 115.856378ms
├─ Workers:   0=13 1=16 2=15 3=4 4=14 5=7 6=24 7=7
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      829.86µs
├─ Worst:     3.759482ms
├─ Completed: 17.550574ms
├─ Workers:   0=5 1=18 2=8 3=6 4=22 5=4 6=19 7=18
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      6.471066ms
├─ Worst:     38.873921ms
├─ Completed: 176.66832ms
├─ Workers:   0=20 1=19 2=16 3=1 4=13 5=5 6=13 7=13
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      846.185µs
├─ Worst:     7.133614ms
├─ Completed: 34.381534ms
├─ Workers:   0=6 1=17 2=17 3=8 4=16 5=7 6=16 7=13
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      4.5808ms
├─ Worst:     32.125075ms
├─ Completed: 153.607997ms
├─ Workers:   0=5 1=18 2=21 3=2 4=10 5=18 6=20 7=6
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.418567ms
├─ Worst:     8.35224ms
├─ Completed: 28.996543ms
├─ Workers:   0=6 1=16 2=19 3=2 4=19 5=15 6=16 7=7
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      6.178807ms
├─ Worst:     44.050328ms
├─ Completed: 180.315854ms
├─ Workers:   0=3 1=14 2=18 3=6 4=17 5=14 6=14 7=14
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      680.726µs
├─ Worst:     5.372101ms
├─ Completed: 24.331888ms
├─ Workers:   1=19 2=3 3=9 4=32 5=18 7=19
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      414.044µs
├─ Worst:     6.762475ms
├─ Completed: 621.972958ms
├─ Workers:   0=139 1=132 2=144 3=119 4=116 5=126 6=117 7=107
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.946492ms
├─ Worst:     260.057466ms
├─ Completed: 261.211816ms
├─ Workers:   0=126 1=128 2=133 3=121 4=141 5=140 6=97 7=114
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      36.441917ms
├─ Worst:     270.332844ms
├─ Completed: 271.197656ms
├─ Workers:   0=122 1=151 2=136 3=94 4=146 5=122 6=114 7=115
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      23.254195ms
├─ Worst:     97.15481ms
├─ Completed: 98.011471ms
├─ Workers:   0=118 1=153 2=140 3=97 4=143 5=128 6=108 7=113
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      979.235µs
├─ Worst:     4.271123ms
├─ Completed: 19.936737ms
├─ Workers:   0=19 1=11 2=17 3=16 4=7 5=26 6=1 7=3
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      750.47µs
├─ Worst:     5.588898ms
├─ Completed: 23.099821ms
├─ Workers:   0=9 1=11 2=10 3=15 4=22 5=11 6=10 7=12
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      978.884µs
├─ Worst:     11.945533ms
├─ Completed: 46.858126ms
├─ Workers:   0=9 1=9 2=18 3=8 4=13 5=6 6=19 7=18
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.166266ms
├─ Worst:     7.843553ms
├─ Completed: 34.265458ms
├─ Workers:   0=17 1=10 2=7 3=3 4=22 5=14 6=16 7=11
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      919.544µs
├─ Worst:     4.734461ms
├─ Completed: 17.571566ms
├─ Workers:   0=15 1=8 2=15 3=6 4=21 5=15 6=8 7=12
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.929481ms
├─ Worst:     31.099601ms
├─ Completed: 117.204157ms
├─ Workers:   0=15 1=18 2=14 3=3 4=17 5=13 6=13 7=7
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      593.744µs
├─ Worst:     2.96117ms
├─ Completed: 12.47556ms
├─ Workers:   0=12 1=14 2=15 3=8 4=17 5=16 6=14 7=4
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      810.079µs
├─ Worst:     3.539321ms
├─ Completed: 15.897604ms
├─ Workers:   0=14 1=16 2=13 3=9 4=16 5=15 6=17
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.681178ms
├─ Worst:     28.583731ms
├─ Completed: 98.609141ms
├─ Workers:   0=11 1=18 2=10 3=8 4=17 5=19 6=17
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      643.388µs
├─ Worst:     3.709036ms
├─ Completed: 16.37278ms
├─ Workers:   0=8 1=24 2=20 3=10 4=6 5=9 6=15 7=8
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      553.164µs
├─ Worst:     3.580923ms
├─ Completed: 15.769511ms
├─ Workers:   0=1 1=29 2=18 3=12 4=1 5=1 6=1 7=37
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.159738ms
├─ Worst:     69.636352ms
├─ Completed: 284.567073ms
├─ Workers:   0=6 1=5 2=10 3=27 4=7 5=14 6=7 7=24
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      3.993525ms
├─ Worst:     40.233158ms
├─ Completed: 144.336093ms
├─ Workers:   0=18 1=6 2=22 3=16 4=12 5=15 6=5 7=6
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      818.021µs
├─ Worst:     3.194271ms
├─ Completed: 15.766386ms
├─ Workers:   0=18 1=10 2=8 3=10 4=12 5=31 6=2 7=9
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      26.671712ms
├─ Worst:     170.787883ms
├─ Completed: 862.257774ms
├─ Workers:   0=4 1=9 2=19 3=16 4=17 5=2 6=18 7=15
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      610.269µs
├─ Worst:     7.332865ms
├─ Completed: 24.152387ms
├─ Workers:   0=15 1=14 2=9 3=6 4=20 5=9 6=16 7=11
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      10.233444ms
├─ Worst:     52.058497ms
├─ Completed: 268.957522ms
├─ Workers:   0=16 1=5 2=12 3=3 4=23 5=19 6=9 7=13
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      655.927µs
├─ Worst:     4.104953ms
├─ Completed: 18.497721ms
├─ Workers:   0=16 1=15 2=13 3=6 4=19 5=10 6=13 7=8
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      19.055641ms
├─ Worst:     95.225694ms
├─ Completed: 431.722551ms
├─ Workers:   0=13 1=16 2=16 3=6 4=16 5=14 6=11 7=8
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      601.125µs
├─ Worst:     6.973534ms
├─ Completed: 17.445916ms
├─ Workers:   0=12 1=13 2=13 3=7 4=18 5=17 6=17 7=3
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      8.681997ms
├─ Worst:     88.108845ms
├─ Completed: 308.26827ms
├─ Workers:   0=14 1=17 2=15 3=8 4=15 5=15 6=16
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.147579ms
├─ Worst:     8.097456ms
├─ Completed: 26.524991ms
├─ Workers:   0=7 1=20 2=10 3=10 4=17 5=18 6=18
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      12.319805ms
├─ Worst:     133.662195ms
├─ Completed: 529.462622ms
├─ Workers:   0=8 1=26 2=27 3=11 4=1 5=4 6=9 7=14
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      855.428µs
├─ Worst:     5.097708ms
├─ Completed: 24.187309ms
├─ Workers:   0=2 1=20 2=6 3=14 4=1 5=2 6=1 7=54
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      377.379µs
├─ Worst:     5.069485ms
├─ Completed: 670.20292ms
├─ Workers:   0=135 1=115 2=140 3=103 4=165 5=150 6=118 7=74
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      38.198354ms
├─ Worst:     262.017209ms
├─ Completed: 262.997105ms
├─ Workers:   0=114 1=134 2=141 3=112 4=133 5=127 6=101 7=138
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      39.887436ms
├─ Worst:     248.899771ms
├─ Completed: 249.531353ms
├─ Workers:   0=123 1=137 2=133 3=109 4=146 5=127 6=114 7=111
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      40.164464ms
├─ Worst:     257.002025ms
├─ Completed: 259.101687ms
├─ Workers:   0=119 1=138 2=130 3=109 4=150 5=129 6=114 7=111
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      780.055µs
├─ Worst:     6.388011ms
├─ Completed: 23.206912ms
├─ Workers:   0=2 1=13 2=4 3=14 4=19 5=18 6=15 7=15
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      823.281µs
├─ Worst:     5.134813ms
├─ Completed: 24.417176ms
├─ Workers:   0=9 1=23 2=6 3=10 4=8 5=19 6=10 7=15
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      928.808µs
├─ Worst:     8.002954ms
├─ Completed: 27.581863ms
├─ Workers:   0=27 1=5 2=46 3=2 4=1 5=9 6=8 7=2
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.109291ms
├─ Worst:     7.29004ms
├─ Completed: 34.643519ms
├─ Workers:   0=17 1=22 2=7 3=17 4=1 5=12 6=21 7=3
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      908.489µs
├─ Worst:     6.770276ms
├─ Completed: 23.512024ms
├─ Workers:   0=14 1=17 2=6 3=17 4=12 5=18 6=13 7=3
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      14.175041ms
├─ Worst:     65.878383ms
├─ Completed: 341.006509ms
├─ Workers:   0=16 1=19 2=1 3=13 4=10 5=18 6=13 7=10
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      689.328µs
├─ Worst:     3.735637ms
├─ Completed: 15.736301ms
├─ Workers:   0=11 1=20 2=12 3=9 4=15 5=13 6=16 7=4
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      727.475µs
├─ Worst:     6.090354ms
├─ Completed: 17.267588ms
├─ Workers:   0=13 1=17 2=7 3=17 4=13 5=10 6=14 7=9
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      13.737601ms
├─ Worst:     79.025225ms
├─ Completed: 366.344022ms
├─ Workers:   0=21 1=13 2=6 3=12 4=18 5=14 6=7 7=9
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      605.863µs
├─ Worst:     4.0306ms
├─ Completed: 19.138245ms
├─ Workers:   0=6 2=15 4=30 5=1 7=48
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      566.494µs
├─ Worst:     4.468059ms
├─ Completed: 19.051875ms
├─ Workers:   0=2 1=5 2=32 3=3 4=31 5=10 6=2 7=15
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.762849ms
├─ Worst:     111.792738ms
├─ Completed: 410.80055ms
├─ Workers:   0=6 1=10 2=17 3=9 4=15 5=19 6=17 7=7
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      11.660133ms
├─ Worst:     118.990558ms
├─ Completed: 414.510598ms
├─ Workers:   0=4 1=16 2=21 3=16 4=10 5=12 6=15 7=6
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.231705ms
├─ Worst:     5.171279ms
├─ Completed: 34.288934ms
├─ Workers:   0=4 1=14 2=4 3=14 4=19 5=19 6=11 7=15
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      62.994179ms
├─ Worst:     417.303715ms
├─ Completed: 1.955025472s
├─ Workers:   0=19 1=20 2=15 3=6 4=4 5=17 6=8 7=11
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      564.46µs
├─ Worst:     3.278007ms
├─ Completed: 15.52255ms
├─ Workers:   0=19 1=10 2=40 3=6 5=11 6=12 7=2
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      25.064451ms
├─ Worst:     136.119848ms
├─ Completed: 703.885642ms
├─ Workers:   0=18 1=19 2=6 3=19 4=4 5=12 6=19 7=3
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      714.967µs
├─ Worst:     3.395765ms
├─ Completed: 15.957605ms
├─ Workers:   0=14 1=18 2=4 3=15 4=13 5=17 6=11 7=8
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      37.379349ms
├─ Worst:     180.413621ms
├─ Completed: 925.788801ms
├─ Workers:   0=16 1=20 2=2 3=13 4=9 5=18 6=15 7=7
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      560.314µs
├─ Worst:     5.087042ms
├─ Completed: 15.83436ms
├─ Workers:   0=12 1=21 2=15 3=6 4=17 5=12 6=13 7=4
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      35.954303ms
├─ Worst:     230.181619ms
├─ Completed: 903.69798ms
├─ Workers:   0=11 1=14 2=5 3=19 4=13 5=11 6=17 7=10
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      911.923µs
├─ Worst:     9.564195ms
├─ Completed: 29.343005ms
├─ Workers:   0=18 1=9 2=8 3=8 4=25 5=10 6=2 7=20
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      41.232362ms
├─ Worst:     419.325299ms
├─ Completed: 2.07541683s
├─ Workers:   0=5 2=18 4=27 5=1 7=49
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.350193ms
├─ Worst:     5.212451ms
├─ Completed: 27.004984ms
├─ Workers:   0=4 1=9 2=28 3=9 4=30 5=15 6=4 7=1
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      456.317µs
├─ Worst:     5.109085ms
├─ Completed: 734.281052ms
├─ Workers:   0=127 1=163 2=127 3=121 4=100 5=149 6=138 7=75
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.571394ms
├─ Worst:     267.737624ms
├─ Completed: 269.659269ms
├─ Workers:   0=114 1=127 2=158 3=100 4=141 5=133 6=104 7=123
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      36.469649ms
├─ Worst:     259.745047ms
├─ Completed: 260.917643ms
├─ Workers:   0=111 1=146 2=136 3=123 4=142 5=134 6=104 7=104
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      44.243869ms
├─ Worst:     86.316236ms
├─ Completed: 88.407506ms
├─ Workers:   0=112 1=146 2=137 3=124 4=143 5=133 6=104 7=101
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      704.181µs
├─ Worst:     7.910054ms
├─ Completed: 22.486097ms
├─ Workers:   0=9 1=15 2=18 3=9 4=20 5=5 6=16 7=8
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      773.947µs
├─ Worst:     7.135798ms
├─ Completed: 24.417777ms
├─ Workers:   0=11 1=3 2=17 3=6 4=19 5=15 6=19 7=10
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      888.438µs
├─ Worst:     9.995094ms
├─ Completed: 32.124805ms
├─ Workers:   0=22 1=15 2=12 4=1 5=20 6=6 7=24
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.185825ms
├─ Worst:     7.565285ms
├─ Completed: 34.628526ms
├─ Workers:   0=10 1=13 2=17 3=15 4=12 5=9 6=14 7=10
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.265485ms
├─ Worst:     8.635988ms
├─ Completed: 32.470876ms
├─ Workers:   0=8 1=12 2=17 3=11 4=12 5=8 6=16 7=16
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      26.512221ms
├─ Worst:     127.48977ms
├─ Completed: 671.994579ms
├─ Workers:   0=3 1=14 2=18 3=2 4=16 5=9 6=16 7=22
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      650.198µs
├─ Worst:     3.863219ms
├─ Completed: 16.086248ms
├─ Workers:   0=7 1=14 2=17 3=2 4=13 5=15 6=17 7=15
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      630.41µs
├─ Worst:     4.092614ms
├─ Completed: 19.043042ms
├─ Workers:   0=4 1=19 2=19 3=7 4=20 5=24 6=4 7=3
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      27.521682ms
├─ Worst:     147.163741ms
├─ Completed: 692.872913ms
├─ Workers:   0=4 1=21 2=14 3=8 4=17 5=20 6=12 7=4
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      969.75µs
├─ Worst:     3.490097ms
├─ Completed: 16.727936ms
├─ Workers:   0=17 1=18 2=5 3=30 4=7 5=8 6=6 7=9
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      789.128µs
├─ Worst:     4.043549ms
├─ Completed: 18.19206ms
├─ Workers:   0=4 1=16 2=10 3=11 4=26 5=21 6=4 7=8
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      27.246226ms
├─ Worst:     275.637072ms
├─ Completed: 1.068824745s
├─ Workers:   0=17 1=13 2=11 3=33 4=10 5=11 6=1 7=4
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      22.004713ms
├─ Worst:     214.958512ms
├─ Completed: 1.029072573s
├─ Workers:   0=38 1=6 2=9 3=5 4=10 5=8 6=14 7=10
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.244264ms
├─ Worst:     5.877443ms
├─ Completed: 34.111797ms
├─ Workers:   0=9 1=15 2=18 3=9 4=20 5=5 6=16 7=8
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      140.12455ms
├─ Worst:     696.757765ms
├─ Completed: 3.819804258s
├─ Workers:   0=11 1=3 2=17 3=6 4=19 5=15 6=19 7=10
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      581.015µs
├─ Worst:     4.438164ms
├─ Completed: 18.709239ms
├─ Workers:   0=22 1=15 2=12 4=1 5=20 6=6 7=24
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      52.942969ms
├─ Worst:     253.932261ms
├─ Completed: 1.194168313s
├─ Workers:   0=10 1=13 2=17 3=15 4=12 5=9 6=14 7=10
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      763.77µs
├─ Worst:     6.355843ms
├─ Completed: 27.464365ms
├─ Workers:   0=8 1=12 2=17 3=11 4=12 5=8 6=16 7=16
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      77.595781ms
├─ Worst:     393.524209ms
├─ Completed: 2.035908164s
├─ Workers:   0=3 1=14 2=18 3=2 4=16 5=9 6=16 7=22
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      588.477µs
├─ Worst:     3.329505ms
├─ Completed: 14.054088ms
├─ Workers:   0=7 1=14 2=17 3=2 4=13 5=15 6=17 7=15
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      66.007639ms
├─ Worst:     308.389143ms
├─ Completed: 1.742683181s
├─ Workers:   0=4 1=19 2=19 3=7 4=20 5=24 6=4 7=3
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.574732ms
├─ Worst:     7.828571ms
├─ Completed: 40.959662ms
├─ Workers:   0=4 1=21 2=14 3=8 4=17 5=20 6=12 7=4
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      79.328952ms
├─ Worst:     832.351471ms
├─ Completed: 3.00368751s
├─ Workers:   0=17 1=18 2=5 3=30 4=7 5=8 6=6 7=9
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.26789ms
├─ Worst:     7.992348ms
├─ Completed: 33.870384ms
├─ Workers:   0=4 1=16 2=10 3=11 4=26 5=21 6=4 7=8
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      27.618549ms
├─ Worst:     976.620422ms
├─ Completed: 977.835763ms
├─ Workers:   0=97 1=52 2=67 3=53 4=60 5=59 6=56 7=56
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      20.594148ms
├─ Worst:     835.997642ms
├─ Completed: 837.16525ms
├─ Workers:   0=32 1=72 2=88 3=37 4=73 5=65 6=67 7=66
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      7.417352ms
├─ Worst:     230.238616ms
├─ Completed: 891.361228ms
├─ Workers:   0=50 1=81 2=57 3=71 4=73 5=76 6=46 7=46
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      8.258909ms
├─ Worst:     352.478618ms
├─ Completed: 912.960901ms
├─ Workers:   0=99 1=48 2=67 3=58 4=59 5=57 6=57 7=55
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      6.499508ms
├─ Worst:     11.395524ms
├─ Completed: 4.379759016s
├─ Workers:   0=26 1=78 2=86 3=37 4=79 5=69 6=64 7=61
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      6.246028ms
├─ Worst:     14.230805ms
├─ Completed: 4.420432247s
├─ Workers:   0=53 1=76 2=56 3=69 4=68 5=72 6=52 7=54
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      583.609µs
├─ Worst:     7.403501ms
├─ Completed: 16.883409ms
├─ Workers:   0=18 1=8 2=18 3=11 4=15 5=12 6=9 7=9
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      512.542µs
├─ Worst:     5.147884ms
├─ Completed: 14.444826ms
├─ Workers:   0=17 1=11 2=13 3=12 4=11 5=12 6=12 7=12
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      574.125µs
├─ Worst:     58.04874ms
├─ Completed: 67.497983ms
├─ Workers:   0=40 1=6 2=11 3=10 4=10 5=8 6=8 7=7
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      581.496µs
├─ Worst:     35.490605ms
├─ Completed: 45.684758ms
├─ Workers:   0=5 1=12 2=13 3=10 4=12 5=16 6=14 7=18
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      410.607µs
├─ Worst:     5.310508ms
├─ Completed: 17.035389ms
├─ Workers:   1=13 2=14 4=12 5=24 6=22 7=15
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      396.347µs
├─ Worst:     5.203718ms
├─ Completed: 17.098743ms
├─ Workers:   1=25 2=33 4=27 6=6 7=9
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      454.675µs
├─ Worst:     6.319518ms
├─ Completed: 18.445712ms
├─ Workers:   0=11 1=13 2=14 3=10 4=14 5=13 6=16 7=9
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      465.43µs
├─ Worst:     4.629924ms
├─ Completed: 15.531243ms
├─ Workers:   0=10 1=15 2=12 3=17 4=14 5=16 6=6 7=10
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      374.474µs
├─ Worst:     8.91028ms
├─ Completed: 18.824763ms
├─ Workers:   0=8 1=15 2=8 3=18 4=19 5=22 6=4 7=6
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      471.881µs
├─ Worst:     20.2105ms
├─ Completed: 27.211104ms
├─ Workers:   0=14 1=11 2=12 3=14 4=13 5=13 6=12 7=11
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      48.226105ms
├─ Worst:     3.861544416s
├─ Completed: 6.394271235s
├─ Workers:   0=7 1=27 2=11 3=12 4=13 5=12 6=8 7=10
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      2.192873ms
├─ Worst:     8.539999826s
├─ Completed: 14.559569432s
├─ Workers:   0=12 1=12 2=12 3=12 4=12 5=13 6=14 7=13
└─ Errors:    0
```

---------------------------------------------------
Completed!
