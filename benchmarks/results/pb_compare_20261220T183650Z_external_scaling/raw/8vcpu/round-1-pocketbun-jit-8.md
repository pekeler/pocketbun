# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-8vcpu-pocketbun-jit-8
- timestamp: 2026-12-20T17:11:44.988Z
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
┌─ Best:      699.674µs
├─ Worst:     5.244029ms
├─ Completed: 12.275358ms
├─ Workers:   0=4 1=4 2=9 3=14 4=3 5=12 7=4
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      604.57µs
├─ Worst:     10.266793ms
├─ Completed: 10.455507ms
├─ Workers:   0=4 1=3 2=6 3=9 4=8 5=10 6=3 7=7
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      593.784µs
├─ Worst:     3.940785ms
├─ Completed: 7.779466ms
├─ Workers:   0=4 1=3 2=3 3=5 4=3 5=3 6=1 7=3
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      666.943µs
├─ Worst:     3.574054ms
├─ Completed: 8.441454ms
├─ Workers:   0=3 1=1 2=5 3=4 4=3 5=5 6=1 7=3
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      69.419377ms
├─ Worst:     761.152053ms
├─ Completed: 2.002050983s
├─ Workers:   0=14 1=40 2=42 3=17 4=36 5=43 6=28 7=30
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      74.190995ms
├─ Worst:     1.145865654s
├─ Completed: 1.983619132s
├─ Workers:   0=20 1=19 2=55 3=5 4=27 5=25 6=54 7=45
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      6.003101ms
├─ Worst:     380.868702ms
├─ Completed: 417.886076ms
├─ Workers:   0=665 1=639 2=702 3=674 4=619 5=614 6=570 7=517
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      681.556µs
├─ Worst:     381.491079ms
├─ Completed: 470.796889ms
├─ Workers:   0=643 1=630 2=534 3=765 4=645 5=655 6=600 7=528
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      2.717223ms
├─ Worst:     499.862426ms
├─ Completed: 696.213374ms
├─ Workers:   0=1682 1=1578 2=1743 3=1587 4=1556 5=1557 6=1502 7=1295
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      515.406µs
├─ Worst:     571.233433ms
├─ Completed: 844.616854ms
├─ Workers:   0=1634 1=1583 2=1669 3=1722 4=1573 5=1716 6=1378 7=1225
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      418.491µs
├─ Worst:     962.291942ms
├─ Completed: 1.344522625s
├─ Workers:   0=3320 1=3227 2=3538 3=3422 4=2996 5=2967 6=2921 7=2609
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      383.306µs
├─ Worst:     1.096552802s
├─ Completed: 1.527732891s
├─ Workers:   0=3605 1=2985 2=3669 3=3199 4=2849 5=3041 6=2891 7=2761
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      967.959µs
├─ Worst:     1.134281538s
├─ Completed: 2.494488607s
├─ Workers:   0=6648 1=6338 2=7034 3=6646 4=6052 5=6405 6=5715 7=5162
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      437.719µs
├─ Worst:     543.169564ms
├─ Completed: 3.836083743s
├─ Workers:   0=6750 1=6204 2=7015 3=6620 4=5935 5=6367 6=5812 7=5297
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      339.355675ms
├─ Worst:     1.992184012s
├─ Completed: 1.992563023s
├─ Workers:   0=35 1=30 2=20 3=24 4=39 5=50 6=33 7=19
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      61.269453ms
├─ Worst:     138.335326ms
├─ Completed: 2.010157734s
├─ Workers:   0=40 1=38 2=40 3=28 4=33 5=23 6=28 7=20
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      31.444871ms
├─ Worst:     59.031912ms
├─ Completed: 61.050693ms
├─ Workers:   0=126 1=122 2=137 3=138 4=118 5=133 6=115 7=111
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.399168ms
├─ Worst:     20.559396ms
├─ Completed: 71.559852ms
├─ Workers:   0=133 1=133 2=159 3=144 4=115 5=108 6=96 7=112
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/4rew5l0c8hh3gbs`]
```
┌─ Best:      1.436935ms
├─ Worst:     14.765338ms
├─ Completed: 68.85635ms
├─ Workers:   0=152 1=138 2=145 3=129 4=109 5=130 6=115 7=82
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/4rew5l0c8hh3gbs`]
```
┌─ Best:      32.749106ms
├─ Worst:     63.308494ms
├─ Completed: 65.369006ms
├─ Workers:   0=129 1=118 2=127 3=132 4=136 5=126 6=120 7=112
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      407.273µs
├─ Worst:     5.157319ms
├─ Completed: 731.21383ms
├─ Workers:   0=126 1=128 2=140 3=122 4=119 5=128 6=128 7=109
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.57335ms
├─ Worst:     93.811445ms
├─ Completed: 94.624781ms
├─ Workers:   0=119 1=125 2=139 3=143 4=117 5=135 6=113 7=109
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.204668ms
├─ Worst:     86.688838ms
├─ Completed: 87.811349ms
├─ Workers:   0=100 1=143 2=167 3=143 4=117 5=120 6=109 7=101
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      38.175969ms
├─ Worst:     264.079136ms
├─ Completed: 266.143196ms
├─ Workers:   0=90 1=145 2=162 3=144 4=115 5=125 6=109 7=110
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      794.617µs
├─ Worst:     6.113589ms
├─ Completed: 24.41901ms
├─ Workers:   0=16 1=14 2=5 3=7 4=14 5=20 6=11 7=13
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      739.994µs
├─ Worst:     6.147089ms
├─ Completed: 25.534811ms
├─ Workers:   0=23 1=1 2=8 3=15 4=21 5=11 6=13 7=8
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.183523ms
├─ Worst:     5.705533ms
├─ Completed: 32.826082ms
├─ Workers:   0=47 1=4 2=7 3=4 4=11 5=4 6=18 7=5
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.501773ms
├─ Worst:     7.646317ms
├─ Completed: 34.901237ms
├─ Workers:   0=20 1=8 2=10 3=4 4=16 5=15 6=10 7=17
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      758.492µs
├─ Worst:     4.28149ms
├─ Completed: 16.464279ms
├─ Workers:   0=10 1=14 2=16 3=7 4=16 5=15 6=10 7=12
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.582283ms
├─ Worst:     14.405839ms
├─ Completed: 39.263037ms
├─ Workers:   0=14 1=11 2=14 3=13 4=15 5=16 7=17
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.343144ms
├─ Worst:     5.732986ms
├─ Completed: 33.651696ms
├─ Workers:   0=17 1=7 2=16 3=7 4=18 5=14 6=6 7=15
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.201259ms
├─ Worst:     5.851994ms
├─ Completed: 35.714953ms
├─ Workers:   0=5 1=13 2=17 3=3 4=19 5=22 6=17 7=4
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.336834ms
├─ Worst:     13.682148ms
├─ Completed: 44.554807ms
├─ Workers:   0=8 1=20 2=25 3=11 5=13 6=8 7=15
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      827.667µs
├─ Worst:     3.731851ms
├─ Completed: 17.002609ms
├─ Workers:   0=2 1=29 2=19 3=16 4=9 5=8 6=15 7=2
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      719.174µs
├─ Worst:     3.658881ms
├─ Completed: 15.7883ms
├─ Workers:   0=1 1=24 2=27 3=24 4=2 5=3 6=19
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.569114ms
├─ Worst:     19.050424ms
├─ Completed: 92.009582ms
├─ Workers:   0=1 1=8 2=9 3=49 4=4 5=8 6=9 7=12
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.624957ms
├─ Worst:     12.874661ms
├─ Completed: 65.48404ms
├─ Workers:   0=9 1=12 2=9 3=7 4=18 5=16 6=14 7=15
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      608.176µs
├─ Worst:     3.244688ms
├─ Completed: 13.414044ms
├─ Workers:   0=19 1=10 3=19 4=7 5=21 6=8 7=16
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      11.075311ms
├─ Worst:     130.753257ms
├─ Completed: 623.917143ms
├─ Workers:   0=47 2=11 3=2 4=19 5=1 6=19 7=1
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.760121ms
├─ Worst:     4.822814ms
├─ Completed: 28.937156ms
├─ Workers:   0=25 1=9 2=6 3=8 4=17 5=10 6=13 7=12
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      4.392386ms
├─ Worst:     22.984128ms
├─ Completed: 113.536876ms
├─ Workers:   0=15 1=9 2=14 3=3 4=16 5=16 6=9 7=18
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.132566ms
├─ Worst:     5.907628ms
├─ Completed: 31.430569ms
├─ Workers:   0=9 1=13 2=16 3=10 4=15 5=17 6=6 7=14
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      6.531258ms
├─ Worst:     29.275543ms
├─ Completed: 169.108627ms
├─ Workers:   0=17 1=9 2=16 3=14 4=16 5=13 7=15
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.153988ms
├─ Worst:     4.332896ms
├─ Completed: 26.851682ms
├─ Workers:   0=9 1=8 2=17 4=21 5=19 6=15 7=11
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      5.03862ms
├─ Worst:     36.871706ms
├─ Completed: 146.510801ms
├─ Workers:   0=9 1=20 2=16 3=7 4=7 5=21 6=11 7=9
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.205165ms
├─ Worst:     6.703987ms
├─ Completed: 33.979339ms
├─ Workers:   0=3 1=25 2=30 3=13 4=3 5=4 6=14 7=8
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      7.053474ms
├─ Worst:     48.650957ms
├─ Completed: 220.265018ms
├─ Workers:   0=3 1=19 2=15 3=28 4=8 5=10 6=17
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.089131ms
├─ Worst:     6.627763ms
├─ Completed: 26.051067ms
├─ Workers:   0=1 1=23 2=23 3=30 4=4 5=6 6=11 7=2
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      549.337µs
├─ Worst:     6.389624ms
├─ Completed: 762.727196ms
├─ Workers:   0=162 1=103 2=123 3=102 4=136 5=139 6=108 7=127
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.585655ms
├─ Worst:     86.709339ms
├─ Completed: 88.637744ms
├─ Workers:   0=145 1=122 2=130 3=152 4=123 5=113 6=110 7=105
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.779604ms
├─ Worst:     91.35194ms
├─ Completed: 93.204891ms
├─ Workers:   0=95 1=160 2=177 3=166 4=86 5=89 6=143 7=84
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      46.217561ms
├─ Worst:     262.334821ms
├─ Completed: 268.344923ms
├─ Workers:   0=95 1=156 2=168 3=166 4=96 5=96 6=136 7=87
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      971.934µs
├─ Worst:     5.703651ms
├─ Completed: 34.892344ms
├─ Workers:   0=18 1=4 2=8 4=20 5=21 6=7 7=22
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      742.037µs
├─ Worst:     6.987594ms
├─ Completed: 24.290104ms
├─ Workers:   0=20 2=1 4=33 5=25 7=21
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      832.514µs
├─ Worst:     6.660372ms
├─ Completed: 31.399473ms
├─ Workers:   0=40 1=4 2=11 3=2 4=11 5=23 6=5 7=4
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.311385ms
├─ Worst:     9.534782ms
├─ Completed: 37.071456ms
├─ Workers:   0=4 1=11 2=21 3=16 4=9 5=18 6=13 7=8
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      860.328µs
├─ Worst:     4.198478ms
├─ Completed: 17.302031ms
├─ Workers:   0=7 1=15 2=20 3=16 4=15 5=4 6=11 7=12
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.587716ms
├─ Worst:     26.683755ms
├─ Completed: 97.114887ms
├─ Workers:   0=18 1=17 2=16 3=18 4=9 5=2 6=7 7=13
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      668.079µs
├─ Worst:     3.837644ms
├─ Completed: 15.445578ms
├─ Workers:   0=19 1=12 2=16 3=16 4=12 5=3 6=6 7=16
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      736.723µs
├─ Worst:     3.962693ms
├─ Completed: 16.400852ms
├─ Workers:   0=10 1=20 2=21 3=18 4=7 5=12 6=7 7=5
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.873698ms
├─ Worst:     27.446957ms
├─ Completed: 105.670532ms
├─ Workers:   1=32 2=12 3=31 5=4 6=21
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      730.042µs
├─ Worst:     4.013419ms
├─ Completed: 17.510386ms
├─ Workers:   0=5 1=7 2=14 3=13 4=11 5=6 6=35 7=9
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      808.21µs
├─ Worst:     3.500555ms
├─ Completed: 16.733984ms
├─ Workers:   0=9 1=28 2=9 3=10 4=8 5=12 6=22 7=2
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.167ms
├─ Worst:     36.999659ms
├─ Completed: 181.76292ms
├─ Workers:   0=12 1=3 2=18 3=20 4=12 5=20 6=4 7=11
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      5.840097ms
├─ Worst:     39.237227ms
├─ Completed: 159.473199ms
├─ Workers:   0=10 1=11 2=13 3=6 4=12 5=17 6=10 7=21
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      730.653µs
├─ Worst:     3.789211ms
├─ Completed: 17.495754ms
├─ Workers:   0=22 2=6 4=32 5=23 6=2 7=15
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      30.220254ms
├─ Worst:     292.635557ms
├─ Completed: 1.223394009s
├─ Workers:   0=40 2=1 4=16 5=27 7=16
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      738.315µs
├─ Worst:     4.567816ms
├─ Completed: 17.481523ms
├─ Workers:   0=13 1=7 2=20 3=8 4=15 5=16 6=13 7=8
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      9.814978ms
├─ Worst:     87.453551ms
├─ Completed: 298.915818ms
├─ Workers:   0=4 1=18 2=21 3=19 4=11 5=12 6=8 7=7
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.120612ms
├─ Worst:     6.29227ms
├─ Completed: 28.139944ms
├─ Workers:   0=14 1=12 2=18 3=15 4=11 5=3 6=11 7=16
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      19.104632ms
├─ Worst:     78.304638ms
├─ Completed: 456.107393ms
├─ Workers:   0=17 1=16 2=18 3=19 4=10 5=3 6=6 7=11
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.156166ms
├─ Worst:     4.799376ms
├─ Completed: 28.324483ms
├─ Workers:   0=20 1=15 2=15 3=14 4=13 5=4 6=4 7=15
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      8.812294ms
├─ Worst:     63.822123ms
├─ Completed: 325.473654ms
├─ Workers:   1=22 2=23 3=24 5=13 6=18
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      944.836µs
├─ Worst:     8.011655ms
├─ Completed: 40.996484ms
├─ Workers:   1=21 2=7 3=21 4=3 5=6 6=37 7=5
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      12.629498ms
├─ Worst:     180.668087ms
├─ Completed: 589.655453ms
├─ Workers:   0=8 1=27 2=12 3=16 4=9 5=6 6=18 7=4
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.277798ms
├─ Worst:     8.360361ms
├─ Completed: 30.947071ms
├─ Workers:   0=16 1=9 2=13 3=12 4=14 5=15 6=12 7=9
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      504.592µs
├─ Worst:     3.909323ms
├─ Completed: 759.074959ms
├─ Workers:   0=142 1=120 2=146 3=137 4=125 5=129 6=88 7=113
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.662792ms
├─ Worst:     262.14879ms
├─ Completed: 263.598399ms
├─ Workers:   0=146 1=106 2=138 3=108 4=138 5=139 6=109 7=116
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.954442ms
├─ Worst:     266.083361ms
├─ Completed: 268.104492ms
├─ Workers:   0=130 1=160 2=135 3=140 4=115 5=110 6=126 7=84
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      25.88594ms
├─ Worst:     80.933187ms
├─ Completed: 83.627514ms
├─ Workers:   0=136 1=154 2=139 3=137 4=112 5=117 6=129 7=76
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      664.553µs
├─ Worst:     9.872634ms
├─ Completed: 37.463759ms
├─ Workers:   0=23 1=6 2=19 3=3 4=15 5=16 6=13 7=5
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      909.242µs
├─ Worst:     5.124756ms
├─ Completed: 22.895456ms
├─ Workers:   0=7 2=18 3=20 4=23 5=22 6=1 7=9
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.081792ms
├─ Worst:     10.076363ms
├─ Completed: 49.634904ms
├─ Workers:   0=11 1=1 2=8 3=19 4=7 5=6 7=48
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.150777ms
├─ Worst:     7.108111ms
├─ Completed: 29.120022ms
├─ Workers:   0=15 1=6 2=13 3=21 4=12 5=11 6=4 7=18
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.185951ms
├─ Worst:     6.766767ms
├─ Completed: 29.208056ms
├─ Workers:   0=19 1=2 2=16 3=16 4=17 5=15 6=4 7=11
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      14.898593ms
├─ Worst:     82.63137ms
├─ Completed: 385.105641ms
├─ Workers:   0=19 1=1 2=16 3=22 4=17 5=12 7=13
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      975.092µs
├─ Worst:     4.674818ms
├─ Completed: 22.695154ms
├─ Workers:   0=17 1=4 2=14 3=19 4=15 5=12 6=2 7=17
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      887.429µs
├─ Worst:     3.39792ms
├─ Completed: 16.325106ms
├─ Workers:   0=21 1=2 2=14 3=23 4=16 5=17 6=1 7=6
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      14.834735ms
├─ Worst:     124.901336ms
├─ Completed: 440.589666ms
├─ Workers:   0=21 2=17 3=19 4=22 5=15 6=3 7=3
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      822.572µs
├─ Worst:     4.034421ms
├─ Completed: 19.502353ms
├─ Workers:   1=41 2=31 4=5 5=18 6=5
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.240402ms
├─ Worst:     3.812886ms
├─ Completed: 23.155568ms
├─ Workers:   0=10 1=36 2=9 3=3 4=2 5=11 6=28 7=1
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      12.971994ms
├─ Worst:     140.67566ms
├─ Completed: 917.935853ms
├─ Workers:   1=61 6=39
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      11.654104ms
├─ Worst:     120.809087ms
├─ Completed: 560.036056ms
├─ Workers:   0=17 1=2 2=9 3=2 4=5 5=11 6=53 7=1
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      702.761µs
├─ Worst:     3.488696ms
├─ Completed: 15.697379ms
├─ Workers:   0=16 1=4 2=20 3=9 4=22 5=17 6=4 7=8
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      64.40942ms
├─ Worst:     643.660663ms
├─ Completed: 3.225695368s
├─ Workers:   0=1 2=11 3=21 4=12 5=12 7=43
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      740.696µs
├─ Worst:     3.321132ms
├─ Completed: 16.036578ms
├─ Workers:   0=19 1=3 2=13 3=19 4=14 5=11 6=3 7=18
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      26.448392ms
├─ Worst:     209.100747ms
├─ Completed: 706.510908ms
├─ Workers:   0=15 1=6 2=15 3=20 4=11 5=13 6=4 7=16
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      782.029µs
├─ Worst:     4.962336ms
├─ Completed: 18.785239ms
├─ Workers:   0=18 2=18 3=19 4=18 5=13 6=1 7=13
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      37.762697ms
├─ Worst:     252.636668ms
├─ Completed: 1.063879875s
├─ Workers:   0=20 1=3 2=13 3=23 4=17 5=10 6=1 7=13
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      878.613µs
├─ Worst:     3.850851ms
├─ Completed: 15.997097ms
├─ Workers:   0=18 1=3 2=13 3=19 4=14 5=16 6=2 7=15
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      35.339865ms
├─ Worst:     191.846274ms
├─ Completed: 911.908597ms
├─ Workers:   0=21 1=1 2=17 3=21 4=21 5=18 6=1
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.149172ms
├─ Worst:     7.126745ms
├─ Completed: 32.941954ms
├─ Workers:   0=11 1=21 2=32 3=10 4=15 5=6 6=2 7=3
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      41.212432ms
├─ Worst:     376.565974ms
├─ Completed: 1.886745979s
├─ Workers:   1=45 2=7 5=21 6=27
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      871.052µs
├─ Worst:     4.351936ms
├─ Completed: 24.815823ms
├─ Workers:   0=10 1=43 2=9 3=3 4=2 5=8 6=24 7=1
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      467.283µs
├─ Worst:     4.351145ms
├─ Completed: 682.762154ms
├─ Workers:   0=156 1=52 2=139 3=163 4=141 5=127 6=92 7=130
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.275589ms
├─ Worst:     261.903729ms
├─ Completed: 262.79417ms
├─ Workers:   0=116 1=155 2=137 3=116 4=109 5=116 6=138 7=113
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.208406ms
├─ Worst:     82.072323ms
├─ Completed: 84.396465ms
├─ Workers:   0=116 1=124 2=148 3=144 4=128 5=147 6=91 7=102
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.265745ms
├─ Worst:     267.900311ms
├─ Completed: 270.216911ms
├─ Workers:   0=120 1=124 2=149 3=140 4=126 5=142 6=99 7=100
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      846.786µs
├─ Worst:     7.020175ms
├─ Completed: 25.019449ms
├─ Workers:   0=20 1=5 2=17 3=5 4=11 5=13 6=14 7=15
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      860.647µs
├─ Worst:     5.968432ms
├─ Completed: 26.490455ms
├─ Workers:   0=24 1=17 2=9 3=11 4=13 5=1 6=10 7=15
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      877.031µs
├─ Worst:     9.33377ms
├─ Completed: 32.515001ms
├─ Workers:   0=17 1=19 2=7 3=11 4=9 5=8 6=22 7=7
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.269783ms
├─ Worst:     9.26761ms
├─ Completed: 35.132964ms
├─ Workers:   0=14 1=11 2=17 3=9 4=14 5=14 6=10 7=11
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.158716ms
├─ Worst:     8.055584ms
├─ Completed: 30.871395ms
├─ Workers:   0=15 1=12 2=12 3=8 4=14 5=13 6=15 7=11
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      24.680689ms
├─ Worst:     165.42283ms
├─ Completed: 612.161763ms
├─ Workers:   0=10 1=17 2=11 3=10 4=15 5=10 6=16 7=11
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.212476ms
├─ Worst:     5.262678ms
├─ Completed: 33.128504ms
├─ Workers:   0=9 1=17 2=12 3=8 4=14 5=11 6=14 7=15
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      739.333µs
├─ Worst:     3.894788ms
├─ Completed: 29.582973ms
├─ Workers:   0=19 1=10 2=15 3=13 4=15 5=10 6=9 7=9
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      24.941412ms
├─ Worst:     242.579288ms
├─ Completed: 1.08772821s
├─ Workers:   0=6 1=2 2=13 3=41 4=2 5=24 6=8 7=4
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      800.306µs
├─ Worst:     4.46126ms
├─ Completed: 20.188832ms
├─ Workers:   0=1 1=17 2=26 3=21 4=10 5=18 7=7
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      615.497µs
├─ Worst:     4.018834ms
├─ Completed: 19.826617ms
├─ Workers:   0=9 1=12 2=14 3=23 4=12 5=16 6=6 7=8
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      26.869696ms
├─ Worst:     167.741423ms
├─ Completed: 686.571454ms
├─ Workers:   0=12 1=18 2=12 3=4 4=16 5=11 6=15 7=12
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      21.489772ms
├─ Worst:     116.417619ms
├─ Completed: 571.386129ms
├─ Workers:   0=21 1=8 2=20 3=2 4=11 5=14 6=11 7=13
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.217404ms
├─ Worst:     6.84391ms
├─ Completed: 37.849817ms
├─ Workers:   0=17 1=2 2=18 3=10 4=13 5=7 6=15 7=18
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      132.353204ms
├─ Worst:     1.097891209s
├─ Completed: 4.994955715s
├─ Workers:   0=18 1=29 2=2 3=16 4=8 6=22 7=5
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.097974ms
├─ Worst:     5.776873ms
├─ Completed: 33.515168ms
├─ Workers:   0=23 1=6 2=15 3=6 4=15 5=15 6=6 7=14
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      60.713247ms
├─ Worst:     260.242886ms
├─ Completed: 1.140897042s
├─ Workers:   0=14 1=14 2=13 3=8 4=13 5=12 6=14 7=12
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      724.932µs
├─ Worst:     3.285839ms
├─ Completed: 16.621649ms
├─ Workers:   0=13 1=16 2=12 3=12 4=14 5=12 6=13 7=8
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      76.258295ms
├─ Worst:     328.130431ms
├─ Completed: 1.756193445s
├─ Workers:   0=6 1=18 2=10 3=6 4=14 5=13 6=19 7=14
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      634.165µs
├─ Worst:     3.754245ms
├─ Completed: 16.999817ms
├─ Workers:   0=16 1=14 2=15 3=10 4=15 5=7 6=9 7=14
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      69.294945ms
├─ Worst:     434.513505ms
├─ Completed: 1.95852729s
├─ Workers:   0=16 1=4 2=16 3=23 4=9 5=24 6=5 7=3
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.334571ms
├─ Worst:     8.427716ms
├─ Completed: 35.619327ms
├─ Workers:   0=1 1=12 2=15 3=36 4=9 5=11 6=8 7=8
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      79.557365ms
├─ Worst:     817.375594ms
├─ Completed: 3.220059015s
├─ Workers:   0=1 1=15 2=20 3=30 4=5 5=22 6=3 7=4
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.263995ms
├─ Worst:     5.527136ms
├─ Completed: 26.24843ms
├─ Workers:   0=13 1=14 2=16 3=6 4=16 5=13 6=9 7=13
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      19.327194ms
├─ Worst:     312.712275ms
├─ Completed: 313.873614ms
├─ Workers:   0=93 1=61 2=67 3=40 4=62 5=48 6=70 7=59
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      16.005371ms
├─ Worst:     250.014248ms
├─ Completed: 251.265603ms
├─ Workers:   0=59 1=62 2=63 3=75 4=61 5=69 6=61 7=50
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.297109ms
├─ Worst:     65.298876ms
├─ Completed: 237.708511ms
├─ Workers:   0=47 1=80 2=79 3=67 4=44 5=76 6=46 7=61
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.180094ms
├─ Worst:     70.443706ms
├─ Completed: 235.747156ms
├─ Workers:   0=88 1=55 2=63 3=60 4=81 5=31 6=67 7=55
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.207245ms
├─ Worst:     7.787722ms
├─ Completed: 1.77401977s
├─ Workers:   0=48 1=65 2=72 3=85 4=55 5=92 6=42 7=41
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.073643ms
├─ Worst:     7.070361ms
├─ Completed: 1.766599211s
├─ Workers:   0=73 1=63 2=77 3=50 4=60 5=49 6=69 7=59
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      858.574µs
├─ Worst:     11.828358ms
├─ Completed: 26.099146ms
├─ Workers:   0=14 1=13 2=16 3=14 4=14 5=9 6=11 7=9
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      530.94µs
├─ Worst:     4.739139ms
├─ Completed: 13.495949ms
├─ Workers:   0=14 1=12 2=11 3=15 4=15 5=6 6=14 7=13
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      540.935µs
├─ Worst:     22.01999ms
├─ Completed: 38.670312ms
├─ Workers:   0=22 1=14 2=7 3=9 4=14 5=4 6=14 7=16
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      594.927µs
├─ Worst:     20.318408ms
├─ Completed: 30.964735ms
├─ Workers:   0=12 1=15 2=11 3=15 4=16 5=9 6=14 7=8
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      463.008µs
├─ Worst:     19.902561ms
├─ Completed: 23.996418ms
├─ Workers:   0=14 1=3 2=18 3=17 4=3 5=36 6=9
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      461.565µs
├─ Worst:     21.775182ms
├─ Completed: 26.68001ms
├─ Workers:   0=1 1=21 2=16 3=21 4=12 5=20 6=1 7=8
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      433.954µs
├─ Worst:     20.010473ms
├─ Completed: 25.666443ms
├─ Workers:   0=11 1=12 2=15 3=16 4=12 5=16 6=6 7=12
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      432.241µs
├─ Worst:     4.759669ms
├─ Completed: 14.49168ms
├─ Workers:   0=11 1=14 2=12 3=17 4=8 5=14 6=10 7=14
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      401.063µs
├─ Worst:     9.742326ms
├─ Completed: 17.318017ms
├─ Workers:   0=13 1=15 2=14 3=7 4=7 5=15 6=13 7=16
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      439.692µs
├─ Worst:     4.939961ms
├─ Completed: 15.364274ms
├─ Workers:   0=11 1=18 2=22 3=6 4=5 5=11 6=16 7=11
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      53.027439ms
├─ Worst:     2.621424079s
├─ Completed: 6.589172151s
├─ Workers:   0=13 1=13 2=10 3=14 4=13 5=11 6=11 7=15
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      33.328104ms
├─ Worst:     4.940282986s
├─ Completed: 14.422529377s
├─ Workers:   0=23 1=5 2=18 3=10 4=23 6=16 7=5
└─ Errors:    0
```

---------------------------------------------------
Completed!
