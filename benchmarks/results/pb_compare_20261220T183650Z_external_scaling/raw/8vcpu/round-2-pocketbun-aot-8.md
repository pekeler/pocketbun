# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-8vcpu-pocketbun-aot-8
- timestamp: 2026-12-20T18:12:17.747Z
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
┌─ Best:      692.201µs
├─ Worst:     10.723498ms
├─ Completed: 14.259403ms
├─ Workers:   0=9 1=3 2=5 3=8 4=8 5=7 6=6 7=4
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      639.733µs
├─ Worst:     9.332684ms
├─ Completed: 13.598287ms
├─ Workers:   0=10 1=2 2=7 3=7 4=6 5=8 6=7 7=3
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      643.549µs
├─ Worst:     2.757672ms
├─ Completed: 7.493544ms
├─ Workers:   0=5 2=4 3=3 4=5 5=3 6=5
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      634.607µs
├─ Worst:     2.605293ms
├─ Completed: 6.427709ms
├─ Workers:   0=3 1=2 2=3 3=3 4=4 5=4 6=4 7=2
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      68.119806ms
├─ Worst:     1.561910732s
├─ Completed: 2.060983436s
├─ Workers:   0=26 1=31 2=23 3=42 4=37 5=17 6=26 7=48
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      84.331028ms
├─ Worst:     1.416763308s
├─ Completed: 2.048896093s
├─ Workers:   0=31 1=43 2=29 3=29 4=33 5=24 6=31 7=30
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      5.708035ms
├─ Worst:     195.800099ms
├─ Completed: 415.180816ms
├─ Workers:   0=640 1=619 2=611 3=653 4=654 5=590 6=609 7=624
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      616.509µs
├─ Worst:     328.320981ms
├─ Completed: 430.355517ms
├─ Workers:   0=428 1=595 2=602 3=715 4=701 5=664 6=692 7=603
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      4.902571ms
├─ Worst:     593.527134ms
├─ Completed: 728.340808ms
├─ Workers:   0=1731 1=1642 2=1525 3=1305 4=1626 5=1508 6=1592 7=1571
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      7.693015ms
├─ Worst:     250.44856ms
├─ Completed: 992.796861ms
├─ Workers:   0=1698 1=1559 2=1521 3=1575 4=1639 5=1453 6=1513 7=1542
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      7.708758ms
├─ Worst:     257.132455ms
├─ Completed: 1.865552241s
├─ Workers:   0=3396 1=3141 2=3014 3=3249 4=3280 5=2856 6=2971 7=3093
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      2.022876ms
├─ Worst:     553.736797ms
├─ Completed: 1.685349058s
├─ Workers:   0=3303 1=3267 2=3025 3=2734 4=3364 5=2962 6=3071 7=3274
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      338.1µs
├─ Worst:     1.201563985s
├─ Completed: 2.418877118s
├─ Workers:   0=7153 1=6173 2=6089 3=6693 4=6213 5=5751 6=5898 7=6030
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.496474ms
├─ Worst:     936.455571ms
├─ Completed: 3.393225478s
├─ Workers:   0=5424 1=6598 2=6456 3=6577 4=6310 5=6042 6=6424 7=6169
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      204.419228ms
├─ Worst:     2.015242439s
├─ Completed: 2.015650422s
├─ Workers:   0=15 1=39 2=44 3=31 4=28 5=32 6=34 7=27
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      63.428503ms
├─ Worst:     137.814604ms
├─ Completed: 2.095633272s
├─ Workers:   0=27 1=30 2=30 3=32 4=30 5=29 6=35 7=37
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      32.272727ms
├─ Worst:     62.715678ms
├─ Completed: 64.711904ms
├─ Workers:   0=147 1=127 2=119 3=128 4=133 5=114 6=112 7=120
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.242751ms
├─ Worst:     13.143602ms
├─ Completed: 65.052838ms
├─ Workers:   0=147 1=114 2=106 3=128 4=138 5=119 6=122 7=126
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/lestc2yp8v75xrg`]
```
┌─ Best:      1.179226ms
├─ Worst:     14.022855ms
├─ Completed: 67.126661ms
├─ Workers:   0=128 1=130 2=125 3=135 4=120 5=117 6=123 7=122
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/lestc2yp8v75xrg`]
```
┌─ Best:      34.324317ms
├─ Worst:     62.361035ms
├─ Completed: 64.562921ms
├─ Workers:   0=120 1=139 2=132 3=124 4=123 5=117 6=131 7=114
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      521.886µs
├─ Worst:     2.699955ms
├─ Completed: 732.470416ms
├─ Workers:   0=141 1=121 2=110 3=130 4=141 5=110 6=118 7=129
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      42.014817ms
├─ Worst:     94.266007ms
├─ Completed: 96.31255ms
├─ Workers:   0=136 1=120 2=137 3=132 4=130 5=112 6=103 7=130
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      38.697772ms
├─ Worst:     104.160147ms
├─ Completed: 106.149201ms
├─ Workers:   0=86 1=133 2=128 3=138 4=137 5=125 6=125 7=128
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      60.529036ms
├─ Worst:     1.09766207s
├─ Completed: 1.101960562s
├─ Workers:   0=102 1=123 2=129 3=135 4=131 5=126 6=133 7=121
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      765.282µs
├─ Worst:     4.596752ms
├─ Completed: 20.231345ms
├─ Workers:   0=10 2=19 3=25 4=8 5=18 6=4 7=16
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      734.036µs
├─ Worst:     5.256155ms
├─ Completed: 20.443614ms
├─ Workers:   0=27 1=13 2=3 3=5 4=20 5=3 6=13 7=16
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.77299ms
├─ Worst:     9.550292ms
├─ Completed: 49.526798ms
├─ Workers:   0=28 1=25 2=9 3=7 4=12 5=9 6=1 7=9
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      942.159µs
├─ Worst:     5.643088ms
├─ Completed: 25.763005ms
├─ Workers:   0=3 1=3 2=21 3=14 4=14 5=16 6=12 7=17
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.229821ms
├─ Worst:     4.786989ms
├─ Completed: 26.39055ms
├─ Workers:   0=10 1=7 2=19 3=15 4=4 5=17 6=16 7=12
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.845048ms
├─ Worst:     16.818065ms
├─ Completed: 58.647061ms
├─ Workers:   0=10 1=9 2=15 3=14 4=3 5=13 6=21 7=15
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.078944ms
├─ Worst:     4.668039ms
├─ Completed: 25.728282ms
├─ Workers:   0=14 1=4 2=22 3=10 4=5 5=15 6=13 7=17
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.107297ms
├─ Worst:     4.651695ms
├─ Completed: 25.736314ms
├─ Workers:   0=15 1=1 2=10 3=12 4=9 5=14 6=23 7=16
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.998569ms
├─ Worst:     23.049129ms
├─ Completed: 71.593558ms
├─ Workers:   0=19 1=10 2=8 3=23 4=17 5=9 6=8 7=6
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      829.379µs
├─ Worst:     3.568704ms
├─ Completed: 17.084517ms
├─ Workers:   0=3 1=17 2=10 3=15 4=24 5=13 6=9 7=9
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      556.548µs
├─ Worst:     4.030029ms
├─ Completed: 16.713587ms
├─ Workers:   0=2 1=44 3=6 4=37 5=2 6=5 7=4
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      2.087363ms
├─ Worst:     19.841998ms
├─ Completed: 84.23223ms
├─ Workers:   0=18 1=22 2=6 3=10 4=8 5=9 6=15 7=12
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.651306ms
├─ Worst:     12.965103ms
├─ Completed: 52.581878ms
├─ Workers:   0=12 1=1 2=23 3=16 4=5 5=20 6=14 7=9
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      751.331µs
├─ Worst:     3.853343ms
├─ Completed: 15.454482ms
├─ Workers:   0=14 1=4 2=7 3=21 4=19 5=7 6=4 7=24
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      10.512451ms
├─ Worst:     101.83846ms
├─ Completed: 498.960573ms
├─ Workers:   0=45 1=29 2=1 3=2 4=7 5=3 6=9 7=4
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      747.055µs
├─ Worst:     3.319097ms
├─ Completed: 16.114976ms
├─ Workers:   0=3 1=7 2=19 3=14 4=15 5=18 6=6 7=18
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      4.058331ms
├─ Worst:     31.469428ms
├─ Completed: 111.08223ms
├─ Workers:   0=5 1=7 2=19 3=14 4=11 5=16 6=14 7=14
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      771.261µs
├─ Worst:     3.387722ms
├─ Completed: 15.778329ms
├─ Workers:   0=15 1=4 2=15 3=17 4=3 5=15 6=18 7=13
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      6.557023ms
├─ Worst:     41.628896ms
├─ Completed: 170.168954ms
├─ Workers:   0=9 1=8 2=23 3=8 4=5 5=14 6=17 7=16
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      716.55µs
├─ Worst:     3.996188ms
├─ Completed: 16.297071ms
├─ Workers:   0=14 1=3 2=19 3=13 4=6 5=14 6=15 7=16
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      4.883715ms
├─ Worst:     53.821345ms
├─ Completed: 164.540459ms
├─ Workers:   0=21 1=8 2=1 3=15 4=10 5=12 6=23 7=10
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.070522ms
├─ Worst:     8.687232ms
├─ Completed: 33.561799ms
├─ Workers:   0=8 1=4 2=17 3=23 4=15 5=14 6=6 7=13
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      6.236261ms
├─ Worst:     56.446408ms
├─ Completed: 352.325468ms
├─ Workers:   0=1 1=26 2=1 3=8 4=55 5=3 6=5 7=1
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      847.817µs
├─ Worst:     4.206855ms
├─ Completed: 23.931708ms
├─ Workers:   0=10 1=52 3=10 4=4 5=5 6=13 7=6
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      487.054µs
├─ Worst:     2.967999ms
├─ Completed: 713.686172ms
├─ Workers:   0=154 1=76 2=135 3=138 4=100 5=131 6=127 7=139
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      35.2432ms
├─ Worst:     255.638457ms
├─ Completed: 256.933535ms
├─ Workers:   0=125 1=143 2=129 3=123 4=133 5=115 6=110 7=122
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      36.702347ms
├─ Worst:     76.215376ms
├─ Completed: 78.587649ms
├─ Workers:   0=129 1=115 2=114 3=132 4=142 5=110 6=141 7=117
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.971933ms
├─ Worst:     104.403473ms
├─ Completed: 106.577627ms
├─ Workers:   0=123 1=116 2=114 3=132 4=146 5=114 6=136 7=119
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.561492ms
├─ Worst:     8.372237ms
├─ Completed: 45.328627ms
├─ Workers:   0=18 1=9 2=13 3=11 4=13 5=17 6=10 7=9
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      693.455µs
├─ Worst:     5.364799ms
├─ Completed: 20.371965ms
├─ Workers:   0=22 1=12 2=15 3=19 4=3 5=16 6=1 7=12
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      912.154µs
├─ Worst:     7.107633ms
├─ Completed: 27.417335ms
├─ Workers:   0=13 1=20 2=15 3=10 4=5 5=8 6=11 7=18
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.208339ms
├─ Worst:     5.768355ms
├─ Completed: 25.084473ms
├─ Workers:   0=16 1=10 2=13 3=17 4=12 5=14 6=14 7=4
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      776.289µs
├─ Worst:     3.823507ms
├─ Completed: 18.239826ms
├─ Workers:   0=19 1=11 2=10 3=7 4=19 5=14 6=11 7=9
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.09524ms
├─ Worst:     33.064278ms
├─ Completed: 107.805796ms
├─ Workers:   0=15 1=14 2=16 3=9 4=13 5=12 6=21
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      855.568µs
├─ Worst:     3.562574ms
├─ Completed: 15.848325ms
├─ Workers:   0=21 1=8 2=10 3=10 4=13 5=17 6=18 7=3
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      668.416µs
├─ Worst:     3.708205ms
├─ Completed: 15.972692ms
├─ Workers:   0=21 1=16 2=14 3=4 4=8 5=17 6=18 7=2
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.765484ms
├─ Worst:     42.829985ms
├─ Completed: 117.101154ms
├─ Workers:   0=4 1=20 2=17 3=3 4=18 5=11 6=18 7=9
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      681.026µs
├─ Worst:     3.390355ms
├─ Completed: 14.792986ms
├─ Workers:   1=4 3=47 4=31 7=18
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      680.245µs
├─ Worst:     4.135618ms
├─ Completed: 18.051242ms
├─ Workers:   0=2 1=2 2=12 3=18 4=5 5=5 6=15 7=41
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      5.800375ms
├─ Worst:     64.405965ms
├─ Completed: 226.716566ms
├─ Workers:   0=9 1=24 2=8 3=5 4=19 5=3 6=6 7=26
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      3.886903ms
├─ Worst:     25.459066ms
├─ Completed: 139.53851ms
├─ Workers:   0=16 1=11 2=16 3=12 4=7 5=21 6=10 7=7
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      688.056µs
├─ Worst:     3.633251ms
├─ Completed: 15.807573ms
├─ Workers:   0=15 1=11 2=10 3=12 4=12 5=22 6=8 7=10
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      28.257852ms
├─ Worst:     275.099159ms
├─ Completed: 1.032856253s
├─ Workers:   0=21 1=24 2=19 3=12 5=3 6=3 7=18
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      854.507µs
├─ Worst:     3.571698ms
├─ Completed: 15.900624ms
├─ Workers:   0=15 1=6 2=12 3=17 4=11 5=15 6=15 7=9
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      9.813416ms
├─ Worst:     51.796616ms
├─ Completed: 299.671722ms
├─ Workers:   0=23 1=11 2=10 3=12 4=15 5=13 6=10 7=6
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      740.834µs
├─ Worst:     4.280736ms
├─ Completed: 18.290142ms
├─ Workers:   0=10 1=11 2=16 3=8 4=15 5=16 6=19 7=5
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      16.805536ms
├─ Worst:     122.569177ms
├─ Completed: 522.742905ms
├─ Workers:   0=20 1=13 2=11 3=7 4=13 5=13 6=21 7=2
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.084312ms
├─ Worst:     4.820799ms
├─ Completed: 23.5619ms
├─ Workers:   0=23 1=10 2=13 3=11 4=10 5=16 6=16 7=1
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      10.946994ms
├─ Worst:     56.870837ms
├─ Completed: 280.885321ms
├─ Workers:   0=12 1=18 2=16 3=1 4=13 5=16 6=17 7=7
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      946.736µs
├─ Worst:     6.009909ms
├─ Completed: 31.194473ms
├─ Workers:   0=1 1=15 2=8 3=21 4=27 5=4 6=10 7=14
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      14.167694ms
├─ Worst:     129.797912ms
├─ Completed: 743.002748ms
├─ Workers:   2=1 3=44 4=15 7=40
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      970.601µs
├─ Worst:     6.888714ms
├─ Completed: 28.368328ms
├─ Workers:   0=2 1=17 2=13 3=6 4=16 5=5 6=15 7=26
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      487.624µs
├─ Worst:     3.986073ms
├─ Completed: 780.374051ms
├─ Workers:   0=165 1=133 2=137 3=96 4=114 5=142 6=135 7=78
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      38.393704ms
├─ Worst:     267.015977ms
├─ Completed: 268.850048ms
├─ Workers:   0=131 1=119 2=114 3=151 4=129 5=110 6=104 7=142
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      38.551152ms
├─ Worst:     262.7605ms
├─ Completed: 264.537505ms
├─ Workers:   0=132 1=124 2=110 3=136 4=136 5=124 6=112 7=126
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      23.854321ms
├─ Worst:     260.52903ms
├─ Completed: 261.87067ms
├─ Workers:   0=127 1=127 2=112 3=134 4=133 5=124 6=109 7=134
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      706.825µs
├─ Worst:     6.660469ms
├─ Completed: 21.347094ms
├─ Workers:   0=6 1=10 2=11 3=18 4=16 5=12 6=11 7=16
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      804.041µs
├─ Worst:     5.788786ms
├─ Completed: 22.733823ms
├─ Workers:   0=8 1=17 2=12 3=10 4=11 5=11 6=28 7=3
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.18875ms
├─ Worst:     11.478075ms
├─ Completed: 47.747479ms
├─ Workers:   0=28 1=7 2=22 3=12 4=11 5=5 6=10 7=5
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.271664ms
├─ Worst:     5.754916ms
├─ Completed: 26.328997ms
├─ Workers:   0=8 1=12 2=14 3=11 4=14 5=12 6=15 7=14
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.525147ms
├─ Worst:     8.703796ms
├─ Completed: 37.587421ms
├─ Workers:   0=7 1=12 2=9 3=11 4=15 5=12 6=18 7=16
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      14.661427ms
├─ Worst:     67.448826ms
├─ Completed: 331.127057ms
├─ Workers:   0=8 1=12 2=15 3=14 4=12 5=13 6=11 7=15
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.25547ms
├─ Worst:     6.180607ms
├─ Completed: 35.613037ms
├─ Workers:   0=11 1=10 2=10 3=20 4=13 5=14 6=7 7=15
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      847.807µs
├─ Worst:     6.707846ms
├─ Completed: 37.594706ms
├─ Workers:   0=4 1=11 2=14 3=15 4=22 5=12 6=10 7=12
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      14.353633ms
├─ Worst:     87.453448ms
├─ Completed: 373.485834ms
├─ Workers:   0=4 1=17 2=15 3=19 4=10 5=15 6=5 7=15
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.138204ms
├─ Worst:     4.543495ms
├─ Completed: 26.395264ms
├─ Workers:   0=2 1=14 2=8 3=5 4=20 5=15 6=20 7=16
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      582.627µs
├─ Worst:     2.446287ms
├─ Completed: 12.059919ms
├─ Workers:   0=23 1=15 2=7 3=18 4=7 5=14 6=7 7=9
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.623213ms
├─ Worst:     139.98627ms
├─ Completed: 798.054466ms
├─ Workers:   0=52 1=9 2=6 3=6 4=5 5=8 6=4 7=10
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      11.447946ms
├─ Worst:     58.741914ms
├─ Completed: 275.861495ms
├─ Workers:   0=9 1=15 2=10 3=17 4=17 5=11 6=5 7=16
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      539.513µs
├─ Worst:     3.942359ms
├─ Completed: 15.715434ms
├─ Workers:   0=6 1=11 2=13 3=15 4=13 5=15 6=18 7=9
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      67.165284ms
├─ Worst:     707.999639ms
├─ Completed: 3.069785429s
├─ Workers:   0=30 1=13 2=23 3=4 4=4 5=1 6=22 7=3
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.08867ms
├─ Worst:     5.053213ms
├─ Completed: 25.806508ms
├─ Workers:   0=7 1=11 2=13 3=14 4=17 5=11 6=16 7=11
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      26.731831ms
├─ Worst:     169.024536ms
├─ Completed: 617.765551ms
├─ Workers:   0=7 1=12 2=12 3=12 4=14 5=12 6=16 7=15
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      681.817µs
├─ Worst:     3.419572ms
├─ Completed: 15.21422ms
├─ Workers:   0=7 1=13 2=12 3=13 4=12 5=13 6=15 7=15
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      38.491178ms
├─ Worst:     192.960023ms
├─ Completed: 894.433771ms
├─ Workers:   0=12 1=12 2=12 3=17 4=11 5=13 6=8 7=15
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      745.803µs
├─ Worst:     3.52494ms
├─ Completed: 14.88246ms
├─ Workers:   0=6 1=10 2=13 3=16 4=20 5=13 6=9 7=13
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      33.989614ms
├─ Worst:     230.078693ms
├─ Completed: 822.025859ms
├─ Workers:   0=5 1=12 2=16 3=16 4=16 5=14 6=5 7=16
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.007397ms
├─ Worst:     7.452708ms
├─ Completed: 26.636268ms
├─ Workers:   0=3 1=17 2=7 3=13 4=17 5=12 6=20 7=11
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      42.317512ms
├─ Worst:     219.956143ms
├─ Completed: 1.098096669s
├─ Workers:   0=11 1=15 2=8 3=14 4=13 5=17 6=8 7=14
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.925871ms
├─ Worst:     6.37257ms
├─ Completed: 37.745844ms
├─ Workers:   0=18 1=14 2=11 3=14 4=8 5=13 6=6 7=16
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      464.669µs
├─ Worst:     4.831289ms
├─ Completed: 804.112292ms
├─ Workers:   0=136 1=118 2=131 3=135 4=129 5=111 6=121 7=119
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      46.812303ms
├─ Worst:     263.251188ms
├─ Completed: 264.550344ms
├─ Workers:   0=155 1=126 2=115 3=119 4=121 5=114 6=131 7=119
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.68762ms
├─ Worst:     267.655692ms
├─ Completed: 269.06188ms
├─ Workers:   0=132 1=129 2=123 3=126 4=134 5=117 6=121 7=118
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      44.080327ms
├─ Worst:     264.669533ms
├─ Completed: 267.157372ms
├─ Workers:   0=134 1=130 2=119 3=129 4=132 5=112 6=121 7=123
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      707.475µs
├─ Worst:     7.244143ms
├─ Completed: 23.79669ms
├─ Workers:   0=16 1=17 2=6 3=17 4=11 5=13 6=11 7=9
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.019966ms
├─ Worst:     8.611153ms
├─ Completed: 26.215093ms
├─ Workers:   0=17 1=7 2=6 3=15 4=14 5=8 6=15 7=18
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.55274ms
├─ Worst:     11.776421ms
├─ Completed: 52.807384ms
├─ Workers:   0=10 1=10 2=21 3=12 4=9 5=19 6=10 7=9
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.144084ms
├─ Worst:     7.221259ms
├─ Completed: 27.85245ms
├─ Workers:   0=14 1=12 2=7 3=13 4=13 5=13 6=15 7=13
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.288873ms
├─ Worst:     8.718474ms
├─ Completed: 32.020749ms
├─ Workers:   0=14 1=13 2=7 3=15 4=15 5=10 6=12 7=14
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      26.275664ms
├─ Worst:     113.234768ms
├─ Completed: 574.200099ms
├─ Workers:   0=11 1=10 2=9 3=14 4=12 5=13 6=17 7=14
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      764.902µs
├─ Worst:     3.908198ms
├─ Completed: 18.956548ms
├─ Workers:   0=18 1=11 2=8 3=13 4=14 5=12 6=10 7=14
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      784.642µs
├─ Worst:     3.785062ms
├─ Completed: 18.174681ms
├─ Workers:   0=19 1=10 2=7 3=16 4=11 5=7 6=17 7=13
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      24.866011ms
├─ Worst:     153.033273ms
├─ Completed: 660.421432ms
├─ Workers:   0=14 1=21 2=4 3=11 4=16 5=7 6=15 7=12
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      661.096µs
├─ Worst:     3.212789ms
├─ Completed: 14.881439ms
├─ Workers:   0=17 1=16 2=9 3=16 4=12 5=11 6=4 7=15
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      690.36µs
├─ Worst:     6.84343ms
├─ Completed: 36.731416ms
├─ Workers:   0=2 1=8 2=46 3=2 4=17 5=16 6=3 7=6
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      26.845553ms
├─ Worst:     191.855619ms
├─ Completed: 735.051412ms
├─ Workers:   0=11 1=13 2=20 3=13 4=13 5=9 6=9 7=12
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      22.3098ms
├─ Worst:     121.059194ms
├─ Completed: 560.185446ms
├─ Workers:   0=13 1=15 2=3 3=18 4=12 5=15 6=15 7=9
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.279979ms
├─ Worst:     6.263306ms
├─ Completed: 41.585798ms
├─ Workers:   0=13 1=16 2=6 3=14 4=11 5=10 6=16 7=14
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      137.27885ms
├─ Worst:     1.256370327s
├─ Completed: 4.907626408s
├─ Workers:   0=11 1=2 2=24 3=12 4=11 5=18 6=9 7=13
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      749.85µs
├─ Worst:     4.538818ms
├─ Completed: 16.674129ms
├─ Workers:   0=17 1=15 2=3 3=14 4=13 5=13 6=14 7=11
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      49.561353ms
├─ Worst:     288.748698ms
├─ Completed: 1.198927258s
├─ Workers:   0=13 1=14 2=7 3=15 4=13 5=11 6=13 7=14
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      807.847µs
├─ Worst:     3.674335ms
├─ Completed: 15.740754ms
├─ Workers:   0=13 1=11 2=10 3=13 4=13 5=11 6=15 7=14
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      75.9374ms
├─ Worst:     384.801303ms
├─ Completed: 1.729028284s
├─ Workers:   0=15 1=9 2=7 3=14 4=12 5=12 6=16 7=15
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      660.565µs
├─ Worst:     3.848087ms
├─ Completed: 15.863919ms
├─ Workers:   0=19 1=9 2=9 3=16 4=12 5=9 6=13 7=13
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      68.485714ms
├─ Worst:     294.409126ms
├─ Completed: 1.526275197s
├─ Workers:   0=16 1=16 2=4 3=14 4=14 5=9 6=14 7=13
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.014409ms
├─ Worst:     6.116995ms
├─ Completed: 25.574989ms
├─ Workers:   0=11 1=19 2=8 3=13 4=14 5=9 6=13 7=13
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      78.12159ms
├─ Worst:     590.804464ms
├─ Completed: 2.309311108s
├─ Workers:   0=14 1=16 2=12 3=7 4=23 5=19 7=9
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      770.21µs
├─ Worst:     6.990572ms
├─ Completed: 33.421058ms
├─ Workers:   0=7 1=9 2=48 3=7 4=8 5=7 6=5 7=9
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      22.795242ms
├─ Worst:     263.004805ms
├─ Completed: 264.039354ms
├─ Workers:   0=66 1=59 2=51 3=72 4=59 5=65 6=67 7=61
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      18.749426ms
├─ Worst:     293.957806ms
├─ Completed: 295.475753ms
├─ Workers:   0=76 1=63 2=35 3=70 4=67 5=49 6=73 7=67
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.651464ms
├─ Worst:     111.780387ms
├─ Completed: 265.456639ms
├─ Workers:   0=60 1=67 2=94 3=56 4=70 5=58 6=35 7=60
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.576592ms
├─ Worst:     60.195875ms
├─ Completed: 242.898856ms
├─ Workers:   0=54 1=60 2=52 3=73 4=59 5=63 6=77 7=62
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.27094ms
├─ Worst:     7.644317ms
├─ Completed: 1.980878666s
├─ Workers:   0=82 1=68 2=42 3=63 4=72 5=58 6=52 7=63
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.179764ms
├─ Worst:     7.583985ms
├─ Completed: 1.78917843s
├─ Workers:   0=62 1=59 2=82 3=64 4=61 5=58 6=53 7=61
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      718.272µs
├─ Worst:     5.720638ms
├─ Completed: 20.39901ms
├─ Workers:   0=11 1=13 2=13 3=13 4=13 5=12 6=12 7=13
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      552.573µs
├─ Worst:     6.130967ms
├─ Completed: 21.180721ms
├─ Workers:   0=10 1=13 2=13 3=13 4=13 5=13 6=12 7=13
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      499.543µs
├─ Worst:     55.683296ms
├─ Completed: 66.527153ms
├─ Workers:   0=5 1=10 2=6 3=20 4=10 5=10 6=28 7=11
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      478.25µs
├─ Worst:     10.191003ms
├─ Completed: 23.469828ms
├─ Workers:   0=9 1=15 3=21 4=15 5=10 6=15 7=15
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      427.965µs
├─ Worst:     6.543507ms
├─ Completed: 18.617548ms
├─ Workers:   0=37 1=7 3=7 4=11 5=12 6=16 7=10
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      446.343µs
├─ Worst:     10.090301ms
├─ Completed: 16.330602ms
├─ Workers:   0=14 1=19 2=12 3=13 4=13 5=10 6=5 7=14
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      498.862µs
├─ Worst:     20.072921ms
├─ Completed: 25.839427ms
├─ Workers:   0=12 1=14 2=18 3=9 4=18 5=15 6=3 7=11
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      502.837µs
├─ Worst:     10.581471ms
├─ Completed: 21.689565ms
├─ Workers:   0=12 1=12 2=13 3=12 4=15 5=13 6=11 7=12
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      449.617µs
├─ Worst:     9.611531ms
├─ Completed: 16.620939ms
├─ Workers:   0=13 1=13 2=11 3=13 4=14 5=13 6=9 7=14
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      410.809µs
├─ Worst:     9.70593ms
├─ Completed: 17.733655ms
├─ Workers:   0=13 1=9 2=36 3=9 4=10 5=7 6=7 7=9
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      50.285555ms
├─ Worst:     4.165567579s
├─ Completed: 6.444316636s
├─ Workers:   0=10 1=13 2=18 3=12 4=13 5=10 6=11 7=13
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      60.97671ms
├─ Worst:     6.745190322s
├─ Completed: 15.087786718s
├─ Workers:   0=13 1=13 2=8 3=14 4=12 5=14 6=12 7=14
└─ Errors:    0
```

---------------------------------------------------
Completed!
