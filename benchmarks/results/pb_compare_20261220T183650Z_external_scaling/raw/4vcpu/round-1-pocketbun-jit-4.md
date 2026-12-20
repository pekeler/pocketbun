# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-4vcpu-pocketbun-jit-4
- timestamp: 2026-12-20T17:15:14.592Z
- tests: create,auth,search,custom,delete
- benchmark source: 76f31672094d015f272fbbcf6b5fe3551299f92b
- server mode: jit
- server workers: 4
- load generator: http://load-generator:19102
- benchmark target host: application-host
- warmup request target/cap: 1000
## Creating organizations (100)
#### Creating 50 organizations [reqs:50, conc:10, rule:`""`]
```
┌─ Best:      895.072µs
├─ Worst:     8.924483ms
├─ Completed: 20.008068ms
├─ Workers:   0=12 1=21 3=17
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.049534ms
├─ Worst:     10.532512ms
├─ Completed: 27.302429ms
├─ Workers:   0=19 1=17 3=14
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      966.029µs
├─ Worst:     3.345741ms
├─ Completed: 10.158576ms
├─ Workers:   0=13 1=12
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.234613ms
├─ Worst:     6.82231ms
├─ Completed: 16.546901ms
├─ Workers:   0=7 1=15 3=3
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      90.695544ms
├─ Worst:     2.574568061s
├─ Completed: 4.075078258s
├─ Workers:   0=103 1=53 2=38 3=56
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      136.042446ms
├─ Worst:     2.002131201s
├─ Completed: 4.081844172s
├─ Workers:   0=37 1=48 2=71 3=94
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      804.444µs
├─ Worst:     350.584454ms
├─ Completed: 531.007862ms
├─ Workers:   0=1326 1=1424 2=1125 3=1125
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.468697ms
├─ Worst:     349.988344ms
├─ Completed: 666.400928ms
├─ Workers:   0=1220 1=1412 2=989 3=1379
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      445.162µs
├─ Worst:     413.395931ms
├─ Completed: 1.18558683s
├─ Workers:   0=3166 1=3245 2=3126 3=2963
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      562.87µs
├─ Worst:     509.233018ms
├─ Completed: 1.497263786s
├─ Workers:   0=3732 1=2598 2=2764 3=3406
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      866.117µs
├─ Worst:     458.789964ms
├─ Completed: 2.056143336s
├─ Workers:   0=6289 1=6484 2=6062 3=6165
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.566085ms
├─ Worst:     559.373266ms
├─ Completed: 2.67880505s
├─ Workers:   0=5085 1=6638 2=7067 3=6210
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      2.710181ms
├─ Worst:     436.835488ms
├─ Completed: 3.790224178s
├─ Workers:   0=13120 1=12555 2=11410 3=12915
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      3.361245ms
├─ Worst:     659.845551ms
├─ Completed: 4.944896707s
├─ Workers:   0=11637 1=13656 2=13932 3=10775
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      237.951269ms
├─ Worst:     4.023939122s
├─ Completed: 4.024144862s
├─ Workers:   0=68 1=78 2=68 3=36
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      63.83531ms
├─ Worst:     325.328921ms
├─ Completed: 4.062819316s
├─ Workers:   0=59 1=64 2=72 3=55
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      33.341215ms
├─ Worst:     93.548039ms
├─ Completed: 95.7662ms
├─ Workers:   0=255 1=244 2=224 3=277
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.482864ms
├─ Worst:     33.036806ms
├─ Completed: 94.234323ms
├─ Workers:   0=263 1=329 2=244 3=164
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/t2ncmzgmoy8gh0h`]
```
┌─ Best:      745.875µs
├─ Worst:     31.829237ms
├─ Completed: 97.656389ms
├─ Workers:   0=249 1=234 2=240 3=277
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/t2ncmzgmoy8gh0h`]
```
┌─ Best:      42.335413ms
├─ Worst:     91.018789ms
├─ Completed: 93.186865ms
├─ Workers:   0=256 1=235 2=227 3=282
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      681.847µs
├─ Worst:     11.428004ms
├─ Completed: 1.182839023s
├─ Workers:   0=263 1=179 2=304 3=254
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      22.234294ms
├─ Worst:     129.759988ms
├─ Completed: 131.840663ms
├─ Workers:   0=251 1=278 2=216 3=255
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      37.379978ms
├─ Worst:     140.842204ms
├─ Completed: 143.57537ms
├─ Workers:   0=288 1=250 2=206 3=256
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      40.578998ms
├─ Worst:     143.311973ms
├─ Completed: 145.774593ms
├─ Workers:   0=289 1=250 2=206 3=255
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.766471ms
├─ Worst:     14.432512ms
├─ Completed: 61.482957ms
├─ Workers:   0=33 1=25 2=24 3=18
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.506039ms
├─ Worst:     13.191922ms
├─ Completed: 63.810553ms
├─ Workers:   0=24 1=27 2=38 3=11
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.436744ms
├─ Worst:     13.969985ms
├─ Completed: 74.268747ms
├─ Workers:   0=24 1=24 2=32 3=20
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.472398ms
├─ Worst:     20.870038ms
├─ Completed: 79.761953ms
├─ Workers:   0=29 1=28 2=20 3=23
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.339948ms
├─ Worst:     10.275839ms
├─ Completed: 44.076667ms
├─ Workers:   0=20 1=35 2=30 3=15
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.092762ms
├─ Worst:     36.277419ms
├─ Completed: 112.245526ms
├─ Workers:   0=23 1=24 2=32 3=21
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.115681ms
├─ Worst:     6.161933ms
├─ Completed: 28.722236ms
├─ Workers:   0=30 1=30 2=18 3=22
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.06214ms
├─ Worst:     5.301646ms
├─ Completed: 25.543779ms
├─ Workers:   0=33 1=27 2=17 3=23
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.851669ms
├─ Worst:     39.490909ms
├─ Completed: 107.742982ms
├─ Workers:   0=34 1=37 2=15 3=14
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      931.332µs
├─ Worst:     12.471426ms
├─ Completed: 30.359964ms
├─ Workers:   0=27 1=26 2=21 3=26
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.112616ms
├─ Worst:     4.856025ms
├─ Completed: 26.344334ms
├─ Workers:   0=30 1=29 2=13 3=28
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      2.307145ms
├─ Worst:     38.356789ms
├─ Completed: 118.522099ms
├─ Workers:   0=19 1=18 2=32 3=31
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      3.651061ms
├─ Worst:     32.795394ms
├─ Completed: 149.61593ms
├─ Workers:   0=1 1=1 2=18 3=80
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.212487ms
├─ Worst:     9.132427ms
├─ Completed: 34.625609ms
├─ Workers:   0=33 1=25 2=23 3=19
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      11.598141ms
├─ Worst:     136.886174ms
├─ Completed: 626.438359ms
├─ Workers:   0=25 1=26 2=38 3=11
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.368101ms
├─ Worst:     11.206562ms
├─ Completed: 49.298091ms
├─ Workers:   0=23 1=26 2=31 3=20
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      4.31536ms
├─ Worst:     67.897391ms
├─ Completed: 220.950718ms
├─ Workers:   0=29 1=27 2=21 3=23
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      937.282µs
├─ Worst:     11.294243ms
├─ Completed: 38.833489ms
├─ Workers:   0=19 1=36 2=31 3=14
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      7.442712ms
├─ Worst:     76.722012ms
├─ Completed: 323.964316ms
├─ Workers:   0=24 1=23 2=31 3=22
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.216022ms
├─ Worst:     7.72075ms
├─ Completed: 37.721593ms
├─ Workers:   0=30 1=30 2=18 3=22
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      5.846919ms
├─ Worst:     60.510562ms
├─ Completed: 258.052597ms
├─ Workers:   0=33 1=27 2=17 3=23
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.550735ms
├─ Worst:     13.287536ms
├─ Completed: 70.30042ms
├─ Workers:   0=34 1=37 2=15 3=14
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      10.309871ms
├─ Worst:     75.66348ms
├─ Completed: 304.188146ms
├─ Workers:   0=27 1=26 2=21 3=26
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.324305ms
├─ Worst:     9.093618ms
├─ Completed: 54.961493ms
├─ Workers:   0=30 1=29 2=13 3=28
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      576.42µs
├─ Worst:     7.960581ms
├─ Completed: 1.022338667s
├─ Workers:   0=236 1=239 2=260 3=265
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      46.432465ms
├─ Worst:     140.227437ms
├─ Completed: 142.210815ms
├─ Workers:   0=238 1=253 2=245 3=264
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      47.955899ms
├─ Worst:     124.907899ms
├─ Completed: 127.177388ms
├─ Workers:   0=277 1=266 2=255 3=202
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      35.126574ms
├─ Worst:     162.915214ms
├─ Completed: 165.863925ms
├─ Workers:   0=277 1=266 2=255 3=202
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.572438ms
├─ Worst:     14.844652ms
├─ Completed: 55.847127ms
├─ Workers:   0=41 1=24 2=25 3=10
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.077713ms
├─ Worst:     12.487992ms
├─ Completed: 67.93017ms
├─ Workers:   0=30 1=37 2=27 3=6
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.094559ms
├─ Worst:     15.793851ms
├─ Completed: 72.35231ms
├─ Workers:   0=26 1=23 2=29 3=22
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.835925ms
├─ Worst:     22.061884ms
├─ Completed: 83.057837ms
├─ Workers:   0=26 1=26 2=26 3=22
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.451246ms
├─ Worst:     9.917691ms
├─ Completed: 55.99423ms
├─ Workers:   0=21 1=28 2=29 3=22
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      4.632037ms
├─ Worst:     80.323208ms
├─ Completed: 214.111605ms
├─ Workers:   0=26 1=19 2=23 3=32
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      944.163µs
├─ Worst:     7.421971ms
├─ Completed: 29.942976ms
├─ Workers:   0=26 1=24 2=27 3=23
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      951.723µs
├─ Worst:     8.712414ms
├─ Completed: 30.654166ms
├─ Workers:   0=31 1=25 2=26 3=18
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      4.893431ms
├─ Worst:     66.529058ms
├─ Completed: 203.410274ms
├─ Workers:   0=28 1=27 2=29 3=16
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.060226ms
├─ Worst:     5.608219ms
├─ Completed: 29.504816ms
├─ Workers:   0=27 1=26 2=30 3=17
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      618.862µs
├─ Worst:     11.985685ms
├─ Completed: 34.624487ms
├─ Workers:   0=31 1=28 2=32 3=9
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.506371ms
├─ Worst:     71.595631ms
├─ Completed: 346.799613ms
├─ Workers:   0=13 1=43 2=5 3=39
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.159054ms
├─ Worst:     68.78668ms
├─ Completed: 318.2522ms
├─ Workers:   0=1 1=1 2=2 3=96
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.305295ms
├─ Worst:     6.655446ms
├─ Completed: 33.385862ms
├─ Workers:   0=42 1=24 2=24 3=10
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      42.412088ms
├─ Worst:     298.655291ms
├─ Completed: 1.653498889s
├─ Workers:   0=29 1=38 2=27 3=6
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.691799ms
├─ Worst:     9.40649ms
├─ Completed: 39.025748ms
├─ Workers:   0=26 1=22 2=29 3=23
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      11.965925ms
├─ Worst:     103.38564ms
├─ Completed: 544.143961ms
├─ Workers:   0=26 1=27 2=26 3=21
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.043041ms
├─ Worst:     7.024622ms
├─ Completed: 39.331739ms
├─ Workers:   0=21 1=27 2=29 3=23
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      28.217356ms
├─ Worst:     140.3822ms
├─ Completed: 797.094032ms
├─ Workers:   0=25 1=19 2=24 3=32
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      966.696µs
├─ Worst:     10.237001ms
├─ Completed: 37.196032ms
├─ Workers:   0=27 1=25 2=26 3=22
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      16.072041ms
├─ Worst:     104.373656ms
├─ Completed: 555.290211ms
├─ Workers:   0=31 1=24 2=26 3=19
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.854683ms
├─ Worst:     19.457591ms
├─ Completed: 78.703958ms
├─ Workers:   0=28 1=28 2=28 3=16
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      19.532905ms
├─ Worst:     162.683704ms
├─ Completed: 789.277368ms
├─ Workers:   0=27 1=27 2=30 3=16
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      969.521µs
├─ Worst:     13.002227ms
├─ Completed: 52.659625ms
├─ Workers:   0=31 1=26 2=33 3=10
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      574.214µs
├─ Worst:     7.389431ms
├─ Completed: 1.207904181s
├─ Workers:   0=241 1=250 2=218 3=291
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      54.823505ms
├─ Worst:     162.146776ms
├─ Completed: 164.614223ms
├─ Workers:   0=245 1=263 2=232 3=260
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      50.148754ms
├─ Worst:     138.791494ms
├─ Completed: 141.064338ms
├─ Workers:   0=174 1=277 2=292 3=257
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      45.680453ms
├─ Worst:     175.097374ms
├─ Completed: 177.768298ms
├─ Workers:   0=175 1=277 2=291 3=257
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.095871ms
├─ Worst:     13.303098ms
├─ Completed: 55.825746ms
├─ Workers:   0=35 1=17 2=17 3=31
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.170062ms
├─ Worst:     16.056167ms
├─ Completed: 67.905393ms
├─ Workers:   0=38 1=28 2=1 3=33
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.34179ms
├─ Worst:     21.902334ms
├─ Completed: 66.697872ms
├─ Workers:   0=35 1=34 2=4 3=27
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.827092ms
├─ Worst:     21.989705ms
├─ Completed: 101.150661ms
├─ Workers:   0=53 1=19 2=6 3=22
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      2.092492ms
├─ Worst:     17.211817ms
├─ Completed: 74.561808ms
├─ Workers:   0=41 1=23 2=5 3=31
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      17.145768ms
├─ Worst:     165.763514ms
├─ Completed: 886.975548ms
├─ Workers:   0=37 1=48 2=12 3=3
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      931.663µs
├─ Worst:     8.098079ms
├─ Completed: 41.959587ms
├─ Workers:   0=27 1=29 2=16 3=28
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.14906ms
├─ Worst:     8.564081ms
├─ Completed: 38.319835ms
├─ Workers:   0=26 1=27 2=17 3=30
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      17.629748ms
├─ Worst:     178.189882ms
├─ Completed: 782.525437ms
├─ Workers:   0=26 1=25 2=14 3=35
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      524.761µs
├─ Worst:     13.607598ms
├─ Completed: 38.748751ms
├─ Workers:   0=8 1=37 2=23 3=32
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      916.52µs
├─ Worst:     8.683761ms
├─ Completed: 33.15836ms
├─ Workers:   1=38 2=24 3=38
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      32.685066ms
├─ Worst:     163.227353ms
├─ Completed: 1.226930642s
├─ Workers:   1=5 2=73 3=22
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      54.322189ms
├─ Worst:     148.628091ms
├─ Completed: 921.458703ms
├─ Workers:   0=1 2=98 3=1
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      882.158µs
├─ Worst:     6.896368ms
├─ Completed: 37.693181ms
├─ Workers:   0=36 1=19 2=15 3=30
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      74.789131ms
├─ Worst:     783.371059ms
├─ Completed: 3.478808311s
├─ Workers:   0=37 1=27 2=1 3=35
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.102451ms
├─ Worst:     8.866608ms
├─ Completed: 40.682042ms
├─ Workers:   0=35 1=34 2=5 3=26
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      30.237189ms
├─ Worst:     395.512525ms
├─ Completed: 1.977331105s
├─ Workers:   0=53 1=20 2=5 3=22
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      964.813µs
├─ Worst:     9.981866ms
├─ Completed: 45.210665ms
├─ Workers:   0=41 1=23 2=6 3=30
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      45.135411ms
├─ Worst:     448.392171ms
├─ Completed: 2.37674056s
├─ Workers:   0=37 1=47 2=12 3=4
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.154259ms
├─ Worst:     7.308821ms
├─ Completed: 29.339337ms
├─ Workers:   0=27 1=29 2=16 3=28
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      42.881987ms
├─ Worst:     278.411846ms
├─ Completed: 1.656162631s
├─ Workers:   0=26 1=28 2=17 3=29
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.804549ms
├─ Worst:     13.665856ms
├─ Completed: 75.457759ms
├─ Workers:   0=26 1=23 2=14 3=37
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      50.539892ms
├─ Worst:     451.705413ms
├─ Completed: 2.349856744s
├─ Workers:   0=7 1=39 2=22 3=32
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.053818ms
├─ Worst:     15.02948ms
├─ Completed: 68.844357ms
├─ Workers:   1=37 2=25 3=38
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      552.432µs
├─ Worst:     13.663092ms
├─ Completed: 1.050294861s
├─ Workers:   0=294 1=232 2=248 3=226
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      36.863531ms
├─ Worst:     163.350939ms
├─ Completed: 166.573484ms
├─ Workers:   0=239 1=227 2=264 3=270
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      36.548577ms
├─ Worst:     119.037106ms
├─ Completed: 122.289806ms
├─ Workers:   0=222 1=298 2=191 3=289
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.386247ms
├─ Worst:     168.136779ms
├─ Completed: 169.493162ms
├─ Workers:   0=222 1=296 2=190 3=292
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      765.193µs
├─ Worst:     21.796284ms
├─ Completed: 64.481394ms
├─ Workers:   0=26 1=12 2=37 3=25
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.137033ms
├─ Worst:     15.495993ms
├─ Completed: 71.101587ms
├─ Workers:   0=38 1=11 2=38 3=13
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.456324ms
├─ Worst:     15.995666ms
├─ Completed: 75.578661ms
├─ Workers:   0=37 1=13 2=40 3=10
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.709985ms
├─ Worst:     18.376492ms
├─ Completed: 74.981482ms
├─ Workers:   0=21 1=31 2=16 3=32
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      2.240795ms
├─ Worst:     22.799014ms
├─ Completed: 82.425305ms
├─ Workers:   0=21 1=23 2=28 3=28
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      31.328183ms
├─ Worst:     234.09638ms
├─ Completed: 1.181805616s
├─ Workers:   0=20 1=28 2=28 3=24
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      911.995µs
├─ Worst:     8.633224ms
├─ Completed: 35.604003ms
├─ Workers:   0=13 1=28 2=27 3=32
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      919.154µs
├─ Worst:     7.560499ms
├─ Completed: 29.521301ms
├─ Workers:   0=19 1=32 2=17 3=32
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      41.018781ms
├─ Worst:     221.169347ms
├─ Completed: 1.260939452s
├─ Workers:   0=22 1=34 2=15 3=29
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.026005ms
├─ Worst:     9.880833ms
├─ Completed: 35.496421ms
├─ Workers:   0=23 1=30 2=14 3=33
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      849.8µs
├─ Worst:     6.377226ms
├─ Completed: 27.85419ms
├─ Workers:   0=18 1=29 2=14 3=39
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      45.783828ms
├─ Worst:     256.025704ms
├─ Completed: 1.418955495s
├─ Workers:   0=21 1=32 2=14 3=33
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      26.119386ms
├─ Worst:     250.152106ms
├─ Completed: 1.496967001s
├─ Workers:   0=49 1=27 2=20 3=4
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.090513ms
├─ Worst:     5.49635ms
├─ Completed: 35.254117ms
├─ Workers:   0=25 1=13 2=38 3=24
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      157.731694ms
├─ Worst:     1.496323091s
├─ Completed: 7.495312838s
├─ Workers:   0=38 1=11 2=38 3=13
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.276904ms
├─ Worst:     8.688188ms
├─ Completed: 49.182839ms
├─ Workers:   0=37 1=14 2=39 3=10
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      95.058095ms
├─ Worst:     454.35874ms
├─ Completed: 2.702723256s
├─ Workers:   0=21 1=30 2=17 3=32
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.247649ms
├─ Worst:     7.778417ms
├─ Completed: 33.501826ms
├─ Workers:   0=21 1=23 2=28 3=28
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      126.445347ms
├─ Worst:     559.540996ms
├─ Completed: 3.391584278s
├─ Workers:   0=21 1=27 2=28 3=24
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.06818ms
├─ Worst:     10.144541ms
├─ Completed: 40.924618ms
├─ Workers:   0=12 1=29 2=27 3=32
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      111.140901ms
├─ Worst:     625.642439ms
├─ Completed: 3.307058588s
├─ Workers:   0=19 1=33 2=16 3=32
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.583926ms
├─ Worst:     14.676017ms
├─ Completed: 68.453647ms
├─ Workers:   0=22 1=33 2=16 3=29
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      98.266886ms
├─ Worst:     896.45667ms
├─ Completed: 4.034213054s
├─ Workers:   0=23 1=30 2=14 3=33
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.126227ms
├─ Worst:     11.751502ms
├─ Completed: 57.228369ms
├─ Workers:   0=18 1=30 2=13 3=39
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      42.839583ms
├─ Worst:     637.699142ms
├─ Completed: 638.861342ms
├─ Workers:   0=171 1=96 2=149 3=84
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      23.93871ms
├─ Worst:     518.927795ms
├─ Completed: 520.042835ms
├─ Workers:   0=93 1=142 2=117 3=148
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      3.78382ms
├─ Worst:     95.359428ms
├─ Completed: 531.784693ms
├─ Workers:   0=110 1=140 2=99 3=151
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      3.818182ms
├─ Worst:     144.866284ms
├─ Completed: 543.892132ms
├─ Workers:   0=171 1=100 2=143 3=86
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      5.120663ms
├─ Worst:     8.751713ms
├─ Completed: 3.441078805s
├─ Workers:   0=98 1=141 2=104 3=157
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      3.019609ms
├─ Worst:     8.513724ms
├─ Completed: 3.163221134s
├─ Workers:   0=117 1=137 2=124 3=122
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.448964ms
├─ Worst:     12.317675ms
├─ Completed: 50.314573ms
├─ Workers:   0=37 1=14 2=37 3=12
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.108019ms
├─ Worst:     12.14851ms
├─ Completed: 39.794085ms
├─ Workers:   0=26 1=25 2=25 3=24
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.010381ms
├─ Worst:     21.353708ms
├─ Completed: 60.926548ms
├─ Workers:   0=49 1=14 2=19 3=18
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      951.192µs
├─ Worst:     16.812747ms
├─ Completed: 47.891374ms
├─ Workers:   0=24 1=26 2=25 3=25
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      940.517µs
├─ Worst:     21.717366ms
├─ Completed: 52.782682ms
├─ Workers:   0=20 1=26 2=27 3=27
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      867.788µs
├─ Worst:     14.048983ms
├─ Completed: 51.515363ms
├─ Workers:   0=1 1=38 2=16 3=45
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      965.815µs
├─ Worst:     14.703068ms
├─ Completed: 39.785693ms
├─ Workers:   0=25 1=26 2=19 3=30
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      942.41µs
├─ Worst:     11.299041ms
├─ Completed: 38.701939ms
├─ Workers:   0=28 1=25 2=16 3=31
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      915.719µs
├─ Worst:     22.194554ms
├─ Completed: 52.677292ms
├─ Workers:   0=21 1=32 2=18 3=29
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      950.241µs
├─ Worst:     13.381448ms
├─ Completed: 38.024971ms
├─ Workers:   0=24 1=27 2=24 3=25
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      65.013275ms
├─ Worst:     1.937073662s
├─ Completed: 7.764981805s
├─ Workers:   0=13 1=31 2=21 3=35
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      24.016088ms
├─ Worst:     7.296513159s
├─ Completed: 17.452957593s
├─ Workers:   0=26 1=26 2=24 3=24
└─ Errors:    0
```

---------------------------------------------------
Completed!
