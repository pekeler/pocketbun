# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-4vcpu-pocketbun-jit-3
- timestamp: 2026-12-20T12:38:10.981Z
- tests: create,auth,search,custom,delete
- benchmark source: 76f31672094d015f272fbbcf6b5fe3551299f92b
- server mode: jit
- server workers: 3
- load generator: http://load-generator:19102
- benchmark target host: application-host
- warmup request target/cap: 1000
## Creating organizations (100)
#### Creating 50 organizations [reqs:50, conc:10, rule:`""`]
```
┌─ Best:      1.024113ms
├─ Worst:     9.538847ms
├─ Completed: 16.943054ms
├─ Workers:   0=9 1=19 2=22
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.859753ms
├─ Worst:     8.636286ms
├─ Completed: 20.142949ms
├─ Workers:   1=26 2=24
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      873.406µs
├─ Worst:     3.383258ms
├─ Completed: 9.844638ms
├─ Workers:   1=16 2=9
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.03508ms
├─ Worst:     4.685603ms
├─ Completed: 12.210042ms
├─ Workers:   0=2 1=14 2=9
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      133.531767ms
├─ Worst:     2.677459654s
├─ Completed: 4.085906055s
├─ Workers:   0=54 1=103 2=93
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      128.19906ms
├─ Worst:     2.332150324s
├─ Completed: 4.091743033s
├─ Workers:   0=130 1=63 2=57
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      2.537925ms
├─ Worst:     324.880841ms
├─ Completed: 498.214213ms
├─ Workers:   0=2130 1=1515 2=1355
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      6.172172ms
├─ Worst:     381.077515ms
├─ Completed: 708.755211ms
├─ Workers:   0=1666 1=2000 2=1334
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      690.611µs
├─ Worst:     491.117787ms
├─ Completed: 1.18694144s
├─ Workers:   0=4817 1=4187 2=3496
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      648.878µs
├─ Worst:     605.695169ms
├─ Completed: 1.573024629s
├─ Workers:   0=3795 1=4422 2=4283
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      420.694µs
├─ Worst:     559.552747ms
├─ Completed: 2.097549476s
├─ Workers:   0=6381 1=8431 2=10188
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      7.201844ms
├─ Worst:     758.383586ms
├─ Completed: 2.94609084s
├─ Workers:   0=6016 1=8005 2=10979
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      387.344µs
├─ Worst:     444.888226ms
├─ Completed: 4.14737803s
├─ Workers:   0=17359 1=16894 2=15747
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      2.038742ms
├─ Worst:     829.359405ms
├─ Completed: 5.626891258s
├─ Workers:   0=15458 1=17448 2=17094
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      133.003311ms
├─ Worst:     4.038179285s
├─ Completed: 4.038503234s
├─ Workers:   0=74 1=57 2=119
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      66.038487ms
├─ Worst:     388.94312ms
├─ Completed: 4.037773925s
├─ Workers:   0=86 1=47 2=117
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      38.604561ms
├─ Worst:     88.729675ms
├─ Completed: 90.998495ms
├─ Workers:   0=359 1=376 2=265
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      363.658µs
├─ Worst:     31.793216ms
├─ Completed: 94.992394ms
├─ Workers:   0=295 1=311 2=394
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/bj38th33kpoihtw`]
```
┌─ Best:      395.145µs
├─ Worst:     23.433187ms
├─ Completed: 96.788692ms
├─ Workers:   0=351 1=302 2=347
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/bj38th33kpoihtw`]
```
┌─ Best:      41.412013ms
├─ Worst:     79.326704ms
├─ Completed: 81.443925ms
├─ Workers:   0=390 1=358 2=252
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      768.418µs
├─ Worst:     4.249874ms
├─ Completed: 1.042074088s
├─ Workers:   0=315 1=314 2=371
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.685511ms
├─ Worst:     148.228547ms
├─ Completed: 150.284656ms
├─ Workers:   0=333 1=313 2=354
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      32.422014ms
├─ Worst:     138.321586ms
├─ Completed: 140.551457ms
├─ Workers:   0=352 1=359 2=289
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      46.561873ms
├─ Worst:     145.455838ms
├─ Completed: 147.516603ms
├─ Workers:   0=352 1=360 2=288
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      849.241µs
├─ Worst:     16.678577ms
├─ Completed: 61.015026ms
├─ Workers:   0=24 1=39 2=37
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.111385ms
├─ Worst:     19.032944ms
├─ Completed: 71.269351ms
├─ Workers:   0=38 1=20 2=42
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      2.011171ms
├─ Worst:     14.753435ms
├─ Completed: 71.732149ms
├─ Workers:   0=38 1=25 2=37
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.307511ms
├─ Worst:     22.013466ms
├─ Completed: 80.696158ms
├─ Workers:   0=32 1=32 2=36
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.099377ms
├─ Worst:     10.706585ms
├─ Completed: 49.991342ms
├─ Workers:   0=31 1=37 2=32
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.904039ms
├─ Worst:     37.850655ms
├─ Completed: 119.881123ms
├─ Workers:   0=33 1=36 2=31
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.193479ms
├─ Worst:     4.927366ms
├─ Completed: 27.001634ms
├─ Workers:   0=33 1=33 2=34
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      929.631µs
├─ Worst:     5.740982ms
├─ Completed: 30.699268ms
├─ Workers:   0=33 1=35 2=32
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.456994ms
├─ Worst:     41.363279ms
├─ Completed: 104.326772ms
├─ Workers:   0=28 1=41 2=31
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      888.219µs
├─ Worst:     10.269047ms
├─ Completed: 39.554742ms
├─ Workers:   0=36 1=30 2=34
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      958.264µs
├─ Worst:     9.509431ms
├─ Completed: 39.289645ms
├─ Workers:   0=31 1=35 2=34
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.993665ms
├─ Worst:     38.23237ms
├─ Completed: 125.566181ms
├─ Workers:   0=30 1=40 2=30
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      2.922163ms
├─ Worst:     36.355673ms
├─ Completed: 123.929135ms
├─ Workers:   0=60 1=21 2=19
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.046567ms
├─ Worst:     6.687068ms
├─ Completed: 35.210115ms
├─ Workers:   0=24 1=38 2=38
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      11.056873ms
├─ Worst:     129.31372ms
├─ Completed: 617.783958ms
├─ Workers:   0=38 1=21 2=41
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.300179ms
├─ Worst:     11.536988ms
├─ Completed: 47.980683ms
├─ Workers:   0=38 1=25 2=37
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      3.995431ms
├─ Worst:     63.553872ms
├─ Completed: 229.916308ms
├─ Workers:   0=32 1=32 2=36
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      906.247µs
├─ Worst:     11.543478ms
├─ Completed: 39.488203ms
├─ Workers:   0=30 1=37 2=33
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      7.063025ms
├─ Worst:     74.441241ms
├─ Completed: 384.968359ms
├─ Workers:   0=34 1=36 2=30
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.00177ms
├─ Worst:     7.818034ms
├─ Completed: 38.757251ms
├─ Workers:   0=33 1=32 2=35
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      5.232646ms
├─ Worst:     66.381544ms
├─ Completed: 276.953649ms
├─ Workers:   0=33 1=36 2=31
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.248078ms
├─ Worst:     14.125538ms
├─ Completed: 71.351945ms
├─ Workers:   0=28 1=41 2=31
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      6.526537ms
├─ Worst:     83.11321ms
├─ Completed: 331.279945ms
├─ Workers:   0=36 1=30 2=34
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.355093ms
├─ Worst:     13.211041ms
├─ Completed: 60.595363ms
├─ Workers:   0=31 1=35 2=34
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      832.926µs
├─ Worst:     9.271503ms
├─ Completed: 1.08174007s
├─ Workers:   0=352 1=318 2=330
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      44.430362ms
├─ Worst:     146.939624ms
├─ Completed: 149.270858ms
├─ Workers:   0=345 1=320 2=335
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      41.907079ms
├─ Worst:     128.441606ms
├─ Completed: 130.733882ms
├─ Workers:   0=337 1=325 2=338
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      44.550792ms
├─ Worst:     176.583089ms
├─ Completed: 178.978139ms
├─ Workers:   0=336 1=325 2=339
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.404877ms
├─ Worst:     13.46864ms
├─ Completed: 59.09278ms
├─ Workers:   0=39 1=21 2=40
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.773763ms
├─ Worst:     13.173945ms
├─ Completed: 68.884386ms
├─ Workers:   0=33 1=24 2=43
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.264365ms
├─ Worst:     17.441095ms
├─ Completed: 73.944032ms
├─ Workers:   0=29 1=51 2=20
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      2.628481ms
├─ Worst:     22.859642ms
├─ Completed: 103.401418ms
├─ Workers:   0=14 1=55 2=31
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.094508ms
├─ Worst:     13.991788ms
├─ Completed: 56.960155ms
├─ Workers:   0=22 1=49 2=29
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      4.75163ms
├─ Worst:     49.873874ms
├─ Completed: 216.347349ms
├─ Workers:   0=18 1=53 2=29
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.018206ms
├─ Worst:     9.069418ms
├─ Completed: 44.877295ms
├─ Workers:   0=16 1=48 2=36
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      966.297µs
├─ Worst:     6.372805ms
├─ Completed: 32.852012ms
├─ Workers:   0=34 1=25 2=41
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.338632ms
├─ Worst:     74.066376ms
├─ Completed: 227.526177ms
├─ Workers:   0=21 1=44 2=35
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      983.021µs
├─ Worst:     9.203741ms
├─ Completed: 34.576079ms
├─ Workers:   0=19 1=52 2=29
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.072066ms
├─ Worst:     8.144615ms
├─ Completed: 37.800679ms
├─ Workers:   0=40 1=1 2=59
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      16.489411ms
├─ Worst:     77.459039ms
├─ Completed: 369.461088ms
├─ Workers:   0=63 2=37
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      23.331753ms
├─ Worst:     67.048048ms
├─ Completed: 313.896346ms
├─ Workers:   0=99 2=1
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.199618ms
├─ Worst:     7.143305ms
├─ Completed: 32.818604ms
├─ Workers:   0=39 1=21 2=40
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      50.617956ms
├─ Worst:     267.011188ms
├─ Completed: 1.573383552s
├─ Workers:   0=33 1=24 2=43
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      628.737µs
├─ Worst:     9.52312ms
├─ Completed: 49.989519ms
├─ Workers:   0=29 1=51 2=20
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      11.091152ms
├─ Worst:     120.073459ms
├─ Completed: 669.048819ms
├─ Workers:   0=14 1=56 2=30
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.311236ms
├─ Worst:     7.829347ms
├─ Completed: 40.755354ms
├─ Workers:   0=22 1=48 2=30
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      17.292728ms
├─ Worst:     177.149288ms
├─ Completed: 1.053117723s
├─ Workers:   0=18 1=54 2=28
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.277104ms
├─ Worst:     7.33926ms
├─ Completed: 42.467525ms
├─ Workers:   0=16 1=48 2=36
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      17.893063ms
├─ Worst:     130.946122ms
├─ Completed: 595.667261ms
├─ Workers:   0=33 1=25 2=42
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.701173ms
├─ Worst:     21.98594ms
├─ Completed: 80.68312ms
├─ Workers:   0=22 1=43 2=35
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      14.427381ms
├─ Worst:     157.571175ms
├─ Completed: 873.285914ms
├─ Workers:   0=18 1=53 2=29
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.748374ms
├─ Worst:     11.099736ms
├─ Completed: 62.981737ms
├─ Workers:   0=41 2=59
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      719.123µs
├─ Worst:     4.922928ms
├─ Completed: 980.798645ms
├─ Workers:   0=365 1=328 2=307
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      30.830679ms
├─ Worst:     150.536034ms
├─ Completed: 152.939585ms
├─ Workers:   0=381 1=296 2=323
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      31.804416ms
├─ Worst:     146.016973ms
├─ Completed: 148.704332ms
├─ Workers:   0=303 1=317 2=380
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.860123ms
├─ Worst:     164.609901ms
├─ Completed: 166.885099ms
├─ Workers:   0=303 1=318 2=379
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      699.894µs
├─ Worst:     10.71763ms
├─ Completed: 45.346093ms
├─ Workers:   0=27 1=37 2=36
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.279438ms
├─ Worst:     12.369149ms
├─ Completed: 60.649053ms
├─ Workers:   0=36 1=47 2=17
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.501603ms
├─ Worst:     16.27183ms
├─ Completed: 82.81246ms
├─ Workers:   0=44 1=36 2=20
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.182422ms
├─ Worst:     22.321206ms
├─ Completed: 104.148182ms
├─ Workers:   0=46 1=28 2=26
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.337225ms
├─ Worst:     15.511344ms
├─ Completed: 73.693609ms
├─ Workers:   0=35 1=29 2=36
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      16.664863ms
├─ Worst:     134.436011ms
├─ Completed: 747.988694ms
├─ Workers:   0=31 1=32 2=37
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.250695ms
├─ Worst:     6.54357ms
├─ Completed: 36.151217ms
├─ Workers:   0=34 1=31 2=35
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.681133ms
├─ Worst:     7.556978ms
├─ Completed: 36.931252ms
├─ Workers:   0=33 1=32 2=35
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      22.536782ms
├─ Worst:     164.614447ms
├─ Completed: 792.860482ms
├─ Workers:   0=34 1=31 2=35
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.501312ms
├─ Worst:     8.196482ms
├─ Completed: 39.884961ms
├─ Workers:   0=34 1=33 2=33
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.45984ms
├─ Worst:     6.92132ms
├─ Completed: 38.059801ms
├─ Workers:   0=33 1=34 2=33
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      16.727026ms
├─ Worst:     137.648654ms
├─ Completed: 810.355555ms
├─ Workers:   0=40 1=47 2=13
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      20.57868ms
├─ Worst:     109.676721ms
├─ Completed: 789.508059ms
├─ Workers:   0=20 1=6 2=74
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.109221ms
├─ Worst:     5.809695ms
├─ Completed: 30.020118ms
├─ Workers:   0=27 1=38 2=35
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      74.607256ms
├─ Worst:     755.970843ms
├─ Completed: 4.096191889s
├─ Workers:   0=36 1=47 2=17
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      647.225µs
├─ Worst:     9.022816ms
├─ Completed: 39.748367ms
├─ Workers:   0=43 1=36 2=21
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      31.06341ms
├─ Worst:     322.067394ms
├─ Completed: 1.662931872s
├─ Workers:   0=47 1=28 2=25
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.133549ms
├─ Worst:     5.544315ms
├─ Completed: 30.682987ms
├─ Workers:   0=34 1=29 2=37
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      43.710467ms
├─ Worst:     418.844397ms
├─ Completed: 1.975471336s
├─ Workers:   0=31 1=32 2=37
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      660.185µs
├─ Worst:     6.468107ms
├─ Completed: 26.718772ms
├─ Workers:   0=35 1=31 2=34
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      41.910475ms
├─ Worst:     333.481073ms
├─ Completed: 1.954882982s
├─ Workers:   0=32 1=32 2=36
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.760133ms
├─ Worst:     21.217242ms
├─ Completed: 78.89087ms
├─ Workers:   0=34 1=31 2=35
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      49.968167ms
├─ Worst:     456.259458ms
├─ Completed: 2.197391337s
├─ Workers:   0=35 1=33 2=32
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      823.65µs
├─ Worst:     13.488576ms
├─ Completed: 73.801261ms
├─ Workers:   0=33 1=33 2=34
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      606.593µs
├─ Worst:     7.582406ms
├─ Completed: 1.043715995s
├─ Workers:   0=345 1=327 2=328
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.132721ms
├─ Worst:     163.908765ms
├─ Completed: 166.264525ms
├─ Workers:   0=348 1=329 2=323
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.985813ms
├─ Worst:     143.700703ms
├─ Completed: 146.107219ms
├─ Workers:   0=427 1=316 2=257
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      38.736172ms
├─ Worst:     187.864243ms
├─ Completed: 190.210578ms
├─ Workers:   0=427 1=316 2=257
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.065185ms
├─ Worst:     15.626268ms
├─ Completed: 66.034286ms
├─ Workers:   0=21 1=56 2=23
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.15565ms
├─ Worst:     20.376405ms
├─ Completed: 75.830038ms
├─ Workers:   0=6 1=52 2=42
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.103293ms
├─ Worst:     21.563215ms
├─ Completed: 100.522138ms
├─ Workers:   0=12 1=17 2=71
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.979433ms
├─ Worst:     21.491565ms
├─ Completed: 110.549588ms
├─ Workers:   0=36 1=26 2=38
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      2.142007ms
├─ Worst:     29.093111ms
├─ Completed: 107.425149ms
├─ Workers:   0=47 1=27 2=26
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      31.26927ms
├─ Worst:     315.407186ms
├─ Completed: 1.717877851s
├─ Workers:   0=52 1=28 2=20
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.138727ms
├─ Worst:     8.177523ms
├─ Completed: 40.823917ms
├─ Workers:   0=47 1=31 2=22
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      926.186µs
├─ Worst:     8.590284ms
├─ Completed: 44.592467ms
├─ Workers:   0=51 1=30 2=19
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      30.330095ms
├─ Worst:     309.818967ms
├─ Completed: 1.703830882s
├─ Workers:   0=52 1=30 2=18
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.004332ms
├─ Worst:     9.937825ms
├─ Completed: 44.231664ms
├─ Workers:   0=52 1=26 2=22
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.033558ms
├─ Worst:     9.675989ms
├─ Completed: 39.57826ms
├─ Workers:   0=49 1=31 2=20
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      31.388439ms
├─ Worst:     309.056127ms
├─ Completed: 1.694077223s
├─ Workers:   0=21 1=45 2=34
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      60.723113ms
├─ Worst:     251.564301ms
├─ Completed: 1.905256099s
├─ Workers:   0=1 1=25 2=74
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      991.183µs
├─ Worst:     7.493692ms
├─ Completed: 46.04137ms
├─ Workers:   0=21 1=55 2=24
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      158.251159ms
├─ Worst:     1.600556827s
├─ Completed: 8.446472094s
├─ Workers:   0=5 1=53 2=42
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.219157ms
├─ Worst:     10.845644ms
├─ Completed: 59.272678ms
├─ Workers:   0=13 1=16 2=71
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      61.339542ms
├─ Worst:     655.615827ms
├─ Completed: 3.363225801s
├─ Workers:   0=35 1=28 2=37
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.361361ms
├─ Worst:     5.812229ms
├─ Completed: 33.28638ms
├─ Workers:   0=47 1=26 2=27
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      87.023646ms
├─ Worst:     880.432774ms
├─ Completed: 4.702812145s
├─ Workers:   0=53 1=27 2=20
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.560281ms
├─ Worst:     7.241693ms
├─ Completed: 38.734149ms
├─ Workers:   0=47 1=31 2=22
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      84.001793ms
├─ Worst:     806.72212ms
├─ Completed: 4.231437751s
├─ Workers:   0=51 1=31 2=18
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.659571ms
├─ Worst:     17.907725ms
├─ Completed: 77.957034ms
├─ Workers:   0=51 1=30 2=19
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      95.697866ms
├─ Worst:     986.879349ms
├─ Completed: 5.369080834s
├─ Workers:   0=53 1=25 2=22
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.580311ms
├─ Worst:     10.20656ms
├─ Completed: 62.779562ms
├─ Workers:   0=48 1=32 2=20
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      49.33946ms
├─ Worst:     2.883350458s
├─ Completed: 2.884687915s
├─ Workers:   0=61 1=194 2=245
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      42.974439ms
├─ Worst:     2.753398945s
├─ Completed: 2.7546564s
├─ Workers:   0=234 1=143 2=123
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      9.842752ms
├─ Worst:     485.784607ms
├─ Completed: 2.335665122s
├─ Workers:   0=206 1=178 2=116
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      10.768027ms
├─ Worst:     736.860736ms
├─ Completed: 2.73916059s
├─ Workers:   0=63 1=189 2=248
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      9.212922ms
├─ Worst:     32.479324ms
├─ Completed: 9.678561928s
├─ Workers:   0=261 1=122 2=117
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      9.16481ms
├─ Worst:     27.973063ms
├─ Completed: 9.539325272s
├─ Workers:   0=128 1=213 2=159
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      848.739µs
├─ Worst:     12.035187ms
├─ Completed: 61.70952ms
├─ Workers:   0=14 1=22 2=64
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      889.08µs
├─ Worst:     10.223145ms
├─ Completed: 42.932975ms
├─ Workers:   0=28 1=43 2=29
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.056153ms
├─ Worst:     18.338725ms
├─ Completed: 64.708308ms
├─ Workers:   0=16 1=24 2=60
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      863.802µs
├─ Worst:     25.446607ms
├─ Completed: 57.68768ms
├─ Workers:   0=27 1=45 2=28
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      770.942µs
├─ Worst:     14.445338ms
├─ Completed: 47.167687ms
├─ Workers:   0=53 1=10 2=37
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.729025ms
├─ Worst:     11.768304ms
├─ Completed: 52.024506ms
├─ Workers:   0=97 1=1 2=2
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      840.376µs
├─ Worst:     14.159166ms
├─ Completed: 42.041903ms
├─ Workers:   0=39 1=30 2=31
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      903.932µs
├─ Worst:     10.358369ms
├─ Completed: 42.637591ms
├─ Workers:   0=46 1=35 2=19
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      822.329µs
├─ Worst:     9.034103ms
├─ Completed: 39.277708ms
├─ Workers:   0=44 1=33 2=23
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      898.274µs
├─ Worst:     16.168665ms
├─ Completed: 41.260134ms
├─ Workers:   0=44 1=29 2=27
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      64.25842ms
├─ Worst:     2.34782766s
├─ Completed: 7.559918308s
├─ Workers:   0=33 1=52 2=15
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      41.986208ms
├─ Worst:     4.700132897s
├─ Completed: 16.567659114s
├─ Workers:   0=5 1=49 2=46
└─ Errors:    0
```

---------------------------------------------------
Completed!
