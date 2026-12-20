# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-8vcpu-pocketbun-jit-6
- timestamp: 2026-12-20T17:35:59.160Z
- tests: create,auth,search,custom,delete
- benchmark source: 76f31672094d015f272fbbcf6b5fe3551299f92b
- server mode: jit
- server workers: 6
- load generator: http://load-generator:19100
- benchmark target host: application-host
- warmup request target/cap: 1000
## Creating organizations (100)
#### Creating 50 organizations [reqs:50, conc:10, rule:`""`]
```
┌─ Best:      433.291µs
├─ Worst:     7.784078ms
├─ Completed: 11.050336ms
├─ Workers:   0=8 1=10 2=16 3=5 4=6 5=5
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      532.501µs
├─ Worst:     8.398471ms
├─ Completed: 12.143067ms
├─ Workers:   0=10 1=7 2=12 3=5 4=8 5=8
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      424.248µs
├─ Worst:     3.038585ms
├─ Completed: 6.970865ms
├─ Workers:   0=5 1=4 2=5 3=2 4=4 5=5
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      577.297µs
├─ Worst:     3.005216ms
├─ Completed: 7.593431ms
├─ Workers:   0=5 1=4 2=6 3=4 4=3 5=3
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      129.862093ms
├─ Worst:     986.95014ms
├─ Completed: 1.98492184s
├─ Workers:   0=39 1=50 2=30 3=38 4=41 5=52
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      104.185981ms
├─ Worst:     1.005627857s
├─ Completed: 1.973922272s
├─ Workers:   0=34 1=48 2=45 3=33 4=47 5=43
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      1.75027ms
├─ Worst:     262.751947ms
├─ Completed: 374.722324ms
├─ Workers:   0=849 1=839 2=955 3=845 4=877 5=635
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      478.678µs
├─ Worst:     314.453159ms
├─ Completed: 365.787208ms
├─ Workers:   0=837 1=910 2=829 3=864 4=832 5=728
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      2.777364ms
├─ Worst:     440.16173ms
├─ Completed: 681.52032ms
├─ Workers:   0=2027 1=1995 2=2308 3=2072 4=2048 5=2050
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      407.542µs
├─ Worst:     400.796417ms
├─ Completed: 779.459673ms
├─ Workers:   0=2330 1=2065 2=2208 3=1638 4=2046 5=2213
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      438.578µs
├─ Worst:     717.76858ms
├─ Completed: 1.425267429s
├─ Workers:   0=3952 1=4080 2=4028 3=4170 4=4320 5=4450
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      5.952525ms
├─ Worst:     254.953409ms
├─ Completed: 2.108455484s
├─ Workers:   0=4080 1=4009 2=4453 3=3981 4=4247 5=4230
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      1.517911ms
├─ Worst:     957.07069ms
├─ Completed: 2.559716914s
├─ Workers:   0=7960 1=7699 2=8791 3=8306 4=8694 5=8550
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      377.466µs
├─ Worst:     959.448984ms
├─ Completed: 2.672584029s
├─ Workers:   0=6576 1=8520 2=10296 3=8660 4=9310 5=6638
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      265.370282ms
├─ Worst:     2.033722613s
├─ Completed: 2.033989904s
├─ Workers:   0=62 1=50 2=39 3=31 4=37 5=31
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      60.579393ms
├─ Worst:     131.175497ms
├─ Completed: 2.010561089s
├─ Workers:   0=53 1=41 2=45 3=28 4=36 5=47
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      30.849107ms
├─ Worst:     59.398429ms
├─ Completed: 61.260506ms
├─ Workers:   0=152 1=158 2=177 3=173 4=174 5=166
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.218191ms
├─ Worst:     13.288839ms
├─ Completed: 74.795045ms
├─ Workers:   0=151 1=158 2=143 3=178 4=181 5=189
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/xlm0uh6mutyolna`]
```
┌─ Best:      1.228485ms
├─ Worst:     13.488519ms
├─ Completed: 67.596767ms
├─ Workers:   0=179 1=182 2=184 3=141 4=164 5=150
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/xlm0uh6mutyolna`]
```
┌─ Best:      32.364483ms
├─ Worst:     61.856892ms
├─ Completed: 63.899722ms
├─ Workers:   0=173 1=162 2=192 3=142 4=164 5=167
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      386.551µs
├─ Worst:     5.297751ms
├─ Completed: 678.69913ms
├─ Workers:   0=151 1=143 2=190 3=172 4=164 5=180
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      29.755053ms
├─ Worst:     104.437709ms
├─ Completed: 105.727137ms
├─ Workers:   0=147 1=155 2=180 3=173 4=175 5=170
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      40.108833ms
├─ Worst:     99.587609ms
├─ Completed: 101.228858ms
├─ Workers:   0=156 1=167 2=169 3=167 4=169 5=172
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      34.895877ms
├─ Worst:     262.776525ms
├─ Completed: 264.651551ms
├─ Workers:   0=156 1=172 2=172 3=171 4=163 5=166
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.389228ms
├─ Worst:     8.596648ms
├─ Completed: 48.607923ms
├─ Workers:   0=13 1=23 2=17 3=20 4=10 5=17
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      937.961µs
├─ Worst:     7.182563ms
├─ Completed: 23.562777ms
├─ Workers:   0=31 1=3 2=19 3=7 4=14 5=26
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      983.237µs
├─ Worst:     6.297703ms
├─ Completed: 27.134816ms
├─ Workers:   0=16 1=10 2=25 3=6 4=28 5=15
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.306503ms
├─ Worst:     6.250983ms
├─ Completed: 28.73485ms
├─ Workers:   0=18 1=16 2=20 3=17 4=9 5=20
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.891031ms
├─ Worst:     6.1885ms
├─ Completed: 40.84039ms
├─ Workers:   0=21 1=15 2=19 3=15 4=11 5=19
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.772213ms
├─ Worst:     15.283487ms
├─ Completed: 48.087272ms
├─ Workers:   0=14 1=13 2=23 3=18 4=11 5=21
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      609.776µs
├─ Worst:     2.62891ms
├─ Completed: 10.922834ms
├─ Workers:   0=18 1=17 2=21 3=15 4=8 5=21
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      630.629µs
├─ Worst:     3.701884ms
├─ Completed: 16.295087ms
├─ Workers:   0=17 1=16 2=21 3=16 4=10 5=20
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.375868ms
├─ Worst:     13.565306ms
├─ Completed: 45.305522ms
├─ Workers:   0=18 1=18 2=19 3=18 4=14 5=13
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      681.284µs
├─ Worst:     3.717146ms
├─ Completed: 15.913083ms
├─ Workers:   0=9 1=36 2=7 3=27 4=15 5=6
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      695.796µs
├─ Worst:     3.392518ms
├─ Completed: 16.051861ms
├─ Workers:   0=6 1=11 2=11 3=21 4=42 5=9
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.500815ms
├─ Worst:     19.625911ms
├─ Completed: 80.204764ms
├─ Workers:   0=11 1=15 2=12 3=13 4=33 5=16
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.601426ms
├─ Worst:     12.833194ms
├─ Completed: 41.33838ms
├─ Workers:   0=17 1=20 2=16 3=17 4=10 5=20
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      928.185µs
├─ Worst:     3.125337ms
├─ Completed: 15.967204ms
├─ Workers:   0=21 1=12 2=19 3=16 4=14 5=18
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      10.565277ms
├─ Worst:     77.197405ms
├─ Completed: 416.977291ms
├─ Workers:   0=22 1=3 2=25 3=1 4=29 5=20
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.584722ms
├─ Worst:     5.721058ms
├─ Completed: 26.243106ms
├─ Workers:   0=21 1=16 2=18 3=16 4=10 5=19
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      3.873842ms
├─ Worst:     24.926929ms
├─ Completed: 106.254309ms
├─ Workers:   0=18 1=16 2=21 3=13 4=11 5=21
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.027203ms
├─ Worst:     4.043997ms
├─ Completed: 24.775099ms
├─ Workers:   0=19 1=11 2=21 3=20 4=9 5=20
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      6.093647ms
├─ Worst:     42.027816ms
├─ Completed: 191.684345ms
├─ Workers:   0=16 1=18 2=21 3=14 4=10 5=21
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.019423ms
├─ Worst:     5.768819ms
├─ Completed: 24.623943ms
├─ Workers:   0=17 1=15 2=22 3=16 4=9 5=21
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      4.825812ms
├─ Worst:     24.374327ms
├─ Completed: 124.826948ms
├─ Workers:   0=16 1=14 2=21 3=17 4=12 5=20
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.39098ms
├─ Worst:     6.632807ms
├─ Completed: 35.919326ms
├─ Workers:   0=18 1=29 2=14 3=20 4=12 5=7
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      5.83628ms
├─ Worst:     75.942068ms
├─ Completed: 309.980168ms
├─ Workers:   0=2 1=19 2=3 3=31 4=41 5=4
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.121505ms
├─ Worst:     6.421018ms
├─ Completed: 34.444069ms
├─ Workers:   0=6 1=20 2=11 3=11 4=40 5=12
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      516.737µs
├─ Worst:     4.141203ms
├─ Completed: 758.447349ms
├─ Workers:   0=188 1=146 2=203 3=148 4=125 5=190
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      42.391642ms
├─ Worst:     263.781374ms
├─ Completed: 265.629431ms
├─ Workers:   0=159 1=158 2=172 3=156 4=182 5=173
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.002365ms
├─ Worst:     90.686895ms
├─ Completed: 92.533099ms
├─ Workers:   0=151 1=145 2=179 3=181 4=179 5=165
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.566083ms
├─ Worst:     260.688708ms
├─ Completed: 262.989165ms
├─ Workers:   0=152 1=145 2=182 3=180 4=182 5=159
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      882.346µs
├─ Worst:     4.946403ms
├─ Completed: 19.63772ms
├─ Workers:   0=14 1=20 2=16 3=17 4=22 5=11
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      801.214µs
├─ Worst:     4.73828ms
├─ Completed: 21.533979ms
├─ Workers:   0=24 1=22 2=23 3=2 4=6 5=23
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      909.698µs
├─ Worst:     6.684205ms
├─ Completed: 31.46413ms
├─ Workers:   0=24 1=21 2=9 3=5 4=10 5=31
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.16419ms
├─ Worst:     7.612719ms
├─ Completed: 30.239071ms
├─ Workers:   0=15 1=21 2=19 3=9 4=17 5=19
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.146603ms
├─ Worst:     4.947315ms
├─ Completed: 28.486206ms
├─ Workers:   0=18 1=11 2=18 3=9 4=22 5=22
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.357422ms
├─ Worst:     34.425583ms
├─ Completed: 100.071928ms
├─ Workers:   0=17 1=8 2=23 3=21 4=23 5=8
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.35335ms
├─ Worst:     4.58631ms
├─ Completed: 26.910725ms
├─ Workers:   0=14 1=16 2=20 3=15 4=17 5=18
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      630.329µs
├─ Worst:     5.449441ms
├─ Completed: 24.938684ms
├─ Workers:   0=16 1=8 2=21 3=30 4=14 5=11
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.27669ms
├─ Worst:     43.634291ms
├─ Completed: 185.10716ms
├─ Workers:   0=16 1=10 2=12 3=34 4=13 5=15
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      712.012µs
├─ Worst:     4.150153ms
├─ Completed: 19.209803ms
├─ Workers:   0=2 1=32 2=18 3=22 4=20 5=6
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      652.653µs
├─ Worst:     2.992038ms
├─ Completed: 16.410565ms
├─ Workers:   0=18 1=7 2=21 3=20 4=18 5=16
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      7.585599ms
├─ Worst:     41.928962ms
├─ Completed: 185.383478ms
├─ Workers:   0=18 1=15 2=14 3=11 4=21 5=21
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      3.956291ms
├─ Worst:     29.98003ms
├─ Completed: 144.223193ms
├─ Workers:   0=13 1=20 2=17 3=14 4=20 5=16
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      744.382µs
├─ Worst:     3.500133ms
├─ Completed: 15.757411ms
├─ Workers:   0=19 1=16 2=26 3=8 4=13 5=18
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      27.236085ms
├─ Worst:     252.728252ms
├─ Completed: 1.105056778s
├─ Workers:   0=28 1=27 2=5 3=1 4=5 5=34
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      576.108µs
├─ Worst:     10.356885ms
├─ Completed: 23.824075ms
├─ Workers:   0=17 1=20 2=18 3=9 4=18 5=18
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      9.37192ms
├─ Worst:     63.067249ms
├─ Completed: 275.445588ms
├─ Workers:   0=14 1=19 2=17 3=10 4=16 5=24
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.366456ms
├─ Worst:     5.133394ms
├─ Completed: 34.048841ms
├─ Workers:   0=24 1=5 2=22 3=12 4=28 5=9
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      16.157483ms
├─ Worst:     112.863164ms
├─ Completed: 496.077452ms
├─ Workers:   0=11 1=15 2=20 3=17 4=18 5=19
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      656.429µs
├─ Worst:     4.011554ms
├─ Completed: 15.381444ms
├─ Workers:   0=15 1=10 2=20 3=24 4=17 5=14
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      10.137904ms
├─ Worst:     91.695333ms
├─ Completed: 462.532151ms
├─ Workers:   0=11 1=11 2=15 3=45 4=5 5=13
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.029547ms
├─ Worst:     7.278858ms
├─ Completed: 38.623862ms
├─ Workers:   0=14 1=18 2=18 3=19 4=24 5=7
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      12.067202ms
├─ Worst:     154.219374ms
├─ Completed: 569.436228ms
├─ Workers:   0=12 1=20 2=23 3=18 4=16 5=11
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.281971ms
├─ Worst:     8.182639ms
├─ Completed: 36.837441ms
├─ Workers:   0=16 1=11 2=11 3=20 4=21 5=21
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      494.355µs
├─ Worst:     3.410388ms
├─ Completed: 733.780696ms
├─ Workers:   0=174 1=153 2=180 3=148 4=166 5=179
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.187729ms
├─ Worst:     260.208412ms
├─ Completed: 261.431024ms
├─ Workers:   0=164 1=178 2=177 3=126 4=174 5=181
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      39.677992ms
├─ Worst:     275.821676ms
├─ Completed: 277.252291ms
├─ Workers:   0=140 1=159 2=178 3=174 4=162 5=187
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      42.688236ms
├─ Worst:     266.682084ms
├─ Completed: 270.583142ms
├─ Workers:   0=140 1=171 2=173 3=162 4=168 5=186
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      877.162µs
├─ Worst:     5.156989ms
├─ Completed: 22.103973ms
├─ Workers:   0=20 1=28 2=12 3=12 4=16 5=12
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      818.523µs
├─ Worst:     7.755865ms
├─ Completed: 23.870495ms
├─ Workers:   0=27 2=20 3=16 4=25 5=12
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      924.553µs
├─ Worst:     7.997149ms
├─ Completed: 28.670557ms
├─ Workers:   0=24 1=2 2=31 3=17 4=18 5=8
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.154861ms
├─ Worst:     8.358965ms
├─ Completed: 28.914934ms
├─ Workers:   0=16 1=8 2=18 3=19 4=22 5=17
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      854.327µs
├─ Worst:     6.875358ms
├─ Completed: 24.156256ms
├─ Workers:   0=17 1=8 2=26 3=16 4=24 5=9
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      14.008215ms
├─ Worst:     116.473293ms
├─ Completed: 410.116691ms
├─ Workers:   0=13 1=10 2=22 3=18 4=20 5=17
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      755.928µs
├─ Worst:     4.482083ms
├─ Completed: 16.462744ms
├─ Workers:   0=17 1=14 2=18 3=21 4=9 5=21
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      819.624µs
├─ Worst:     3.439282ms
├─ Completed: 16.781724ms
├─ Workers:   0=17 1=20 2=2 3=19 4=8 5=34
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      14.185833ms
├─ Worst:     131.197547ms
├─ Completed: 619.721299ms
├─ Workers:   0=5 1=28 2=13 3=8 4=14 5=32
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.26161ms
├─ Worst:     4.578228ms
├─ Completed: 26.330851ms
├─ Workers:   0=9 1=47 2=8 3=13 4=12 5=11
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      803.691µs
├─ Worst:     5.17668ms
├─ Completed: 27.174011ms
├─ Workers:   0=18 1=18 2=12 3=15 4=12 5=25
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.682676ms
├─ Worst:     114.28024ms
├─ Completed: 452.010219ms
├─ Workers:   0=16 1=14 2=28 3=19 4=13 5=10
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      11.833489ms
├─ Worst:     95.720928ms
├─ Completed: 420.342787ms
├─ Workers:   0=14 1=14 2=15 3=15 4=32 5=10
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.85911ms
├─ Worst:     5.353826ms
├─ Completed: 38.14398ms
├─ Workers:   0=29 1=16 2=21 3=11 4=11 5=12
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      65.985938ms
├─ Worst:     488.480696ms
├─ Completed: 2.06331409s
├─ Workers:   0=25 2=28 3=18 4=20 5=9
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.139006ms
├─ Worst:     5.241797ms
├─ Completed: 27.746935ms
├─ Workers:   0=15 1=6 2=19 3=19 4=26 5=15
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      27.405631ms
├─ Worst:     145.530882ms
├─ Completed: 718.969752ms
├─ Workers:   0=17 1=9 2=21 3=17 4=24 5=12
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.28687ms
├─ Worst:     5.348558ms
├─ Completed: 35.178713ms
├─ Workers:   0=14 1=9 2=26 3=15 4=24 5=12
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      37.570385ms
├─ Worst:     216.798798ms
├─ Completed: 1.066966979s
├─ Workers:   0=15 1=12 2=17 3=23 4=13 5=20
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.152175ms
├─ Worst:     4.140989ms
├─ Completed: 24.799473ms
├─ Workers:   0=20 1=19 2=11 3=17 4=6 5=27
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      35.601699ms
├─ Worst:     278.141231ms
├─ Completed: 1.190145746s
├─ Workers:   0=10 1=9 2=15 3=16 4=17 5=33
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.086787ms
├─ Worst:     9.850131ms
├─ Completed: 50.948531ms
├─ Workers:   1=52 2=5 3=11 4=8 5=24
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      41.308287ms
├─ Worst:     431.592846ms
├─ Completed: 1.624500123s
├─ Workers:   0=17 1=30 2=9 3=13 4=12 5=19
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      787.246µs
├─ Worst:     4.241982ms
├─ Completed: 19.431027ms
├─ Workers:   0=16 1=19 2=22 3=12 4=14 5=17
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      422.526µs
├─ Worst:     4.623797ms
├─ Completed: 752.815234ms
├─ Workers:   0=169 1=128 2=185 3=172 4=178 5=168
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      39.293551ms
├─ Worst:     273.788361ms
├─ Completed: 275.483545ms
├─ Workers:   0=172 1=145 2=198 3=160 4=185 5=140
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      35.384522ms
├─ Worst:     271.573305ms
├─ Completed: 273.178223ms
├─ Workers:   0=172 1=163 2=186 3=180 4=106 5=193
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.890874ms
├─ Worst:     93.489926ms
├─ Completed: 97.300967ms
├─ Workers:   0=169 1=172 2=181 3=176 4=112 5=190
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      860.346µs
├─ Worst:     6.747266ms
├─ Completed: 21.288334ms
├─ Workers:   0=22 1=19 2=10 3=19 4=12 5=18
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      700.195µs
├─ Worst:     6.083546ms
├─ Completed: 34.261049ms
├─ Workers:   0=10 1=8 2=24 3=4 4=50 5=4
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      976.942µs
├─ Worst:     7.567442ms
├─ Completed: 42.153261ms
├─ Workers:   0=26 1=7 2=17 3=6 4=44
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.196363ms
├─ Worst:     9.022394ms
├─ Completed: 29.898777ms
├─ Workers:   0=21 1=19 2=16 3=20 4=17 5=7
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.174841ms
├─ Worst:     8.557543ms
├─ Completed: 31.856377ms
├─ Workers:   0=15 1=25 2=16 3=20 4=15 5=9
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      25.702935ms
├─ Worst:     142.626087ms
├─ Completed: 682.409488ms
├─ Workers:   0=16 1=20 2=20 3=18 4=13 5=13
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.127027ms
├─ Worst:     4.187409ms
├─ Completed: 24.626232ms
├─ Workers:   0=22 1=20 2=19 3=17 4=14 5=8
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.953704ms
├─ Worst:     4.484456ms
├─ Completed: 26.959018ms
├─ Workers:   0=23 1=18 2=16 3=18 4=14 5=11
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      25.119435ms
├─ Worst:     158.667225ms
├─ Completed: 717.872098ms
├─ Workers:   0=23 1=19 2=21 3=15 4=14 5=8
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.204305ms
├─ Worst:     4.203313ms
├─ Completed: 27.38503ms
├─ Workers:   0=24 1=19 2=16 3=16 4=14 5=11
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.119197ms
├─ Worst:     4.716006ms
├─ Completed: 27.268234ms
├─ Workers:   1=22 2=28 3=36 5=14
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      26.459816ms
├─ Worst:     273.98583ms
├─ Completed: 2.03597489s
├─ Workers:   1=2 2=15 3=5 5=78
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      20.943303ms
├─ Worst:     225.932831ms
├─ Completed: 993.593441ms
├─ Workers:   0=12 1=12 2=10 3=17 4=9 5=40
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.390883ms
├─ Worst:     5.990045ms
├─ Completed: 37.153308ms
├─ Workers:   0=19 1=16 2=15 3=11 4=26 5=13
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      127.372325ms
├─ Worst:     1.390868794s
├─ Completed: 9.606070254s
├─ Workers:   0=14 2=19 4=67
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.297412ms
├─ Worst:     5.98682ms
├─ Completed: 34.53282ms
├─ Workers:   0=26 1=17 2=20 3=17 4=17 5=3
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      47.950265ms
├─ Worst:     435.957863ms
├─ Completed: 1.459205463s
├─ Workers:   0=18 1=21 2=15 3=20 4=15 5=11
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.650814ms
├─ Worst:     5.12452ms
├─ Completed: 37.515453ms
├─ Workers:   0=14 1=25 2=18 3=19 4=14 5=10
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      75.048712ms
├─ Worst:     337.792974ms
├─ Completed: 1.90131957s
├─ Workers:   0=18 1=19 2=21 3=17 4=14 5=11
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      754.897µs
├─ Worst:     3.720711ms
├─ Completed: 16.361902ms
├─ Workers:   0=24 1=19 2=16 3=18 4=15 5=8
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      71.029076ms
├─ Worst:     306.399362ms
├─ Completed: 1.574034885s
├─ Workers:   0=21 1=20 2=18 3=18 4=13 5=10
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.054318ms
├─ Worst:     5.734843ms
├─ Completed: 23.426075ms
├─ Workers:   0=28 1=16 2=20 3=14 4=14 5=8
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      81.143513ms
├─ Worst:     456.297447ms
├─ Completed: 2.342962613s
├─ Workers:   0=8 1=27 2=20 3=25 4=6 5=14
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      690.67µs
├─ Worst:     6.004499ms
├─ Completed: 30.086533ms
├─ Workers:   1=6 2=28 3=20 5=46
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      24.700934ms
├─ Worst:     337.239289ms
├─ Completed: 338.387366ms
├─ Workers:   0=82 1=60 2=73 3=57 4=129 5=99
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      18.605809ms
├─ Worst:     259.590326ms
├─ Completed: 260.777302ms
├─ Workers:   0=99 1=99 2=92 3=91 4=69 5=50
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.054793ms
├─ Worst:     85.836959ms
├─ Completed: 295.047664ms
├─ Workers:   0=54 1=98 2=94 3=83 4=54 5=117
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.082996ms
├─ Worst:     103.192284ms
├─ Completed: 279.078063ms
├─ Workers:   0=90 1=43 2=85 3=60 4=127 5=95
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.106391ms
├─ Worst:     9.229874ms
├─ Completed: 2.00606485s
├─ Workers:   0=86 1=111 2=104 3=103 4=50 5=46
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.343397ms
├─ Worst:     8.725716ms
├─ Completed: 2.089120842s
├─ Workers:   0=82 1=55 2=79 3=67 4=89 5=128
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      683.588µs
├─ Worst:     5.996266ms
├─ Completed: 23.789252ms
├─ Workers:   0=17 1=16 2=17 3=14 4=21 5=15
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      581.055µs
├─ Worst:     5.974834ms
├─ Completed: 21.369269ms
├─ Workers:   0=14 1=17 2=15 3=15 4=17 5=22
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      596.358µs
├─ Worst:     10.175128ms
├─ Completed: 30.217218ms
├─ Workers:   0=12 1=9 2=20 3=12 4=46 5=1
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      484.009µs
├─ Worst:     5.02854ms
├─ Completed: 17.746004ms
├─ Workers:   0=18 1=17 2=23 3=26 4=16
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      499.982µs
├─ Worst:     5.456806ms
├─ Completed: 21.269009ms
├─ Workers:   0=33 1=34 2=9 3=19 4=2 5=3
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      573.394µs
├─ Worst:     8.984034ms
├─ Completed: 26.876831ms
├─ Workers:   0=14 1=13 2=28 3=19 4=10 5=16
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      428.925µs
├─ Worst:     4.883142ms
├─ Completed: 14.835974ms
├─ Workers:   0=6 1=30 2=24 3=19 4=2 5=19
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      425.08µs
├─ Worst:     12.127056ms
├─ Completed: 19.119823ms
├─ Workers:   0=14 1=20 2=14 3=19 4=15 5=18
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      445.27µs
├─ Worst:     10.204632ms
├─ Completed: 16.861543ms
├─ Workers:   0=12 1=17 2=17 3=17 4=17 5=20
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      367.313µs
├─ Worst:     10.072703ms
├─ Completed: 17.727748ms
├─ Workers:   0=8 1=18 2=9 3=11 4=10 5=44
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      50.872323ms
├─ Worst:     2.672257182s
├─ Completed: 6.668719656s
├─ Workers:   0=20 2=18 3=19 4=20 5=23
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      11.818131ms
├─ Worst:     4.649395937s
├─ Completed: 14.793018013s
├─ Workers:   0=28 1=2 2=18 3=3 4=27 5=22
└─ Errors:    0
```

---------------------------------------------------
Completed!
