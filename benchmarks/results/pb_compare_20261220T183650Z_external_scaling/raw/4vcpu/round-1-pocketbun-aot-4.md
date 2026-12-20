# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-4vcpu-pocketbun-aot-4
- timestamp: 2026-12-20T17:28:19.835Z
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
┌─ Best:      800.781µs
├─ Worst:     9.662291ms
├─ Completed: 14.35536ms
├─ Workers:   0=12 1=15 2=23
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      877.816µs
├─ Worst:     9.772306ms
├─ Completed: 15.417183ms
├─ Workers:   0=9 1=17 2=19 3=5
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      806.599µs
├─ Worst:     3.451656ms
├─ Completed: 9.585286ms
├─ Workers:   0=5 1=7 2=6 3=7
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      918.548µs
├─ Worst:     3.125388ms
├─ Completed: 7.799308ms
├─ Workers:   0=6 1=7 2=5 3=7
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      108.310603ms
├─ Worst:     2.402853723s
├─ Completed: 4.042249212s
├─ Workers:   0=51 1=47 2=98 3=54
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      175.377058ms
├─ Worst:     2.880879552s
├─ Completed: 4.058784741s
├─ Workers:   0=56 1=82 2=30 3=82
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      6.266098ms
├─ Worst:     380.288974ms
├─ Completed: 435.327129ms
├─ Workers:   0=1388 1=1280 2=1412 3=920
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      4.320871ms
├─ Worst:     369.121575ms
├─ Completed: 574.305086ms
├─ Workers:   0=1370 1=1259 2=1377 3=994
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      7.835862ms
├─ Worst:     287.465107ms
├─ Completed: 1.010324614s
├─ Workers:   0=3082 1=3356 2=2889 3=3173
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.51312ms
├─ Worst:     497.310601ms
├─ Completed: 1.367151629s
├─ Workers:   0=2364 1=3442 2=3523 3=3171
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      2.909434ms
├─ Worst:     533.733937ms
├─ Completed: 1.931420173s
├─ Workers:   0=4254 1=7069 2=7199 3=6478
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.717075ms
├─ Worst:     654.837739ms
├─ Completed: 2.690592641s
├─ Workers:   0=5432 1=5534 2=6867 3=7167
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      1.545739ms
├─ Worst:     722.030954ms
├─ Completed: 3.905113747s
├─ Workers:   0=14019 1=13305 2=8542 3=14134
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      2.40022ms
├─ Worst:     685.964713ms
├─ Completed: 5.380941837s
├─ Workers:   0=14462 1=13745 2=10668 3=11125
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      227.551298ms
├─ Worst:     4.003725975s
├─ Completed: 4.003922159s
├─ Workers:   0=73 1=72 2=34 3=71
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      66.697352ms
├─ Worst:     318.422046ms
├─ Completed: 4.032532408s
├─ Workers:   0=68 1=62 2=66 3=54
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      33.545802ms
├─ Worst:     85.741106ms
├─ Completed: 88.046712ms
├─ Workers:   0=227 1=251 2=260 3=262
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.269784ms
├─ Worst:     24.586455ms
├─ Completed: 85.285508ms
├─ Workers:   0=195 1=279 2=257 3=269
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/xe9on04yank3dn1`]
```
┌─ Best:      1.022681ms
├─ Worst:     33.644699ms
├─ Completed: 88.809902ms
├─ Workers:   0=247 1=253 2=260 3=240
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/xe9on04yank3dn1`]
```
┌─ Best:      45.461853ms
├─ Worst:     87.731235ms
├─ Completed: 89.88997ms
├─ Workers:   0=256 1=222 2=246 3=276
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      791.653µs
├─ Worst:     3.763695ms
├─ Completed: 1.086984951s
├─ Workers:   0=236 1=312 2=295 3=157
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      29.812773ms
├─ Worst:     143.57524ms
├─ Completed: 145.733884ms
├─ Workers:   0=237 1=245 2=251 3=267
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      36.76219ms
├─ Worst:     128.527156ms
├─ Completed: 130.896488ms
├─ Workers:   0=271 1=193 2=287 3=249
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      45.891121ms
├─ Worst:     150.38729ms
├─ Completed: 153.002973ms
├─ Workers:   0=264 1=200 2=286 3=250
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      933.677µs
├─ Worst:     10.298915ms
├─ Completed: 46.066867ms
├─ Workers:   0=22 1=25 2=26 3=27
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.575715ms
├─ Worst:     10.84576ms
├─ Completed: 55.305234ms
├─ Workers:   0=7 1=38 2=29 3=26
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      2.067196ms
├─ Worst:     13.573232ms
├─ Completed: 62.021879ms
├─ Workers:   0=16 1=33 2=21 3=30
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.615386ms
├─ Worst:     18.808333ms
├─ Completed: 76.024347ms
├─ Workers:   0=17 1=33 2=26 3=24
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.879694ms
├─ Worst:     7.524804ms
├─ Completed: 36.526574ms
├─ Workers:   0=19 1=29 2=29 3=23
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.402122ms
├─ Worst:     44.221053ms
├─ Completed: 102.676425ms
├─ Workers:   0=13 1=25 2=34 3=28
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.010684ms
├─ Worst:     7.833939ms
├─ Completed: 32.36467ms
├─ Workers:   0=19 1=28 2=27 3=26
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.031234ms
├─ Worst:     8.134242ms
├─ Completed: 31.740699ms
├─ Workers:   0=17 1=30 2=28 3=25
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.949178ms
├─ Worst:     41.237015ms
├─ Completed: 98.901314ms
├─ Workers:   0=17 1=27 2=31 3=25
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.02195ms
├─ Worst:     7.13113ms
├─ Completed: 31.13765ms
├─ Workers:   0=14 1=30 2=28 3=28
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      815.159µs
├─ Worst:     5.382263ms
├─ Completed: 25.572661ms
├─ Workers:   0=16 1=24 2=35 3=25
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      3.117219ms
├─ Worst:     45.86273ms
├─ Completed: 124.234755ms
├─ Workers:   0=47 2=14 3=39
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      2.259326ms
├─ Worst:     41.654544ms
├─ Completed: 168.028334ms
├─ Workers:   0=82 1=7 2=7 3=4
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.440482ms
├─ Worst:     6.773702ms
├─ Completed: 34.536615ms
├─ Workers:   0=22 1=24 2=25 3=29
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      12.064518ms
├─ Worst:     113.727185ms
├─ Completed: 589.481769ms
├─ Workers:   0=7 1=38 2=28 3=27
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.073528ms
├─ Worst:     6.854753ms
├─ Completed: 35.708721ms
├─ Workers:   0=18 1=33 2=21 3=28
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      4.279853ms
├─ Worst:     59.670414ms
├─ Completed: 228.609621ms
├─ Workers:   0=17 1=33 2=27 3=23
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.278118ms
├─ Worst:     6.491205ms
├─ Completed: 29.743989ms
├─ Workers:   0=15 1=28 2=30 3=27
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      7.089327ms
├─ Worst:     75.492967ms
├─ Completed: 333.340093ms
├─ Workers:   0=18 1=24 2=33 3=25
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.206849ms
├─ Worst:     7.164762ms
├─ Completed: 30.664286ms
├─ Workers:   0=18 1=28 2=28 3=26
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      6.161859ms
├─ Worst:     61.501935ms
├─ Completed: 259.215389ms
├─ Workers:   0=19 1=32 2=25 3=24
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.446ms
├─ Worst:     13.336574ms
├─ Completed: 75.718025ms
├─ Workers:   0=15 1=26 2=34 3=25
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      6.647531ms
├─ Worst:     72.908902ms
├─ Completed: 330.580122ms
├─ Workers:   0=13 1=32 2=27 3=28
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.507573ms
├─ Worst:     11.525365ms
├─ Completed: 56.637161ms
├─ Workers:   0=19 1=17 2=37 3=27
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      841.628µs
├─ Worst:     4.015442ms
├─ Completed: 1.072961049s
├─ Workers:   0=261 1=252 2=236 3=251
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      31.125022ms
├─ Worst:     150.146277ms
├─ Completed: 152.234756ms
├─ Workers:   0=252 1=245 2=247 3=256
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      40.691262ms
├─ Worst:     131.613187ms
├─ Completed: 134.68645ms
├─ Workers:   0=270 1=282 2=269 3=179
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      36.399403ms
├─ Worst:     158.578668ms
├─ Completed: 161.353542ms
├─ Workers:   0=272 1=281 2=269 3=178
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.813664ms
├─ Worst:     10.545878ms
├─ Completed: 51.147194ms
├─ Workers:   0=31 1=27 2=24 3=18
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.84433ms
├─ Worst:     14.997469ms
├─ Completed: 60.835479ms
├─ Workers:   0=24 1=31 2=35 3=10
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.244005ms
├─ Worst:     18.524816ms
├─ Completed: 63.755141ms
├─ Workers:   0=24 1=23 2=20 3=33
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.60539ms
├─ Worst:     18.987052ms
├─ Completed: 74.317773ms
├─ Workers:   0=21 1=24 2=20 3=35
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.729707ms
├─ Worst:     10.410784ms
├─ Completed: 53.327012ms
├─ Workers:   0=24 1=21 2=20 3=35
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      6.208018ms
├─ Worst:     72.969623ms
├─ Completed: 208.153474ms
├─ Workers:   0=27 1=27 2=22 3=24
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      944.955µs
├─ Worst:     10.135449ms
├─ Completed: 36.72326ms
├─ Workers:   0=28 1=29 2=27 3=16
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.232638ms
├─ Worst:     9.482494ms
├─ Completed: 36.384349ms
├─ Workers:   0=29 1=29 2=28 3=14
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      4.726425ms
├─ Worst:     65.740133ms
├─ Completed: 210.087449ms
├─ Workers:   0=30 1=29 2=25 3=16
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      978.175µs
├─ Worst:     9.957131ms
├─ Completed: 39.348698ms
├─ Workers:   0=29 1=29 2=26 3=16
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      932.746µs
├─ Worst:     9.35966ms
├─ Completed: 36.002644ms
├─ Workers:   0=29 1=29 2=26 3=16
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      7.348669ms
├─ Worst:     70.486279ms
├─ Completed: 325.705335ms
├─ Workers:   0=8 1=24 2=39 3=29
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      5.241111ms
├─ Worst:     71.770144ms
├─ Completed: 307.868534ms
├─ Workers:   0=7 1=6 2=23 3=64
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.251196ms
├─ Worst:     7.118721ms
├─ Completed: 32.871904ms
├─ Workers:   0=30 1=29 2=23 3=18
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      51.079944ms
├─ Worst:     322.012949ms
├─ Completed: 1.441573045s
├─ Workers:   0=24 1=28 2=34 3=14
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.231005ms
├─ Worst:     11.434408ms
├─ Completed: 44.68318ms
├─ Workers:   0=23 1=24 2=19 3=34
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      11.374928ms
├─ Worst:     138.16847ms
├─ Completed: 604.864559ms
├─ Workers:   0=20 1=23 2=21 3=36
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.181141ms
├─ Worst:     10.800592ms
├─ Completed: 42.027386ms
├─ Workers:   0=26 1=22 2=18 3=34
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      27.009919ms
├─ Worst:     154.544527ms
├─ Completed: 768.659563ms
├─ Workers:   0=25 1=28 2=24 3=23
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.224987ms
├─ Worst:     10.081638ms
├─ Completed: 38.106136ms
├─ Workers:   0=28 1=27 2=29 3=16
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      18.458696ms
├─ Worst:     116.985798ms
├─ Completed: 541.420627ms
├─ Workers:   0=34 1=27 2=25 3=14
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.387741ms
├─ Worst:     14.079395ms
├─ Completed: 70.719991ms
├─ Workers:   0=27 1=29 2=28 3=16
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      25.558589ms
├─ Worst:     155.305043ms
├─ Completed: 814.751074ms
├─ Workers:   0=30 1=30 2=25 3=15
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.806093ms
├─ Worst:     12.430269ms
├─ Completed: 64.273672ms
├─ Workers:   0=28 1=30 2=25 3=17
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      792.305µs
├─ Worst:     8.789029ms
├─ Completed: 1.135702733s
├─ Workers:   0=225 1=238 2=255 3=282
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.221056ms
├─ Worst:     151.789162ms
├─ Completed: 154.244493ms
├─ Workers:   0=221 1=245 2=255 3=279
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      36.209757ms
├─ Worst:     139.161177ms
├─ Completed: 142.118075ms
├─ Workers:   0=291 1=266 2=188 3=255
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      42.475492ms
├─ Worst:     162.521412ms
├─ Completed: 164.727818ms
├─ Workers:   0=292 1=265 2=186 3=257
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      2.032163ms
├─ Worst:     12.180031ms
├─ Completed: 51.846249ms
├─ Workers:   0=18 1=33 2=31 3=18
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      2.100737ms
├─ Worst:     15.189919ms
├─ Completed: 57.564809ms
├─ Workers:   0=14 1=26 2=36 3=24
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.407561ms
├─ Worst:     16.365211ms
├─ Completed: 71.06493ms
├─ Workers:   0=14 1=14 2=42 3=30
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.177996ms
├─ Worst:     23.575811ms
├─ Completed: 94.462323ms
├─ Workers:   0=18 1=22 2=45 3=15
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.113048ms
├─ Worst:     15.6488ms
├─ Completed: 69.401383ms
├─ Workers:   0=25 1=27 2=28 3=20
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      21.373601ms
├─ Worst:     114.046344ms
├─ Completed: 650.504851ms
├─ Workers:   0=26 1=29 2=29 3=16
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      936.702µs
├─ Worst:     7.661209ms
├─ Completed: 38.406628ms
├─ Workers:   0=27 1=30 2=29 3=14
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      985.716µs
├─ Worst:     9.929429ms
├─ Completed: 34.727702ms
├─ Workers:   0=26 1=28 2=28 3=18
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      21.357406ms
├─ Worst:     113.460733ms
├─ Completed: 620.168449ms
├─ Workers:   0=25 1=27 2=28 3=20
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.011404ms
├─ Worst:     10.382011ms
├─ Completed: 38.081528ms
├─ Workers:   0=26 1=28 2=29 3=17
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.262754ms
├─ Worst:     4.921629ms
├─ Completed: 32.107562ms
├─ Workers:   0=29 1=48 2=4 3=19
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      16.076035ms
├─ Worst:     163.928214ms
├─ Completed: 921.060428ms
├─ Workers:   0=50 1=11 3=39
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      15.916003ms
├─ Worst:     133.081241ms
├─ Completed: 834.226806ms
├─ Workers:   0=12 1=5 2=5 3=78
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.103143ms
├─ Worst:     7.36388ms
├─ Completed: 36.175896ms
├─ Workers:   0=18 1=31 2=31 3=20
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      113.052528ms
├─ Worst:     644.204405ms
├─ Completed: 3.204847609s
├─ Workers:   0=13 1=26 2=35 3=26
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.182473ms
├─ Worst:     12.069315ms
├─ Completed: 51.7215ms
├─ Workers:   0=15 1=14 2=43 3=28
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      30.948765ms
├─ Worst:     398.964875ms
├─ Completed: 1.738917425s
├─ Workers:   0=18 1=22 2=44 3=16
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.719682ms
├─ Worst:     8.284829ms
├─ Completed: 40.797613ms
├─ Workers:   0=25 1=28 2=27 3=20
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      43.588691ms
├─ Worst:     400.460508ms
├─ Completed: 1.908294643s
├─ Workers:   0=27 1=27 2=30 3=16
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.030463ms
├─ Worst:     12.59653ms
├─ Completed: 45.721435ms
├─ Workers:   0=25 1=32 2=29 3=14
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      56.01337ms
├─ Worst:     280.119492ms
├─ Completed: 1.687924402s
├─ Workers:   0=28 1=27 2=27 3=18
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.152868ms
├─ Worst:     12.365411ms
├─ Completed: 49.645881ms
├─ Workers:   0=25 1=28 2=27 3=20
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      68.297749ms
├─ Worst:     383.503226ms
├─ Completed: 1.993835876s
├─ Workers:   0=24 1=28 2=30 3=18
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      932.015µs
├─ Worst:     18.817337ms
├─ Completed: 58.132466ms
├─ Workers:   0=31 1=49 2=1 3=19
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      866.836µs
├─ Worst:     7.979498ms
├─ Completed: 1.187809143s
├─ Workers:   0=229 1=223 2=275 3=273
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      44.2654ms
├─ Worst:     152.568527ms
├─ Completed: 154.803147ms
├─ Workers:   0=232 1=239 2=246 3=283
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.681995ms
├─ Worst:     146.785449ms
├─ Completed: 149.239138ms
├─ Workers:   0=275 1=294 2=195 3=236
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      38.779851ms
├─ Worst:     177.787216ms
├─ Completed: 180.07831ms
├─ Workers:   0=275 1=295 2=194 3=236
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.330757ms
├─ Worst:     15.775933ms
├─ Completed: 49.957922ms
├─ Workers:   0=15 1=24 2=27 3=34
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.209963ms
├─ Worst:     20.282335ms
├─ Completed: 71.135667ms
├─ Workers:   0=18 1=6 2=24 3=52
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.48558ms
├─ Worst:     18.93894ms
├─ Completed: 74.766822ms
├─ Workers:   0=11 1=15 2=61 3=13
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.470516ms
├─ Worst:     28.031568ms
├─ Completed: 100.687748ms
├─ Workers:   0=17 1=26 2=36 3=21
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.858511ms
├─ Worst:     26.482863ms
├─ Completed: 87.01828ms
├─ Workers:   0=17 1=29 2=28 3=26
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      41.245929ms
├─ Worst:     255.479087ms
├─ Completed: 1.223190412s
├─ Workers:   0=18 1=29 2=29 3=24
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.288151ms
├─ Worst:     6.853551ms
├─ Completed: 38.479417ms
├─ Workers:   0=17 1=30 2=27 3=26
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.454042ms
├─ Worst:     7.719397ms
├─ Completed: 39.720469ms
├─ Workers:   0=20 1=29 2=26 3=25
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      31.033094ms
├─ Worst:     210.155491ms
├─ Completed: 1.229271535s
├─ Workers:   0=16 1=29 2=29 3=26
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      985µs
├─ Worst:     9.192433ms
├─ Completed: 37.955066ms
├─ Workers:   0=15 1=30 2=28 3=27
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.114255ms
├─ Worst:     9.865645ms
├─ Completed: 34.690089ms
├─ Workers:   0=18 1=41 2=14 3=27
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      32.274319ms
├─ Worst:     408.328575ms
├─ Completed: 1.995540798s
├─ Workers:   0=38 1=35 3=27
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      38.437921ms
├─ Worst:     302.571594ms
├─ Completed: 2.308770617s
├─ Workers:   0=89 1=3 2=3 3=5
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.541858ms
├─ Worst:     7.35369ms
├─ Completed: 31.413305ms
├─ Workers:   0=17 1=22 2=27 3=34
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      156.509375ms
├─ Worst:     1.65699151s
├─ Completed: 8.624300049s
├─ Workers:   0=16 1=6 2=27 3=51
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      971.1µs
├─ Worst:     11.151617ms
├─ Completed: 56.163637ms
├─ Workers:   0=11 1=17 2=60 3=12
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      58.539586ms
├─ Worst:     836.34222ms
├─ Completed: 2.959876175s
├─ Workers:   0=18 1=26 2=35 3=21
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.004359ms
├─ Worst:     6.713108ms
├─ Completed: 32.416803ms
├─ Workers:   0=17 1=29 2=28 3=26
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      124.401939ms
├─ Worst:     687.931904ms
├─ Completed: 3.499658844s
├─ Workers:   0=17 1=30 2=28 3=25
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.19078ms
├─ Worst:     5.40984ms
├─ Completed: 32.347349ms
├─ Workers:   0=18 1=30 2=26 3=26
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      110.915322ms
├─ Worst:     566.889994ms
├─ Completed: 3.085030974s
├─ Workers:   0=20 1=28 2=27 3=25
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.267646ms
├─ Worst:     19.973264ms
├─ Completed: 90.720967ms
├─ Workers:   0=16 1=30 2=28 3=26
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      132.394178ms
├─ Worst:     673.929753ms
├─ Completed: 3.738510297s
├─ Workers:   0=15 1=30 2=28 3=27
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      887.453µs
├─ Worst:     16.478271ms
├─ Completed: 63.785432ms
├─ Workers:   0=19 1=41 2=12 3=28
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      37.958219ms
├─ Worst:     595.080257ms
├─ Completed: 596.417617ms
├─ Workers:   0=170 1=80 2=124 3=126
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      20.578103ms
├─ Worst:     520.705464ms
├─ Completed: 521.887129ms
├─ Workers:   0=90 1=145 2=140 3=125
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      3.177895ms
├─ Worst:     124.042438ms
├─ Completed: 546.983893ms
├─ Workers:   0=102 1=151 2=114 3=133
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      3.686891ms
├─ Worst:     168.020353ms
├─ Completed: 568.05035ms
├─ Workers:   0=169 1=80 2=125 3=126
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      3.162983ms
├─ Worst:     9.053204ms
├─ Completed: 3.452787081s
├─ Workers:   0=79 1=147 2=152 3=122
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.563954ms
├─ Worst:     9.635218ms
├─ Completed: 3.279058709s
├─ Workers:   0=117 1=123 2=120 3=140
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.202757ms
├─ Worst:     13.310381ms
├─ Completed: 33.992522ms
├─ Workers:   0=31 1=18 2=23 3=28
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      562.385µs
├─ Worst:     10.079387ms
├─ Completed: 27.572743ms
├─ Workers:   0=26 1=25 2=24 3=25
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      865.41µs
├─ Worst:     14.566138ms
├─ Completed: 38.219803ms
├─ Workers:   0=58 1=13 2=13 3=16
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      811.4µs
├─ Worst:     7.039539ms
├─ Completed: 32.864626ms
├─ Workers:   0=25 1=25 2=24 3=26
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      740.132µs
├─ Worst:     11.92517ms
├─ Completed: 41.569226ms
├─ Workers:   0=7 1=28 2=25 3=40
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      884.609µs
├─ Worst:     9.454618ms
├─ Completed: 40.446288ms
├─ Workers:   0=7 1=42 2=45 3=6
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      861.154µs
├─ Worst:     10.864155ms
├─ Completed: 34.286021ms
├─ Workers:   0=19 1=26 2=30 3=25
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      973.594µs
├─ Worst:     11.403977ms
├─ Completed: 38.992594ms
├─ Workers:   0=19 1=27 2=28 3=26
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      903.217µs
├─ Worst:     19.780875ms
├─ Completed: 40.749384ms
├─ Workers:   0=23 1=29 2=18 3=30
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      881.214µs
├─ Worst:     12.47093ms
├─ Completed: 38.289458ms
├─ Workers:   0=26 1=25 2=24 3=25
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      63.912272ms
├─ Worst:     2.113808989s
├─ Completed: 7.521539401s
├─ Workers:   0=15 1=44 2=13 3=28
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      63.432561ms
├─ Worst:     6.054148064s
├─ Completed: 17.579888444s
├─ Workers:   0=26 1=21 2=26 3=27
└─ Errors:    0
```

---------------------------------------------------
Completed!
