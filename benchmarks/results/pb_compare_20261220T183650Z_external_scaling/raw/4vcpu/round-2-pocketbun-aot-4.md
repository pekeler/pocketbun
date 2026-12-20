# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-4vcpu-pocketbun-aot-4
- timestamp: 2026-12-20T18:21:10.411Z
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
┌─ Best:      976.36µs
├─ Worst:     5.789803ms
├─ Completed: 12.806813ms
├─ Workers:   0=14 1=13 2=13 3=10
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.135211ms
├─ Worst:     5.625044ms
├─ Completed: 16.643894ms
├─ Workers:   0=1 1=29 2=15 3=5
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      912.785µs
├─ Worst:     4.220508ms
├─ Completed: 10.598126ms
├─ Workers:   0=3 1=17 2=4 3=1
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      956.932µs
├─ Worst:     6.788757ms
├─ Completed: 10.326056ms
├─ Workers:   0=5 1=9 2=5 3=6
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      132.242523ms
├─ Worst:     2.364989917s
├─ Completed: 4.040677573s
├─ Workers:   0=59 1=99 2=49 3=43
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      193.322459ms
├─ Worst:     3.034429296s
├─ Completed: 4.051236921s
├─ Workers:   0=68 1=20 2=77 3=85
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      3.967627ms
├─ Worst:     428.236547ms
├─ Completed: 438.914072ms
├─ Workers:   0=1393 1=1411 2=906 3=1290
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      8.906847ms
├─ Worst:     572.503444ms
├─ Completed: 573.701259ms
├─ Workers:   0=1362 1=1384 2=970 3=1284
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      5.086863ms
├─ Worst:     412.547641ms
├─ Completed: 1.008702405s
├─ Workers:   0=3549 1=3591 2=2130 3=3230
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      651.732µs
├─ Worst:     518.630875ms
├─ Completed: 1.345921556s
├─ Workers:   0=3529 1=2347 2=3180 3=3444
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      2.634018ms
├─ Worst:     521.16969ms
├─ Completed: 1.955113349s
├─ Workers:   0=7372 1=4166 2=6329 3=7133
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      2.186233ms
├─ Worst:     655.669103ms
├─ Completed: 2.692649404s
├─ Workers:   0=6222 1=6835 2=4991 3=6952
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      2.103909ms
├─ Worst:     720.988786ms
├─ Completed: 3.935117277s
├─ Workers:   0=11106 1=13973 2=13017 3=11904
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.801765ms
├─ Worst:     716.658062ms
├─ Completed: 5.40063902s
├─ Workers:   0=9142 1=13845 2=12734 3=14279
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      224.021277ms
├─ Worst:     4.014327938s
├─ Completed: 4.014569581s
├─ Workers:   0=40 1=73 2=59 3=78
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      65.01168ms
├─ Worst:     386.966274ms
├─ Completed: 4.039367701s
├─ Workers:   0=68 1=58 2=59 3=65
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      34.137489ms
├─ Worst:     87.305926ms
├─ Completed: 89.345098ms
├─ Workers:   0=250 1=238 2=277 3=235
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      371.831µs
├─ Worst:     38.754983ms
├─ Completed: 79.616601ms
├─ Workers:   0=283 1=248 2=287 3=182
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/1kwrmil5cxe1dv8`]
```
┌─ Best:      383.147µs
├─ Worst:     37.403148ms
├─ Completed: 105.914551ms
├─ Workers:   0=227 1=264 2=242 3=267
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/1kwrmil5cxe1dv8`]
```
┌─ Best:      48.436018ms
├─ Worst:     85.519234ms
├─ Completed: 87.690566ms
├─ Workers:   0=259 1=224 2=271 3=246
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      864.153µs
├─ Worst:     3.780115ms
├─ Completed: 1.120252715s
├─ Workers:   0=281 1=179 2=278 3=262
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.527552ms
├─ Worst:     143.422236ms
├─ Completed: 145.775219ms
├─ Workers:   0=234 1=258 2=257 3=251
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.530944ms
├─ Worst:     149.755526ms
├─ Completed: 152.13426ms
├─ Workers:   0=288 1=170 2=284 3=258
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      38.514841ms
├─ Worst:     149.981397ms
├─ Completed: 152.174811ms
├─ Workers:   0=288 1=170 2=284 3=258
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.48686ms
├─ Worst:     10.968845ms
├─ Completed: 51.210229ms
├─ Workers:   0=33 1=24 2=15 3=28
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.501562ms
├─ Worst:     12.017816ms
├─ Completed: 55.765731ms
├─ Workers:   0=27 1=36 2=7 3=30
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      2.193244ms
├─ Worst:     12.788276ms
├─ Completed: 59.748241ms
├─ Workers:   0=19 1=31 2=30 3=20
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.324466ms
├─ Worst:     18.987113ms
├─ Completed: 75.111445ms
├─ Workers:   0=23 1=40 2=16 3=21
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      794.577µs
├─ Worst:     9.458861ms
├─ Completed: 34.576148ms
├─ Workers:   0=30 1=29 2=19 3=22
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.808119ms
├─ Worst:     38.88509ms
├─ Completed: 95.237395ms
├─ Workers:   0=29 1=26 2=19 3=26
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.442753ms
├─ Worst:     5.880759ms
├─ Completed: 30.492216ms
├─ Workers:   0=29 1=29 2=15 3=27
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      994.749µs
├─ Worst:     7.187939ms
├─ Completed: 30.978138ms
├─ Workers:   0=29 1=28 2=18 3=25
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.252123ms
├─ Worst:     41.212906ms
├─ Completed: 105.53714ms
├─ Workers:   0=29 1=27 2=19 3=25
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.214479ms
├─ Worst:     6.064515ms
├─ Completed: 30.960802ms
├─ Workers:   0=28 1=30 2=19 3=23
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.290043ms
├─ Worst:     5.573276ms
├─ Completed: 30.601171ms
├─ Workers:   0=41 1=11 2=19 3=29
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.618799ms
├─ Worst:     43.250838ms
├─ Completed: 119.328628ms
├─ Workers:   0=1 2=54 3=45
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      5.890784ms
├─ Worst:     43.069984ms
├─ Completed: 167.887502ms
├─ Workers:   0=4 1=4 2=89 3=3
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.130354ms
├─ Worst:     6.907866ms
├─ Completed: 31.919707ms
├─ Workers:   0=33 1=24 2=13 3=30
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      11.610852ms
├─ Worst:     125.687769ms
├─ Completed: 608.948168ms
├─ Workers:   0=27 1=36 2=10 3=27
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.530656ms
├─ Worst:     6.716789ms
├─ Completed: 34.749209ms
├─ Workers:   0=18 1=31 2=29 3=22
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      4.23528ms
├─ Worst:     59.360928ms
├─ Completed: 279.798595ms
├─ Workers:   0=21 1=45 2=15 3=19
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.153187ms
├─ Worst:     8.506515ms
├─ Completed: 34.398482ms
├─ Workers:   0=33 1=23 2=21 3=23
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      7.440569ms
├─ Worst:     79.009978ms
├─ Completed: 316.369299ms
├─ Workers:   0=30 1=25 2=19 3=26
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.134719ms
├─ Worst:     5.891044ms
├─ Completed: 29.939714ms
├─ Workers:   0=28 1=29 2=15 3=28
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      5.765806ms
├─ Worst:     61.271967ms
├─ Completed: 247.019875ms
├─ Workers:   0=28 1=29 2=19 3=24
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.344376ms
├─ Worst:     18.913864ms
├─ Completed: 67.476604ms
├─ Workers:   0=29 1=28 2=18 3=25
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      6.833514ms
├─ Worst:     78.14848ms
├─ Completed: 308.854217ms
├─ Workers:   0=29 1=29 2=18 3=24
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.868314ms
├─ Worst:     12.678871ms
├─ Completed: 71.965376ms
├─ Workers:   0=38 1=8 2=23 3=31
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      528.505µs
├─ Worst:     6.689128ms
├─ Completed: 1.042841607s
├─ Workers:   0=226 1=249 2=281 3=244
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      30.814291ms
├─ Worst:     146.436125ms
├─ Completed: 148.585153ms
├─ Workers:   0=235 1=232 2=287 3=246
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      55.192216ms
├─ Worst:     129.884741ms
├─ Completed: 132.41325ms
├─ Workers:   0=273 1=285 2=256 3=186
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      44.532589ms
├─ Worst:     146.866254ms
├─ Completed: 149.470937ms
├─ Workers:   0=268 1=287 2=256 3=189
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.685569ms
├─ Worst:     11.194785ms
├─ Completed: 51.042846ms
├─ Workers:   0=20 1=24 2=26 3=30
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.131285ms
├─ Worst:     15.581414ms
├─ Completed: 64.132696ms
├─ Workers:   0=5 1=24 2=26 3=45
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.826813ms
├─ Worst:     19.493697ms
├─ Completed: 68.111921ms
├─ Workers:   0=25 1=18 2=28 3=29
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.375262ms
├─ Worst:     24.226247ms
├─ Completed: 97.878284ms
├─ Workers:   0=14 1=23 2=20 3=43
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.569946ms
├─ Worst:     13.910306ms
├─ Completed: 52.93137ms
├─ Workers:   0=20 1=28 2=26 3=26
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      4.884938ms
├─ Worst:     67.263462ms
├─ Completed: 215.325226ms
├─ Workers:   0=18 1=30 2=24 3=28
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.146607ms
├─ Worst:     6.054011ms
├─ Completed: 27.991179ms
├─ Workers:   0=15 1=28 2=27 3=30
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      875.438µs
├─ Worst:     7.117143ms
├─ Completed: 30.172265ms
├─ Workers:   0=16 1=29 2=28 3=27
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      5.248948ms
├─ Worst:     67.528842ms
├─ Completed: 210.434349ms
├─ Workers:   0=18 1=29 2=24 3=29
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.279888ms
├─ Worst:     5.979989ms
├─ Completed: 33.151352ms
├─ Workers:   0=16 1=28 2=27 3=29
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.57364ms
├─ Worst:     6.106359ms
├─ Completed: 33.318375ms
├─ Workers:   0=19 1=46 2=30 3=5
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      5.947049ms
├─ Worst:     79.401677ms
├─ Completed: 343.61825ms
├─ Workers:   0=45 1=4 2=51
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      7.906341ms
├─ Worst:     70.278665ms
├─ Completed: 338.273808ms
├─ Workers:   0=87 1=4 2=3 3=6
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.175451ms
├─ Worst:     8.334616ms
├─ Completed: 30.934262ms
├─ Workers:   0=20 1=24 2=28 3=28
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      32.804359ms
├─ Worst:     357.29975ms
├─ Completed: 1.728706769s
├─ Workers:   0=8 1=24 2=24 3=44
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.200168ms
├─ Worst:     14.084548ms
├─ Completed: 44.483564ms
├─ Workers:   0=23 1=17 2=28 3=32
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      12.503516ms
├─ Worst:     141.704607ms
├─ Completed: 614.22728ms
├─ Workers:   0=16 1=23 2=21 3=40
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.308942ms
├─ Worst:     10.252036ms
├─ Completed: 38.719551ms
├─ Workers:   0=20 1=28 2=26 3=26
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      18.284696ms
├─ Worst:     134.637732ms
├─ Completed: 767.668059ms
├─ Workers:   0=17 1=30 2=24 3=29
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.410014ms
├─ Worst:     6.325599ms
├─ Completed: 32.035011ms
├─ Workers:   0=15 1=28 2=27 3=30
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      15.905381ms
├─ Worst:     106.901887ms
├─ Completed: 557.06727ms
├─ Workers:   0=17 1=29 2=28 3=26
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.618338ms
├─ Worst:     15.886243ms
├─ Completed: 68.439914ms
├─ Workers:   0=16 1=29 2=24 3=31
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      24.558358ms
├─ Worst:     119.836222ms
├─ Completed: 664.201206ms
├─ Workers:   0=17 1=29 2=27 3=27
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.336464ms
├─ Worst:     16.928933ms
├─ Completed: 64.962916ms
├─ Workers:   0=22 1=46 2=30 3=2
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      624.63µs
├─ Worst:     5.032471ms
├─ Completed: 1.127688167s
├─ Workers:   0=266 1=210 2=260 3=264
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.588227ms
├─ Worst:     144.601011ms
├─ Completed: 146.730751ms
├─ Workers:   0=272 1=228 2=260 3=240
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      37.907758ms
├─ Worst:     126.526712ms
├─ Completed: 128.764563ms
├─ Workers:   0=239 1=292 2=281 3=188
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      36.802333ms
├─ Worst:     159.488047ms
├─ Completed: 162.010518ms
├─ Workers:   0=238 1=290 2=281 3=191
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.54729ms
├─ Worst:     13.246165ms
├─ Completed: 52.268473ms
├─ Workers:   0=28 1=21 2=24 3=27
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.101469ms
├─ Worst:     15.005846ms
├─ Completed: 69.360611ms
├─ Workers:   0=47 1=4 2=29 3=20
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.61953ms
├─ Worst:     16.893179ms
├─ Completed: 71.582117ms
├─ Workers:   0=17 1=12 2=14 3=57
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.191956ms
├─ Worst:     20.667967ms
├─ Completed: 83.739314ms
├─ Workers:   0=22 1=17 2=23 3=38
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.348893ms
├─ Worst:     23.079199ms
├─ Completed: 69.267722ms
├─ Workers:   0=24 1=19 2=27 3=30
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      16.503803ms
├─ Worst:     146.031616ms
├─ Completed: 665.332151ms
├─ Workers:   0=29 1=19 2=27 3=25
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.277755ms
├─ Worst:     6.04039ms
├─ Completed: 29.993625ms
├─ Workers:   0=28 1=13 2=29 3=30
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.254511ms
├─ Worst:     8.094043ms
├─ Completed: 32.97704ms
├─ Workers:   0=25 1=17 2=29 3=29
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      16.558005ms
├─ Worst:     118.063582ms
├─ Completed: 677.004133ms
├─ Workers:   0=26 1=17 2=28 3=29
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.021499ms
├─ Worst:     6.336897ms
├─ Completed: 31.846888ms
├─ Workers:   0=24 1=17 2=29 3=30
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      962.149µs
├─ Worst:     8.346313ms
├─ Completed: 45.211651ms
├─ Workers:   0=28 1=18 2=48 3=6
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      16.302931ms
├─ Worst:     167.573008ms
├─ Completed: 1.115680477s
├─ Workers:   0=20 1=50 2=30
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      17.186984ms
├─ Worst:     147.177662ms
├─ Completed: 913.233592ms
├─ Workers:   0=3 1=88 2=5 3=4
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.145886ms
├─ Worst:     7.622359ms
├─ Completed: 28.290597ms
├─ Workers:   0=29 1=20 2=24 3=27
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      72.905387ms
├─ Worst:     833.154841ms
├─ Completed: 3.968996147s
├─ Workers:   0=47 1=7 2=26 3=20
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      925.934µs
├─ Worst:     11.718968ms
├─ Completed: 56.111136ms
├─ Workers:   0=16 1=12 2=15 3=57
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      29.738747ms
├─ Worst:     402.984313ms
├─ Completed: 1.54516696s
├─ Workers:   0=21 1=17 2=25 3=37
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.078685ms
├─ Worst:     10.530649ms
├─ Completed: 36.700332ms
├─ Workers:   0=26 1=19 2=25 3=30
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      62.965157ms
├─ Worst:     352.683289ms
├─ Completed: 1.817049412s
├─ Workers:   0=29 1=17 2=28 3=26
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.485829ms
├─ Worst:     6.187429ms
├─ Completed: 30.860427ms
├─ Workers:   0=27 1=14 2=29 3=30
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      43.227381ms
├─ Worst:     299.748319ms
├─ Completed: 1.727296451s
├─ Workers:   0=25 1=18 2=29 3=28
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.002845ms
├─ Worst:     13.597598ms
├─ Completed: 65.842531ms
├─ Workers:   0=26 1=17 2=29 3=28
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      50.879406ms
├─ Worst:     414.053725ms
├─ Completed: 2.061446449s
├─ Workers:   0=25 1=17 2=26 3=32
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.910217ms
├─ Worst:     11.459469ms
├─ Completed: 65.27153ms
├─ Workers:   0=29 1=19 2=50 3=2
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      840.305µs
├─ Worst:     7.850103ms
├─ Completed: 1.204392515s
├─ Workers:   0=242 1=261 2=235 3=262
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      51.012477ms
├─ Worst:     160.401789ms
├─ Completed: 162.870628ms
├─ Workers:   0=240 1=265 2=254 3=241
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      38.693825ms
├─ Worst:     127.270774ms
├─ Completed: 129.582485ms
├─ Workers:   0=183 1=258 2=287 3=272
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.84442ms
├─ Worst:     165.564625ms
├─ Completed: 168.095657ms
├─ Workers:   0=183 1=259 2=291 3=267
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      948.838µs
├─ Worst:     20.609297ms
├─ Completed: 61.451548ms
├─ Workers:   0=21 1=36 2=27 3=16
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.210202ms
├─ Worst:     21.117663ms
├─ Completed: 65.892485ms
├─ Workers:   0=26 1=18 2=19 3=37
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.537125ms
├─ Worst:     20.048644ms
├─ Completed: 77.892618ms
├─ Workers:   0=62 1=12 2=14 3=12
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.351385ms
├─ Worst:     23.167691ms
├─ Completed: 97.855883ms
├─ Workers:   0=35 1=20 2=21 3=24
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.541391ms
├─ Worst:     23.644118ms
├─ Completed: 88.554785ms
├─ Workers:   0=13 1=31 2=30 3=26
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      41.910488ms
├─ Worst:     219.319229ms
├─ Completed: 1.213388553s
├─ Workers:   0=19 1=27 2=27 3=27
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      951.523µs
├─ Worst:     9.537123ms
├─ Completed: 35.8098ms
├─ Workers:   0=18 1=27 2=27 3=28
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.153827ms
├─ Worst:     5.254043ms
├─ Completed: 28.406932ms
├─ Workers:   0=17 1=25 2=30 3=28
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      31.815134ms
├─ Worst:     225.657305ms
├─ Completed: 1.279275s
├─ Workers:   0=15 1=25 2=32 3=28
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.325015ms
├─ Worst:     7.415178ms
├─ Completed: 37.640558ms
├─ Workers:   0=16 1=25 2=29 3=30
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.154519ms
├─ Worst:     7.525805ms
├─ Completed: 39.751017ms
├─ Workers:   0=17 1=27 2=28 3=28
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      33.129984ms
├─ Worst:     275.245556ms
├─ Completed: 1.372140068s
├─ Workers:   0=17 1=23 2=30 3=30
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      26.417205ms
├─ Worst:     329.50941ms
├─ Completed: 1.46696138s
├─ Workers:   0=43 1=22 2=28 3=7
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.441251ms
├─ Worst:     7.21841ms
├─ Completed: 35.227072ms
├─ Workers:   0=23 1=33 2=25 3=19
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      170.44244ms
├─ Worst:     1.837590658s
├─ Completed: 6.880928549s
├─ Workers:   0=29 1=17 2=20 3=34
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.323513ms
├─ Worst:     11.266597ms
├─ Completed: 62.461578ms
├─ Workers:   0=60 1=12 2=13 3=15
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      62.591364ms
├─ Worst:     806.702494ms
├─ Completed: 2.987512136s
├─ Workers:   0=33 1=20 2=23 3=24
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.127037ms
├─ Worst:     12.547828ms
├─ Completed: 41.377086ms
├─ Workers:   0=14 1=31 2=29 3=26
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      128.106361ms
├─ Worst:     599.292781ms
├─ Completed: 3.538396924s
├─ Workers:   0=19 1=28 2=25 3=28
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.150743ms
├─ Worst:     9.013225ms
├─ Completed: 35.845544ms
├─ Workers:   0=17 1=27 2=29 3=27
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      112.111513ms
├─ Worst:     553.754598ms
├─ Completed: 3.255183207s
├─ Workers:   0=18 1=24 2=30 3=28
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.544165ms
├─ Worst:     13.835406ms
├─ Completed: 70.411401ms
├─ Workers:   0=14 1=25 2=32 3=29
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      133.540305ms
├─ Worst:     680.443203ms
├─ Completed: 3.799120819s
├─ Workers:   0=16 1=26 2=29 3=29
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.394631ms
├─ Worst:     11.082191ms
├─ Completed: 57.031692ms
├─ Workers:   0=18 1=26 2=28 3=28
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      38.121962ms
├─ Worst:     603.345763ms
├─ Completed: 604.789698ms
├─ Workers:   0=174 1=106 2=115 3=105
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      26.579488ms
├─ Worst:     504.723847ms
├─ Completed: 508.607676ms
├─ Workers:   0=99 1=132 2=136 3=133
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      4.224732ms
├─ Worst:     89.920092ms
├─ Completed: 519.468473ms
├─ Workers:   0=99 1=129 2=137 3=135
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.960799ms
├─ Worst:     174.240711ms
├─ Completed: 588.865606ms
├─ Workers:   0=175 1=105 2=119 3=101
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      3.25318ms
├─ Worst:     9.828081ms
├─ Completed: 3.506525524s
├─ Workers:   0=85 1=135 2=138 3=142
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      4.240638ms
├─ Worst:     18.962288ms
├─ Completed: 3.399796949s
├─ Workers:   0=114 1=121 2=134 3=131
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.136772ms
├─ Worst:     12.026642ms
├─ Completed: 35.081534ms
├─ Workers:   0=37 1=19 2=29 3=15
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.068178ms
├─ Worst:     9.939198ms
├─ Completed: 28.722057ms
├─ Workers:   0=26 1=26 2=25 3=23
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      868.347µs
├─ Worst:     13.204636ms
├─ Completed: 39.509743ms
├─ Workers:   0=59 1=14 2=14 3=13
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      902.369µs
├─ Worst:     12.773577ms
├─ Completed: 42.656793ms
├─ Workers:   0=25 1=26 2=26 3=23
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      843.64µs
├─ Worst:     12.864955ms
├─ Completed: 33.360581ms
├─ Workers:   0=16 1=27 2=27 3=30
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      902.349µs
├─ Worst:     8.23311ms
├─ Completed: 38.743168ms
├─ Workers:   0=7 1=27 2=31 3=35
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      875.759µs
├─ Worst:     12.092883ms
├─ Completed: 43.410768ms
├─ Workers:   0=19 1=27 2=27 3=27
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      876.56µs
├─ Worst:     15.414113ms
├─ Completed: 44.092305ms
├─ Workers:   0=17 1=28 2=28 3=27
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      822.638µs
├─ Worst:     11.386218ms
├─ Completed: 39.059565ms
├─ Workers:   0=23 1=27 2=26 3=24
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      917.692µs
├─ Worst:     11.678608ms
├─ Completed: 36.803015ms
├─ Workers:   0=24 1=26 2=26 3=24
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      61.427411ms
├─ Worst:     2.017066192s
├─ Completed: 7.5542458s
├─ Workers:   0=16 1=21 2=30 3=33
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      1.018314ms
├─ Worst:     5.397923204s
├─ Completed: 17.806647651s
├─ Workers:   0=24 1=26 2=25 3=25
└─ Errors:    0
```

---------------------------------------------------
Completed!
