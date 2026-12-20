# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-2vcpu-pocketbun-aot-2
- timestamp: 2026-12-20T14:17:31.308Z
- tests: create,auth,search,custom,delete
- benchmark source: 76f31672094d015f272fbbcf6b5fe3551299f92b
- server mode: aot
- server workers: 2
- load generator: http://load-generator:19101
- benchmark target host: application-host
- warmup request target/cap: 1000
## Creating organizations (100)
#### Creating 50 organizations [reqs:50, conc:10, rule:`""`]
```
┌─ Best:      940.456µs
├─ Worst:     6.372338ms
├─ Completed: 16.239879ms
├─ Workers:   0=24 1=26
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.600881ms
├─ Worst:     7.684905ms
├─ Completed: 20.498094ms
├─ Workers:   0=24 1=26
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      1.839971ms
├─ Worst:     22.706129ms
├─ Completed: 60.926043ms
├─ Workers:   0=7 1=18
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.04912ms
├─ Worst:     3.260541ms
├─ Completed: 9.873421ms
├─ Workers:   0=10 1=15
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      66.819239ms
├─ Worst:     4.52891598s
├─ Completed: 8.114583994s
├─ Workers:   0=98 1=152
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      96.039622ms
├─ Worst:     4.140088167s
├─ Completed: 8.115914028s
├─ Workers:   0=152 1=98
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      20.623882ms
├─ Worst:     392.351762ms
├─ Completed: 808.557062ms
├─ Workers:   0=2240 1=2760
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      17.538646ms
├─ Worst:     464.938189ms
├─ Completed: 1.073644124s
├─ Workers:   0=2719 1=2281
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      30.344814ms
├─ Worst:     444.875641ms
├─ Completed: 1.979736381s
├─ Workers:   0=6990 1=5510
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      25.786839ms
├─ Worst:     512.312562ms
├─ Completed: 2.649545076s
├─ Workers:   0=6865 1=5635
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      10.277209ms
├─ Worst:     701.925939ms
├─ Completed: 3.917244267s
├─ Workers:   0=11330 1=13670
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      10.27117ms
├─ Worst:     466.839533ms
├─ Completed: 5.284230372s
├─ Workers:   0=13451 1=11549
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      9.838758ms
├─ Worst:     629.860978ms
├─ Completed: 8.206458481s
├─ Workers:   0=27982 1=22018
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      9.624736ms
├─ Worst:     604.831419ms
├─ Completed: 10.685099389s
├─ Workers:   0=26768 1=23232
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      170.718249ms
├─ Worst:     8.002280197s
├─ Completed: 8.002338785s
├─ Workers:   0=146 1=104
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      107.256134ms
├─ Worst:     1.004074282s
├─ Completed: 7.99740255s
├─ Workers:   0=128 1=122
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      49.62977ms
├─ Worst:     123.519149ms
├─ Completed: 125.810821ms
├─ Workers:   0=492 1=508
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      2.541137ms
├─ Worst:     28.166944ms
├─ Completed: 116.835392ms
├─ Workers:   0=573 1=427
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/ghcsxn9atl3sca3`]
```
┌─ Best:      4.523233ms
├─ Worst:     39.973386ms
├─ Completed: 116.265365ms
├─ Workers:   0=494 1=506
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/ghcsxn9atl3sca3`]
```
┌─ Best:      53.179276ms
├─ Worst:     119.236908ms
├─ Completed: 121.372846ms
├─ Workers:   0=500 1=500
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      912.685µs
├─ Worst:     2.846097ms
├─ Completed: 1.097484392s
├─ Workers:   0=448 1=552
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      26.690401ms
├─ Worst:     216.109054ms
├─ Completed: 217.716285ms
├─ Workers:   0=531 1=469
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      43.033324ms
├─ Worst:     223.920359ms
├─ Completed: 226.308516ms
├─ Workers:   0=530 1=470
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      66.056021ms
├─ Worst:     260.670219ms
├─ Completed: 263.203014ms
├─ Workers:   0=530 1=470
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.177173ms
├─ Worst:     11.292429ms
├─ Completed: 65.590952ms
├─ Workers:   0=32 1=68
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      2.083078ms
├─ Worst:     17.391284ms
├─ Completed: 72.856753ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.487471ms
├─ Worst:     16.863068ms
├─ Completed: 77.137611ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.617225ms
├─ Worst:     22.915915ms
├─ Completed: 97.75809ms
├─ Workers:   0=39 1=61
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      963.862µs
├─ Worst:     12.403662ms
├─ Completed: 60.691601ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.571843ms
├─ Worst:     42.587264ms
├─ Completed: 148.007973ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.189992ms
├─ Worst:     8.365299ms
├─ Completed: 50.057143ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.065796ms
├─ Worst:     8.249013ms
├─ Completed: 49.050038ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.559766ms
├─ Worst:     49.918485ms
├─ Completed: 149.482994ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.062781ms
├─ Worst:     9.448381ms
├─ Completed: 51.04363ms
├─ Workers:   0=35 1=65
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.10147ms
├─ Worst:     8.513002ms
├─ Completed: 48.179115ms
├─ Workers:   0=53 1=47
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      12.776513ms
├─ Worst:     48.595092ms
├─ Completed: 184.890474ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      9.044622ms
├─ Worst:     36.475589ms
├─ Completed: 151.741636ms
├─ Workers:   0=93 1=7
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      931.623µs
├─ Worst:     9.406787ms
├─ Completed: 54.951957ms
├─ Workers:   0=33 1=67
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      18.630501ms
├─ Worst:     185.943239ms
├─ Completed: 1.045710533s
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      969.561µs
├─ Worst:     9.476383ms
├─ Completed: 55.595786ms
├─ Workers:   0=53 1=47
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      7.477702ms
├─ Worst:     73.654845ms
├─ Completed: 418.078931ms
├─ Workers:   0=40 1=60
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.322763ms
├─ Worst:     7.167476ms
├─ Completed: 50.588274ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      11.967164ms
├─ Worst:     102.968517ms
├─ Completed: 633.377034ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      971.904µs
├─ Worst:     10.007503ms
├─ Completed: 54.541688ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      7.9536ms
├─ Worst:     77.480397ms
├─ Completed: 455.392611ms
├─ Workers:   0=40 1=60
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.80594ms
├─ Worst:     21.092058ms
├─ Completed: 97.135821ms
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      11.296504ms
├─ Worst:     96.798763ms
├─ Completed: 613.398624ms
├─ Workers:   0=35 1=65
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.297169ms
├─ Worst:     20.78846ms
├─ Completed: 80.46306ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      879.544µs
├─ Worst:     4.516843ms
├─ Completed: 1.11545605s
├─ Workers:   0=525 1=475
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      42.739332ms
├─ Worst:     231.217109ms
├─ Completed: 233.381459ms
├─ Workers:   0=538 1=462
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      44.463009ms
├─ Worst:     211.894476ms
├─ Completed: 214.22121ms
├─ Workers:   0=428 1=572
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      70.684421ms
├─ Worst:     274.197764ms
├─ Completed: 276.666132ms
├─ Workers:   0=427 1=573
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      945.824µs
├─ Worst:     11.594913ms
├─ Completed: 69.630965ms
├─ Workers:   0=37 1=63
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      2.220425ms
├─ Worst:     13.928848ms
├─ Completed: 73.202294ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.701963ms
├─ Worst:     16.868446ms
├─ Completed: 82.666347ms
├─ Workers:   0=64 1=36
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.628713ms
├─ Worst:     25.789252ms
├─ Completed: 111.035146ms
├─ Workers:   0=68 1=32
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.363034ms
├─ Worst:     16.720373ms
├─ Completed: 68.908677ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      6.84557ms
├─ Worst:     77.137621ms
├─ Completed: 374.348517ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.576404ms
├─ Worst:     13.932824ms
├─ Completed: 56.109119ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.766797ms
├─ Worst:     6.944529ms
├─ Completed: 47.261994ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      5.834809ms
├─ Worst:     71.129052ms
├─ Completed: 341.599212ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.13144ms
├─ Worst:     8.147841ms
├─ Completed: 49.900037ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.330544ms
├─ Worst:     7.270729ms
├─ Completed: 49.261435ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      8.420212ms
├─ Worst:     91.767366ms
├─ Completed: 490.983067ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.737287ms
├─ Worst:     76.335142ms
├─ Completed: 510.229395ms
├─ Workers:   0=92 1=8
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.24196ms
├─ Worst:     7.903093ms
├─ Completed: 51.364222ms
├─ Workers:   0=37 1=63
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      50.178586ms
├─ Worst:     435.854756ms
├─ Completed: 2.693841064s
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.008509ms
├─ Worst:     10.64341ms
├─ Completed: 57.493235ms
├─ Workers:   0=64 1=36
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      18.158438ms
├─ Worst:     158.606266ms
├─ Completed: 1.069833055s
├─ Workers:   0=68 1=32
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.020858ms
├─ Worst:     9.915645ms
├─ Completed: 53.494971ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      28.440145ms
├─ Worst:     227.644217ms
├─ Completed: 1.508449129s
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      850.451µs
├─ Worst:     9.995315ms
├─ Completed: 53.816415ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      19.256504ms
├─ Worst:     179.863202ms
├─ Completed: 1.098225487s
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.784448ms
├─ Worst:     20.254987ms
├─ Completed: 102.197786ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      24.802196ms
├─ Worst:     240.799782ms
├─ Completed: 1.36587533s
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.328031ms
├─ Worst:     15.873338ms
├─ Completed: 75.813237ms
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      722.829µs
├─ Worst:     4.616633ms
├─ Completed: 1.08458948s
├─ Workers:   0=532 1=468
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      46.037579ms
├─ Worst:     238.076942ms
├─ Completed: 240.307301ms
├─ Workers:   0=535 1=465
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      51.979319ms
├─ Worst:     230.588493ms
├─ Completed: 233.009678ms
├─ Workers:   0=536 1=464
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      54.087334ms
├─ Worst:     262.991847ms
├─ Completed: 264.981745ms
├─ Workers:   0=541 1=459
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      988.969µs
├─ Worst:     14.085525ms
├─ Completed: 71.983138ms
├─ Workers:   0=69 1=31
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.146436ms
├─ Worst:     15.94102ms
├─ Completed: 75.628669ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.306618ms
├─ Worst:     23.696772ms
├─ Completed: 93.68246ms
├─ Workers:   0=22 1=78
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.554121ms
├─ Worst:     34.786374ms
├─ Completed: 103.0378ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.504155ms
├─ Worst:     22.717375ms
├─ Completed: 90.405704ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      21.028854ms
├─ Worst:     301.670512ms
├─ Completed: 1.405798271s
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      931.953µs
├─ Worst:     18.270869ms
├─ Completed: 53.299809ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.933732ms
├─ Worst:     7.813479ms
├─ Completed: 48.618228ms
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      20.767968ms
├─ Worst:     198.789498ms
├─ Completed: 1.18763277s
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.178525ms
├─ Worst:     10.081755ms
├─ Completed: 55.151918ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.743762ms
├─ Worst:     7.623953ms
├─ Completed: 48.782354ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      23.017248ms
├─ Worst:     226.739285ms
├─ Completed: 1.284645896s
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      12.945929ms
├─ Worst:     127.472724ms
├─ Completed: 988.021864ms
├─ Workers:   0=20 1=80
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      858.563µs
├─ Worst:     8.925183ms
├─ Completed: 55.295013ms
├─ Workers:   0=69 1=31
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      138.151517ms
├─ Worst:     922.780431ms
├─ Completed: 5.808168905s
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      960.156µs
├─ Worst:     11.478379ms
├─ Completed: 63.507192ms
├─ Workers:   0=22 1=78
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      98.838145ms
├─ Worst:     340.290151ms
├─ Completed: 2.480386868s
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.28774ms
├─ Worst:     7.937094ms
├─ Completed: 46.85432ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      63.987806ms
├─ Worst:     506.460669ms
├─ Completed: 3.439794325s
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.250564ms
├─ Worst:     11.084505ms
├─ Completed: 55.042013ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      55.389194ms
├─ Worst:     547.726851ms
├─ Completed: 2.951311142s
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.708083ms
├─ Worst:     21.176386ms
├─ Completed: 102.943779ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      67.258091ms
├─ Worst:     548.117279ms
├─ Completed: 3.622996425s
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.408862ms
├─ Worst:     14.921134ms
├─ Completed: 78.129595ms
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      878.463µs
├─ Worst:     7.475869ms
├─ Completed: 1.182585026s
├─ Workers:   0=494 1=506
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      46.942392ms
├─ Worst:     256.145505ms
├─ Completed: 258.355544ms
├─ Workers:   0=495 1=505
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      42.635855ms
├─ Worst:     208.359973ms
├─ Completed: 210.798997ms
├─ Workers:   0=578 1=422
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      56.072153ms
├─ Worst:     310.635696ms
├─ Completed: 312.986145ms
├─ Workers:   0=571 1=429
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.293598ms
├─ Worst:     20.546186ms
├─ Completed: 82.379295ms
├─ Workers:   0=31 1=69
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.174368ms
├─ Worst:     24.123214ms
├─ Completed: 79.059527ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.43417ms
├─ Worst:     23.889032ms
├─ Completed: 94.933796ms
├─ Workers:   0=23 1=77
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.546419ms
├─ Worst:     26.801196ms
├─ Completed: 102.431949ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      2.202326ms
├─ Worst:     37.163844ms
├─ Completed: 130.883632ms
├─ Workers:   0=40 1=60
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      39.388696ms
├─ Worst:     344.586521ms
├─ Completed: 2.109940859s
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.246056ms
├─ Worst:     9.911669ms
├─ Completed: 52.70385ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.101094ms
├─ Worst:     6.066878ms
├─ Completed: 42.354102ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      77.996144ms
├─ Worst:     318.069492ms
├─ Completed: 2.112513353s
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.694172ms
├─ Worst:     7.939729ms
├─ Completed: 50.588976ms
├─ Workers:   0=39 1=61
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.329333ms
├─ Worst:     9.929977ms
├─ Completed: 54.350601ms
├─ Workers:   0=71 1=29
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      78.432502ms
├─ Worst:     355.653458ms
├─ Completed: 3.163005788s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      36.481558ms
├─ Worst:     311.056429ms
├─ Completed: 2.598186703s
├─ Workers:   0=96 1=4
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.352537ms
├─ Worst:     7.939118ms
├─ Completed: 51.980771ms
├─ Workers:   0=31 1=69
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      242.339821ms
├─ Worst:     2.361961091s
├─ Completed: 12.833618102s
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.100468ms
├─ Worst:     10.430319ms
├─ Completed: 62.13862ms
├─ Workers:   0=23 1=77
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      91.25233ms
├─ Worst:     952.71767ms
├─ Completed: 5.112023482s
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      968.188µs
├─ Worst:     8.941166ms
├─ Completed: 54.217961ms
├─ Workers:   0=40 1=60
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      124.454809ms
├─ Worst:     1.067167089s
├─ Completed: 6.512238943s
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.26209ms
├─ Worst:     9.42782ms
├─ Completed: 51.154147ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      108.358516ms
├─ Worst:     1.012262694s
├─ Completed: 5.832901474s
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.730696ms
├─ Worst:     19.789627ms
├─ Completed: 97.796616ms
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      129.975834ms
├─ Worst:     1.211609431s
├─ Completed: 7.268524296s
├─ Workers:   0=39 1=61
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.295127ms
├─ Worst:     16.718521ms
├─ Completed: 81.604509ms
├─ Workers:   0=75 1=25
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      64.825668ms
├─ Worst:     4.592339767s
├─ Completed: 4.593418752s
├─ Workers:   0=289 1=211
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      48.520188ms
├─ Worst:     4.540134627s
├─ Completed: 4.541335938s
├─ Workers:   0=215 1=285
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      42.548204ms
├─ Worst:     732.740071ms
├─ Completed: 4.442614416s
├─ Workers:   0=260 1=240
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      17.181888ms
├─ Worst:     1.047346706s
├─ Completed: 4.553589633s
├─ Workers:   0=289 1=211
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      11.098506ms
├─ Worst:     33.559705ms
├─ Completed: 6.497323778s
├─ Workers:   0=216 1=284
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      11.485448ms
├─ Worst:     28.39646ms
├─ Completed: 6.16844725s
├─ Workers:   0=259 1=241
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.087037ms
├─ Worst:     16.371758ms
├─ Completed: 52.303348ms
├─ Workers:   0=66 1=34
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.171765ms
├─ Worst:     8.590429ms
├─ Completed: 45.365929ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.198014ms
├─ Worst:     8.63129ms
├─ Completed: 47.699113ms
├─ Workers:   0=73 1=27
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.004019ms
├─ Worst:     7.318ms
├─ Completed: 41.008962ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      965.391µs
├─ Worst:     9.032918ms
├─ Completed: 43.332664ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      880.704µs
├─ Worst:     8.870654ms
├─ Completed: 52.355177ms
├─ Workers:   0=15 1=85
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      960.162µs
├─ Worst:     8.174247ms
├─ Completed: 42.984892ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      914.555µs
├─ Worst:     11.710443ms
├─ Completed: 53.48208ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      871.2µs
├─ Worst:     10.290018ms
├─ Completed: 47.612848ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.064109ms
├─ Worst:     9.218776ms
├─ Completed: 47.756024ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      66.31455ms
├─ Worst:     1.314822833s
├─ Completed: 6.887436982s
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      56.564935ms
├─ Worst:     4.564358228s
├─ Completed: 16.781956608s
├─ Workers:   0=50 1=50
└─ Errors:    0
```

---------------------------------------------------
Completed!
