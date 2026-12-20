# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-4vcpu-pocketbun-jit-3
- timestamp: 2026-12-20T13:32:58.006Z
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
┌─ Best:      656.699µs
├─ Worst:     7.508312ms
├─ Completed: 13.576344ms
├─ Workers:   0=23 1=13 2=14
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      2.060564ms
├─ Worst:     6.064536ms
├─ Completed: 19.076439ms
├─ Workers:   0=24 1=2 2=24
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      906.506µs
├─ Worst:     3.70241ms
├─ Completed: 10.666973ms
├─ Workers:   0=11 2=14
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.040878ms
├─ Worst:     4.179436ms
├─ Completed: 9.724943ms
├─ Workers:   0=10 1=5 2=10
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      93.707963ms
├─ Worst:     2.622549706s
├─ Completed: 4.073802522s
├─ Workers:   0=103 1=54 2=93
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      99.471828ms
├─ Worst:     2.363903293s
├─ Completed: 4.121568764s
├─ Workers:   0=26 1=124 2=100
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      4.217355ms
├─ Worst:     208.228796ms
├─ Completed: 472.928288ms
├─ Workers:   0=1742 1=1597 2=1661
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      10.497797ms
├─ Worst:     588.140523ms
├─ Completed: 751.792615ms
├─ Workers:   0=1826 1=1612 2=1562
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      2.68818ms
├─ Worst:     371.699845ms
├─ Completed: 1.240630946s
├─ Workers:   0=3848 1=3964 2=4688
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      985.414µs
├─ Worst:     634.86811ms
├─ Completed: 1.601187019s
├─ Workers:   0=5237 1=3930 2=3333
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      2.815032ms
├─ Worst:     487.740266ms
├─ Completed: 2.156335922s
├─ Workers:   0=8011 1=10091 2=6898
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      3.045148ms
├─ Worst:     608.77195ms
├─ Completed: 3.005677088s
├─ Workers:   0=7921 1=6160 2=10919
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      3.999416ms
├─ Worst:     838.786712ms
├─ Completed: 4.109336414s
├─ Workers:   0=16022 1=13155 2=20823
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      11.00474ms
├─ Worst:     412.68632ms
├─ Completed: 5.605823968s
├─ Workers:   0=17129 1=16548 2=16323
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      122.76131ms
├─ Worst:     4.044528305s
├─ Completed: 4.044941297s
├─ Workers:   0=81 1=96 2=73
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      64.604552ms
├─ Worst:     319.23306ms
├─ Completed: 4.04447945s
├─ Workers:   0=91 1=69 2=90
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      30.684944ms
├─ Worst:     95.726775ms
├─ Completed: 97.706409ms
├─ Workers:   0=292 1=346 2=362
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      509.238µs
├─ Worst:     37.314844ms
├─ Completed: 84.847813ms
├─ Workers:   0=234 1=443 2=323
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/kzpdeirh77xqawc`]
```
┌─ Best:      438.862µs
├─ Worst:     30.998757ms
├─ Completed: 88.339544ms
├─ Workers:   0=323 1=304 2=373
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/kzpdeirh77xqawc`]
```
┌─ Best:      32.651577ms
├─ Worst:     87.44723ms
├─ Completed: 89.692804ms
├─ Workers:   0=308 1=348 2=344
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      660.786µs
├─ Worst:     4.163043ms
├─ Completed: 1.057083668s
├─ Workers:   0=300 1=243 2=457
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      45.612637ms
├─ Worst:     168.066523ms
├─ Completed: 170.071043ms
├─ Workers:   0=303 1=362 2=335
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      53.442504ms
├─ Worst:     129.895419ms
├─ Completed: 132.201644ms
├─ Workers:   0=367 1=243 2=390
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      49.824142ms
├─ Worst:     180.88726ms
├─ Completed: 183.23654ms
├─ Workers:   0=365 1=243 2=392
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.68562ms
├─ Worst:     15.899276ms
├─ Completed: 55.952646ms
├─ Workers:   0=35 1=17 2=48
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.465819ms
├─ Worst:     14.881292ms
├─ Completed: 72.96607ms
├─ Workers:   0=38 1=24 2=38
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.388543ms
├─ Worst:     23.136251ms
├─ Completed: 79.60848ms
├─ Workers:   0=33 1=34 2=33
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.794644ms
├─ Worst:     14.044722ms
├─ Completed: 80.902079ms
├─ Workers:   0=32 1=34 2=34
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.270894ms
├─ Worst:     9.672294ms
├─ Completed: 44.620912ms
├─ Workers:   0=23 1=31 2=46
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.407297ms
├─ Worst:     43.532171ms
├─ Completed: 110.008734ms
├─ Workers:   0=26 1=30 2=44
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.020608ms
├─ Worst:     19.823649ms
├─ Completed: 48.941482ms
├─ Workers:   0=29 1=30 2=41
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      938.665µs
├─ Worst:     10.434011ms
├─ Completed: 47.835576ms
├─ Workers:   0=32 1=22 2=46
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.797939ms
├─ Worst:     37.185198ms
├─ Completed: 109.418916ms
├─ Workers:   0=37 1=20 2=43
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      862.41µs
├─ Worst:     7.467602ms
├─ Completed: 41.637877ms
├─ Workers:   0=31 1=19 2=50
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      833.245µs
├─ Worst:     6.926225ms
├─ Completed: 39.492315ms
├─ Workers:   0=40 1=26 2=34
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      3.742138ms
├─ Worst:     38.248941ms
├─ Completed: 131.167886ms
├─ Workers:   0=39 1=61
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      9.746105ms
├─ Worst:     43.792814ms
├─ Completed: 165.140725ms
├─ Workers:   0=3 1=95 2=2
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.310815ms
├─ Worst:     5.938569ms
├─ Completed: 32.853092ms
├─ Workers:   0=34 1=18 2=48
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      11.652788ms
├─ Worst:     116.788579ms
├─ Completed: 629.92995ms
├─ Workers:   0=39 1=24 2=37
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.184204ms
├─ Worst:     7.399369ms
├─ Completed: 38.471697ms
├─ Workers:   0=31 1=35 2=34
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      4.783958ms
├─ Worst:     66.094617ms
├─ Completed: 289.072176ms
├─ Workers:   0=32 1=33 2=35
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.054569ms
├─ Worst:     7.059297ms
├─ Completed: 40.396998ms
├─ Workers:   0=23 1=31 2=46
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      8.207317ms
├─ Worst:     72.661352ms
├─ Completed: 370.354689ms
├─ Workers:   0=27 1=30 2=43
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      946.546µs
├─ Worst:     9.276428ms
├─ Completed: 41.984921ms
├─ Workers:   0=29 1=31 2=40
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      5.920942ms
├─ Worst:     66.971449ms
├─ Completed: 346.087614ms
├─ Workers:   0=31 1=21 2=48
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.553861ms
├─ Worst:     19.298989ms
├─ Completed: 81.735464ms
├─ Workers:   0=39 1=20 2=41
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      6.933617ms
├─ Worst:     76.622991ms
├─ Completed: 347.611229ms
├─ Workers:   0=29 1=20 2=51
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.213999ms
├─ Worst:     10.487352ms
├─ Completed: 59.579982ms
├─ Workers:   0=42 1=26 2=32
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      742.83µs
├─ Worst:     4.264976ms
├─ Completed: 992.972991ms
├─ Workers:   0=286 1=380 2=334
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      31.583267ms
├─ Worst:     164.64072ms
├─ Completed: 166.761706ms
├─ Workers:   0=311 1=361 2=328
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      32.475091ms
├─ Worst:     144.481487ms
├─ Completed: 146.839919ms
├─ Workers:   0=336 1=371 2=293
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.431456ms
├─ Worst:     160.973555ms
├─ Completed: 163.068682ms
├─ Workers:   0=334 1=372 2=294
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.263053ms
├─ Worst:     10.693202ms
├─ Completed: 51.244181ms
├─ Workers:   0=33 1=48 2=19
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.489955ms
├─ Worst:     11.471615ms
├─ Completed: 62.502975ms
├─ Workers:   0=37 1=31 2=32
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.609806ms
├─ Worst:     20.679179ms
├─ Completed: 73.838585ms
├─ Workers:   0=26 1=23 2=51
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.60634ms
├─ Worst:     24.410141ms
├─ Completed: 105.320049ms
├─ Workers:   0=26 1=25 2=49
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.025855ms
├─ Worst:     16.551079ms
├─ Completed: 63.150051ms
├─ Workers:   0=32 1=32 2=36
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      4.133418ms
├─ Worst:     76.437241ms
├─ Completed: 265.534371ms
├─ Workers:   0=39 1=37 2=24
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      772.003µs
├─ Worst:     9.137147ms
├─ Completed: 32.9184ms
├─ Workers:   0=36 1=33 2=31
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      841.687µs
├─ Worst:     7.733853ms
├─ Completed: 36.602209ms
├─ Workers:   0=39 1=26 2=35
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.813426ms
├─ Worst:     66.949496ms
├─ Completed: 213.181348ms
├─ Workers:   0=28 1=38 2=34
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.035521ms
├─ Worst:     8.445255ms
├─ Completed: 34.379111ms
├─ Workers:   0=34 1=34 2=32
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      816.591µs
├─ Worst:     9.98199ms
├─ Completed: 42.148066ms
├─ Workers:   0=31 1=32 2=37
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.836511ms
├─ Worst:     89.006078ms
├─ Completed: 327.584464ms
├─ Workers:   0=33 1=33 2=34
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.994629ms
├─ Worst:     91.584694ms
├─ Completed: 415.609586ms
├─ Workers:   0=1 1=54 2=45
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      829.46µs
├─ Worst:     6.016606ms
├─ Completed: 37.611963ms
├─ Workers:   0=35 1=47 2=18
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      34.912034ms
├─ Worst:     275.071169ms
├─ Completed: 1.555414063s
├─ Workers:   0=37 1=31 2=32
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.059777ms
├─ Worst:     10.494002ms
├─ Completed: 53.631599ms
├─ Workers:   0=25 1=23 2=52
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      11.570303ms
├─ Worst:     120.305529ms
├─ Completed: 675.016983ms
├─ Workers:   0=26 1=26 2=48
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      996.342µs
├─ Worst:     7.015541ms
├─ Completed: 32.848243ms
├─ Workers:   0=32 1=32 2=36
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      15.907859ms
├─ Worst:     168.672725ms
├─ Completed: 807.289034ms
├─ Workers:   0=40 1=35 2=25
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      960.016µs
├─ Worst:     6.627686ms
├─ Completed: 36.459014ms
├─ Workers:   0=36 1=34 2=30
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      10.867463ms
├─ Worst:     122.591532ms
├─ Completed: 610.312971ms
├─ Workers:   0=38 1=26 2=36
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.590747ms
├─ Worst:     15.531442ms
├─ Completed: 72.057591ms
├─ Workers:   0=29 1=38 2=33
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      23.196381ms
├─ Worst:     136.834514ms
├─ Completed: 762.920081ms
├─ Workers:   0=34 1=34 2=32
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.191004ms
├─ Worst:     10.883568ms
├─ Completed: 59.422444ms
├─ Workers:   0=31 1=31 2=38
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      560.986µs
├─ Worst:     5.413497ms
├─ Completed: 1.072734249s
├─ Workers:   0=302 1=343 2=355
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.352448ms
├─ Worst:     172.955509ms
├─ Completed: 175.39245ms
├─ Workers:   0=283 1=349 2=368
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      16.562535ms
├─ Worst:     141.855459ms
├─ Completed: 143.00458ms
├─ Workers:   0=343 1=417 2=240
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      39.503281ms
├─ Worst:     174.639267ms
├─ Completed: 177.048106ms
├─ Workers:   0=344 1=414 2=242
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.171135ms
├─ Worst:     12.195986ms
├─ Completed: 53.708165ms
├─ Workers:   0=39 1=28 2=33
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.580131ms
├─ Worst:     14.974822ms
├─ Completed: 71.706322ms
├─ Workers:   0=33 1=16 2=51
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.134268ms
├─ Worst:     16.45969ms
├─ Completed: 76.9479ms
├─ Workers:   0=21 1=19 2=60
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.245426ms
├─ Worst:     22.786694ms
├─ Completed: 99.893954ms
├─ Workers:   0=22 1=20 2=58
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.771458ms
├─ Worst:     22.864001ms
├─ Completed: 73.432154ms
├─ Workers:   0=26 1=34 2=40
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      17.592967ms
├─ Worst:     163.172398ms
├─ Completed: 776.128684ms
├─ Workers:   0=37 1=33 2=30
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      862.569µs
├─ Worst:     10.065446ms
├─ Completed: 40.593383ms
├─ Workers:   0=32 1=36 2=32
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      903.622µs
├─ Worst:     8.543253ms
├─ Completed: 36.541299ms
├─ Workers:   0=31 1=34 2=35
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      16.851099ms
├─ Worst:     163.198436ms
├─ Completed: 763.443699ms
├─ Workers:   0=29 1=35 2=36
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.09519ms
├─ Worst:     5.406076ms
├─ Completed: 28.278509ms
├─ Workers:   0=31 1=35 2=34
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      999.626µs
├─ Worst:     6.556779ms
├─ Completed: 30.889362ms
├─ Workers:   0=32 1=34 2=34
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      15.798674ms
├─ Worst:     164.457795ms
├─ Completed: 1.144387513s
├─ Workers:   0=20 1=66 2=14
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      12.142926ms
├─ Worst:     121.299978ms
├─ Completed: 666.294602ms
├─ Workers:   0=43 1=55 2=2
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.118285ms
├─ Worst:     5.151762ms
├─ Completed: 26.02962ms
├─ Workers:   0=40 1=27 2=33
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      76.809481ms
├─ Worst:     754.504659ms
├─ Completed: 3.980970359s
├─ Workers:   0=32 1=16 2=52
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.193538ms
├─ Worst:     8.307507ms
├─ Completed: 48.260476ms
├─ Workers:   0=22 1=19 2=59
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      29.968815ms
├─ Worst:     377.355587ms
├─ Completed: 1.964978958s
├─ Workers:   0=22 1=21 2=57
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      987.609µs
├─ Worst:     6.384992ms
├─ Completed: 37.859034ms
├─ Workers:   0=26 1=34 2=40
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      43.990201ms
├─ Worst:     308.718228ms
├─ Completed: 2.039826495s
├─ Workers:   0=37 1=33 2=30
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.143864ms
├─ Worst:     8.470763ms
├─ Completed: 40.347253ms
├─ Workers:   0=32 1=35 2=33
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      58.513745ms
├─ Worst:     309.974641ms
├─ Completed: 1.919186081s
├─ Workers:   0=31 1=34 2=35
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.485925ms
├─ Worst:     14.629653ms
├─ Completed: 68.705892ms
├─ Workers:   0=28 1=36 2=36
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      49.591051ms
├─ Worst:     433.176334ms
├─ Completed: 2.246589101s
├─ Workers:   0=31 1=35 2=34
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.575804ms
├─ Worst:     18.611643ms
├─ Completed: 63.682042ms
├─ Workers:   0=32 1=33 2=35
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      643.87µs
├─ Worst:     7.612399ms
├─ Completed: 1.0963754s
├─ Workers:   0=306 1=340 2=354
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      61.67605ms
├─ Worst:     162.121144ms
├─ Completed: 164.323563ms
├─ Workers:   0=297 1=343 2=360
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      50.149112ms
├─ Worst:     150.115805ms
├─ Completed: 152.153426ms
├─ Workers:   0=231 1=328 2=441
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      51.94761ms
├─ Worst:     200.299207ms
├─ Completed: 203.083264ms
├─ Workers:   0=233 1=327 2=440
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.25495ms
├─ Worst:     15.810383ms
├─ Completed: 58.315077ms
├─ Workers:   0=38 1=45 2=17
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.511658ms
├─ Worst:     15.29132ms
├─ Completed: 78.788614ms
├─ Workers:   0=40 1=60
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.540812ms
├─ Worst:     17.251744ms
├─ Completed: 91.105922ms
├─ Workers:   0=80 1=16 2=4
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.508883ms
├─ Worst:     24.268266ms
├─ Completed: 94.6817ms
├─ Workers:   0=37 1=36 2=27
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      2.188207ms
├─ Worst:     23.006494ms
├─ Completed: 93.616005ms
├─ Workers:   0=35 1=35 2=30
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      30.82797ms
├─ Worst:     341.574254ms
├─ Completed: 1.466087089s
├─ Workers:   0=39 1=37 2=24
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      897.863µs
├─ Worst:     8.949224ms
├─ Completed: 40.717661ms
├─ Workers:   0=40 1=39 2=21
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      783.01µs
├─ Worst:     7.411267ms
├─ Completed: 34.182514ms
├─ Workers:   0=30 1=41 2=29
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      41.827383ms
├─ Worst:     243.028811ms
├─ Completed: 1.429539902s
├─ Workers:   0=34 1=38 2=28
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      888.058µs
├─ Worst:     9.621237ms
├─ Completed: 45.027665ms
├─ Workers:   0=22 1=49 2=29
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      891.403µs
├─ Worst:     8.755693ms
├─ Completed: 49.737652ms
├─ Workers:   1=47 2=53
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      78.622805ms
├─ Worst:     361.050669ms
├─ Completed: 3.208263753s
├─ Workers:   2=100
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      30.10537ms
├─ Worst:     311.625418ms
├─ Completed: 2.671398028s
├─ Workers:   0=3 1=1 2=96
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.25415ms
├─ Worst:     7.330295ms
├─ Completed: 41.199477ms
├─ Workers:   0=37 1=47 2=16
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      161.18253ms
├─ Worst:     1.577319978s
├─ Completed: 9.544341714s
├─ Workers:   0=39 1=60 2=1
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.484727ms
├─ Worst:     8.797204ms
├─ Completed: 50.56035ms
├─ Workers:   0=80 1=16 2=4
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      78.420189ms
├─ Worst:     462.477382ms
├─ Completed: 2.92486854s
├─ Workers:   0=39 1=34 2=27
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.219739ms
├─ Worst:     4.967514ms
├─ Completed: 30.363591ms
├─ Workers:   0=34 1=36 2=30
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      86.386802ms
├─ Worst:     836.013454ms
├─ Completed: 3.964224708s
├─ Workers:   0=39 1=36 2=25
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.407951ms
├─ Worst:     6.452983ms
├─ Completed: 37.748527ms
├─ Workers:   0=39 1=40 2=21
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      80.888177ms
├─ Worst:     958.984238ms
├─ Completed: 3.951076938s
├─ Workers:   0=31 1=41 2=28
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.900904ms
├─ Worst:     16.635015ms
├─ Completed: 77.350417ms
├─ Workers:   0=34 1=38 2=28
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      97.381508ms
├─ Worst:     980.385154ms
├─ Completed: 5.204629713s
├─ Workers:   0=20 1=50 2=30
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.729806ms
├─ Worst:     15.156767ms
├─ Completed: 85.795501ms
├─ Workers:   1=44 2=56
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      54.261719ms
├─ Worst:     2.376452591s
├─ Completed: 2.377425477s
├─ Workers:   0=160 1=125 2=215
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      41.747022ms
├─ Worst:     2.957535081s
├─ Completed: 2.958756841s
├─ Workers:   0=182 1=189 2=129
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      12.284561ms
├─ Worst:     476.780883ms
├─ Completed: 2.717374822s
├─ Workers:   0=148 1=183 2=169
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      11.087626ms
├─ Worst:     681.870229ms
├─ Completed: 2.839179641s
├─ Workers:   0=151 1=129 2=220
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      9.707147ms
├─ Worst:     29.812019ms
├─ Completed: 10.545024689s
├─ Workers:   0=149 1=219 2=132
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      10.146858ms
├─ Worst:     29.565277ms
├─ Completed: 11.858496188s
├─ Workers:   0=156 1=166 2=178
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.064885ms
├─ Worst:     14.989274ms
├─ Completed: 63.729393ms
├─ Workers:   0=22 1=15 2=63
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.057844ms
├─ Worst:     8.030319ms
├─ Completed: 35.34147ms
├─ Workers:   0=42 1=28 2=30
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.148209ms
├─ Worst:     13.173589ms
├─ Completed: 57.794641ms
├─ Workers:   0=28 1=16 2=56
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      823.071µs
├─ Worst:     13.431278ms
├─ Completed: 48.921032ms
├─ Workers:   0=42 1=29 2=29
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      872.395µs
├─ Worst:     11.143951ms
├─ Completed: 47.958691ms
├─ Workers:   0=42 1=29 2=29
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      947.888µs
├─ Worst:     11.847882ms
├─ Completed: 48.468138ms
├─ Workers:   0=13 1=76 2=11
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      869.319µs
├─ Worst:     10.012075ms
├─ Completed: 37.333202ms
├─ Workers:   0=29 1=42 2=29
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      840.607µs
├─ Worst:     11.714601ms
├─ Completed: 39.869182ms
├─ Workers:   0=21 1=44 2=35
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      710.622µs
├─ Worst:     12.227424ms
├─ Completed: 40.987036ms
├─ Workers:   0=18 1=45 2=37
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      810.071µs
├─ Worst:     8.678675ms
├─ Completed: 35.618308ms
├─ Workers:   0=32 1=37 2=31
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      65.553854ms
├─ Worst:     2.317397641s
├─ Completed: 7.693393108s
├─ Workers:   0=48 1=14 2=38
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      170.164402ms
├─ Worst:     4.634938657s
├─ Completed: 18.402822463s
├─ Workers:   0=29 1=32 2=39
└─ Errors:    0
```

---------------------------------------------------
Completed!
