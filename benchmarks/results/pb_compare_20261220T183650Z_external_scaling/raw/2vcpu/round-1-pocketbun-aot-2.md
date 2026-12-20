# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-2vcpu-pocketbun-aot-2
- timestamp: 2026-12-20T17:35:23.796Z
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
┌─ Best:      810.057µs
├─ Worst:     6.796454ms
├─ Completed: 16.716409ms
├─ Workers:   0=23 1=27
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.201626ms
├─ Worst:     6.955281ms
├─ Completed: 20.787668ms
├─ Workers:   0=15 1=35
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      947.995µs
├─ Worst:     3.347951ms
├─ Completed: 11.84556ms
├─ Workers:   0=5 1=20
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      909.557µs
├─ Worst:     3.538327ms
├─ Completed: 10.642833ms
├─ Workers:   0=12 1=13
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      113.864034ms
├─ Worst:     4.679287032s
├─ Completed: 8.070832094s
├─ Workers:   0=97 1=153
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      129.309584ms
├─ Worst:     3.936706397s
├─ Completed: 8.069116284s
├─ Workers:   0=153 1=97
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      20.671182ms
├─ Worst:     374.472439ms
├─ Completed: 799.364635ms
├─ Workers:   0=2230 1=2770
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      20.898354ms
├─ Worst:     486.189446ms
├─ Completed: 1.070885288s
├─ Workers:   0=2281 1=2719
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      16.100945ms
├─ Worst:     432.193857ms
├─ Completed: 2.238962668s
├─ Workers:   0=6677 1=5823
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      11.333801ms
├─ Worst:     557.77633ms
├─ Completed: 2.633154269s
├─ Workers:   0=6793 1=5707
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      8.740014ms
├─ Worst:     470.83952ms
├─ Completed: 3.91767079s
├─ Workers:   0=14216 1=10784
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      10.680849ms
├─ Worst:     636.671266ms
├─ Completed: 5.273535789s
├─ Workers:   0=12486 1=12514
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      11.09327ms
├─ Worst:     623.432621ms
├─ Completed: 7.865209845s
├─ Workers:   0=22094 1=27906
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      12.587285ms
├─ Worst:     656.807364ms
├─ Completed: 10.639427319s
├─ Workers:   0=22776 1=27224
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      169.124473ms
├─ Worst:     8.002048542s
├─ Completed: 8.002353801s
├─ Workers:   0=103 1=147
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      96.761282ms
├─ Worst:     1.158348789s
├─ Completed: 7.993780989s
├─ Workers:   0=112 1=138
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      36.964887ms
├─ Worst:     126.231457ms
├─ Completed: 128.535059ms
├─ Workers:   0=528 1=472
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      2.493978ms
├─ Worst:     27.769939ms
├─ Completed: 131.00366ms
├─ Workers:   0=433 1=567
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/4uqzsiwlftt5pwe`]
```
┌─ Best:      936.177µs
├─ Worst:     31.458983ms
├─ Completed: 115.819282ms
├─ Workers:   0=489 1=511
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/4uqzsiwlftt5pwe`]
```
┌─ Best:      46.931033ms
├─ Worst:     118.295222ms
├─ Completed: 121.243342ms
├─ Workers:   0=516 1=484
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      864.369µs
├─ Worst:     5.371462ms
├─ Completed: 1.054603261s
├─ Workers:   0=538 1=462
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      36.546338ms
├─ Worst:     231.671603ms
├─ Completed: 233.926301ms
├─ Workers:   0=481 1=519
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      51.965178ms
├─ Worst:     231.974237ms
├─ Completed: 234.74478ms
├─ Workers:   0=574 1=426
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      37.411037ms
├─ Worst:     257.20392ms
├─ Completed: 260.077738ms
├─ Workers:   0=575 1=425
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.537771ms
├─ Worst:     12.789027ms
├─ Completed: 64.952755ms
├─ Workers:   0=65 1=35
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.152511ms
├─ Worst:     13.244432ms
├─ Completed: 73.920761ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.55047ms
├─ Worst:     20.782129ms
├─ Completed: 81.132949ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.698783ms
├─ Worst:     26.85212ms
├─ Completed: 97.616889ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      837.859µs
├─ Worst:     10.288821ms
├─ Completed: 60.618711ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.488009ms
├─ Worst:     45.635346ms
├─ Completed: 147.375712ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      972.021µs
├─ Worst:     8.656669ms
├─ Completed: 52.379572ms
├─ Workers:   0=61 1=39
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.14482ms
├─ Worst:     8.334924ms
├─ Completed: 47.408471ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.48893ms
├─ Worst:     48.991029ms
├─ Completed: 151.562012ms
├─ Workers:   0=60 1=40
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.248405ms
├─ Worst:     7.445709ms
├─ Completed: 48.06606ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.656129ms
├─ Worst:     7.418738ms
├─ Completed: 45.02531ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      3.32672ms
├─ Worst:     51.139457ms
├─ Completed: 174.690738ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      5.072833ms
├─ Worst:     43.925838ms
├─ Completed: 163.547243ms
├─ Workers:   0=7 1=93
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.31712ms
├─ Worst:     7.65299ms
├─ Completed: 52.254523ms
├─ Workers:   0=64 1=36
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      20.045182ms
├─ Worst:     173.354289ms
├─ Completed: 1.029916524s
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.411531ms
├─ Worst:     10.604424ms
├─ Completed: 58.888342ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      7.932741ms
├─ Worst:     82.014473ms
├─ Completed: 408.522776ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.489898ms
├─ Worst:     10.601501ms
├─ Completed: 51.496924ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      11.715725ms
├─ Worst:     102.754238ms
├─ Completed: 636.301389ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.229767ms
├─ Worst:     8.99675ms
├─ Completed: 54.772888ms
├─ Workers:   0=61 1=39
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      8.053461ms
├─ Worst:     120.185643ms
├─ Completed: 562.211906ms
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.607325ms
├─ Worst:     18.916776ms
├─ Completed: 97.803799ms
├─ Workers:   0=61 1=39
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      10.40133ms
├─ Worst:     98.230572ms
├─ Completed: 561.96225ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.426013ms
├─ Worst:     15.630509ms
├─ Completed: 76.318194ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      891.249µs
├─ Worst:     4.220562ms
├─ Completed: 1.085917217s
├─ Workers:   0=473 1=527
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      24.113725ms
├─ Worst:     232.673178ms
├─ Completed: 234.365852ms
├─ Workers:   0=473 1=527
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      32.16877ms
├─ Worst:     209.64333ms
├─ Completed: 212.085981ms
├─ Workers:   0=570 1=430
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      39.161928ms
├─ Worst:     262.387269ms
├─ Completed: 264.266623ms
├─ Workers:   0=562 1=438
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.128476ms
├─ Worst:     12.834306ms
├─ Completed: 71.393823ms
├─ Workers:   0=37 1=63
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.021013ms
├─ Worst:     16.055297ms
├─ Completed: 75.643068ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.362026ms
├─ Worst:     21.000718ms
├─ Completed: 90.98282ms
├─ Workers:   0=28 1=72
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.470479ms
├─ Worst:     29.947031ms
├─ Completed: 101.802428ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.215917ms
├─ Worst:     16.197459ms
├─ Completed: 71.19753ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      6.392527ms
├─ Worst:     74.402965ms
├─ Completed: 353.365272ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      923.548µs
├─ Worst:     12.27188ms
├─ Completed: 55.402453ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.949582ms
├─ Worst:     7.278618ms
├─ Completed: 47.664776ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      6.70779ms
├─ Worst:     80.565706ms
├─ Completed: 362.347419ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.948648ms
├─ Worst:     7.399439ms
├─ Completed: 50.493968ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.043131ms
├─ Worst:     7.319058ms
├─ Completed: 48.568444ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      43.260588ms
├─ Worst:     104.384528ms
├─ Completed: 676.466957ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      12.56455ms
├─ Worst:     82.384048ms
├─ Completed: 519.933132ms
├─ Workers:   0=95 1=5
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      900.453µs
├─ Worst:     10.621661ms
├─ Completed: 56.149997ms
├─ Workers:   0=36 1=64
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      52.150848ms
├─ Worst:     421.888182ms
├─ Completed: 2.748788222s
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.451031ms
├─ Worst:     9.820768ms
├─ Completed: 57.499063ms
├─ Workers:   0=27 1=73
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      20.707657ms
├─ Worst:     174.277216ms
├─ Completed: 1.067534313s
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      910.808µs
├─ Worst:     10.22785ms
├─ Completed: 55.140439ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      29.980741ms
├─ Worst:     346.432585ms
├─ Completed: 1.649272851s
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.073092ms
├─ Worst:     9.711875ms
├─ Completed: 55.596344ms
├─ Workers:   0=40 1=60
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      19.81766ms
├─ Worst:     193.470118ms
├─ Completed: 1.0730158s
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.815859ms
├─ Worst:     26.143046ms
├─ Completed: 103.667392ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      24.733486ms
├─ Worst:     238.349928ms
├─ Completed: 1.35823614s
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.311692ms
├─ Worst:     19.23882ms
├─ Completed: 88.943396ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      838.881µs
├─ Worst:     4.902508ms
├─ Completed: 1.08248538s
├─ Workers:   0=510 1=490
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      35.988551ms
├─ Worst:     239.363652ms
├─ Completed: 241.899072ms
├─ Workers:   0=517 1=483
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.601275ms
├─ Worst:     212.303039ms
├─ Completed: 214.980952ms
├─ Workers:   0=430 1=570
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      39.439495ms
├─ Worst:     260.16517ms
├─ Completed: 262.649975ms
├─ Workers:   0=429 1=571
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.128455ms
├─ Worst:     16.715037ms
├─ Completed: 73.765399ms
├─ Workers:   0=37 1=63
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.14425ms
├─ Worst:     21.087679ms
├─ Completed: 79.828239ms
├─ Workers:   0=68 1=32
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.321756ms
├─ Worst:     10.045396ms
├─ Completed: 61.943263ms
├─ Workers:   0=75 1=25
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.779784ms
├─ Worst:     26.953003ms
├─ Completed: 103.34047ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.521166ms
├─ Worst:     23.208806ms
├─ Completed: 90.791311ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      21.173588ms
├─ Worst:     209.357852ms
├─ Completed: 1.219409937s
├─ Workers:   0=40 1=60
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.090582ms
├─ Worst:     8.135455ms
├─ Completed: 50.921811ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.225034ms
├─ Worst:     6.875061ms
├─ Completed: 47.12157ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      21.196191ms
├─ Worst:     225.243373ms
├─ Completed: 1.190903711s
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.407795ms
├─ Worst:     214.05493ms
├─ Completed: 252.831299ms
├─ Workers:   0=40 1=60
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.469137ms
├─ Worst:     8.037207ms
├─ Completed: 48.695756ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      22.584989ms
├─ Worst:     221.725738ms
├─ Completed: 1.247028479s
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.401159ms
├─ Worst:     125.239308ms
├─ Completed: 914.75433ms
├─ Workers:   0=70 1=30
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.163929ms
├─ Worst:     8.341684ms
├─ Completed: 50.02977ms
├─ Workers:   0=36 1=64
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      113.509318ms
├─ Worst:     1.042599987s
├─ Completed: 6.690853929s
├─ Workers:   0=70 1=30
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.556986ms
├─ Worst:     10.405778ms
├─ Completed: 60.409505ms
├─ Workers:   0=74 1=26
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      46.18891ms
├─ Worst:     460.135841ms
├─ Completed: 2.47170631s
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.501269ms
├─ Worst:     8.118221ms
├─ Completed: 50.675381ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      62.42941ms
├─ Worst:     600.89837ms
├─ Completed: 3.473328007s
├─ Workers:   0=40 1=60
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.291104ms
├─ Worst:     11.15702ms
├─ Completed: 56.492354ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      55.519898ms
├─ Worst:     545.759615ms
├─ Completed: 3.002323452s
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.76515ms
├─ Worst:     24.320663ms
├─ Completed: 98.573845ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      66.392219ms
├─ Worst:     648.07656ms
├─ Completed: 3.76877392s
├─ Workers:   0=38 1=62
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.777428ms
├─ Worst:     16.178875ms
├─ Completed: 81.6647ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      883.492µs
├─ Worst:     7.700783ms
├─ Completed: 1.1873545s
├─ Workers:   0=520 1=480
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      42.933866ms
├─ Worst:     244.394286ms
├─ Completed: 246.694992ms
├─ Workers:   0=519 1=481
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      44.125482ms
├─ Worst:     224.761855ms
├─ Completed: 227.067129ms
├─ Workers:   0=520 1=480
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      55.537645ms
├─ Worst:     259.651592ms
├─ Completed: 262.096206ms
├─ Workers:   0=520 1=480
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.104784ms
├─ Worst:     18.937552ms
├─ Completed: 68.743884ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      2.460127ms
├─ Worst:     19.054288ms
├─ Completed: 76.456443ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.856917ms
├─ Worst:     22.435583ms
├─ Completed: 88.76048ms
├─ Workers:   0=36 1=64
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      3.470529ms
├─ Worst:     28.814664ms
├─ Completed: 101.176297ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      2.389339ms
├─ Worst:     33.05347ms
├─ Completed: 130.654671ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      39.288724ms
├─ Worst:     358.67175ms
├─ Completed: 2.105037161s
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.618294ms
├─ Worst:     7.494061ms
├─ Completed: 50.019232ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.760923ms
├─ Worst:     7.492199ms
├─ Completed: 48.429937ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      39.396927ms
├─ Worst:     379.424578ms
├─ Completed: 2.137180069s
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.041753ms
├─ Worst:     7.237574ms
├─ Completed: 49.080738ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      979.866µs
├─ Worst:     8.09739ms
├─ Completed: 46.145795ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      44.626006ms
├─ Worst:     434.898187ms
├─ Completed: 2.593611658s
├─ Workers:   0=67 1=33
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      37.206026ms
├─ Worst:     330.053963ms
├─ Completed: 2.519124793s
├─ Workers:   0=94 1=6
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.909017ms
├─ Worst:     7.068119ms
├─ Completed: 48.759493ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      294.333876ms
├─ Worst:     1.507586085s
├─ Completed: 12.397521554s
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      855.929µs
├─ Worst:     9.970922ms
├─ Completed: 61.715413ms
├─ Workers:   0=35 1=65
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      95.750632ms
├─ Worst:     784.584769ms
├─ Completed: 4.905126166s
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      820.486µs
├─ Worst:     10.995045ms
├─ Completed: 54.893565ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      125.478271ms
├─ Worst:     979.500948ms
├─ Completed: 6.577193044s
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.168932ms
├─ Worst:     10.217755ms
├─ Completed: 54.512221ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      108.139839ms
├─ Worst:     1.063216258s
├─ Completed: 5.735340234s
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.842346ms
├─ Worst:     21.627585ms
├─ Completed: 103.566668ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      130.016177ms
├─ Worst:     1.27385102s
├─ Completed: 6.885229476s
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.38101ms
├─ Worst:     15.026821ms
├─ Completed: 76.197733ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      39.141603ms
├─ Worst:     1.247721502s
├─ Completed: 1.248800818s
├─ Workers:   0=289 1=211
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      28.653992ms
├─ Worst:     1.196830527s
├─ Completed: 1.198142935s
├─ Workers:   0=224 1=276
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      13.074699ms
├─ Worst:     177.877638ms
├─ Completed: 1.224612835s
├─ Workers:   0=234 1=266
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      4.688113ms
├─ Worst:     232.240434ms
├─ Completed: 1.243925082s
├─ Workers:   0=285 1=215
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.978417ms
├─ Worst:     10.153418ms
├─ Completed: 2.212876496s
├─ Workers:   0=223 1=277
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      3.190447ms
├─ Worst:     8.976875ms
├─ Completed: 2.140432139s
├─ Workers:   0=238 1=262
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.304425ms
├─ Worst:     16.87882ms
├─ Completed: 51.939174ms
├─ Workers:   0=64 1=36
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.020809ms
├─ Worst:     10.951841ms
├─ Completed: 47.359695ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.126999ms
├─ Worst:     7.993143ms
├─ Completed: 44.200956ms
├─ Workers:   0=72 1=28
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      976.472µs
├─ Worst:     7.888936ms
├─ Completed: 44.547276ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      917.032µs
├─ Worst:     8.763634ms
├─ Completed: 44.832407ms
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.892469ms
├─ Worst:     7.840994ms
├─ Completed: 48.331608ms
├─ Workers:   0=31 1=69
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      873.955µs
├─ Worst:     8.35031ms
├─ Completed: 44.320549ms
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.522551ms
├─ Worst:     8.514117ms
├─ Completed: 44.786861ms
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      845.773µs
├─ Worst:     10.021215ms
├─ Completed: 46.314371ms
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.043571ms
├─ Worst:     9.939252ms
├─ Completed: 49.924225ms
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      65.125249ms
├─ Worst:     1.433082936s
├─ Completed: 6.909623291s
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      123.321808ms
├─ Worst:     4.116408872s
├─ Completed: 16.542213733s
├─ Workers:   0=48 1=52
└─ Errors:    0
```

---------------------------------------------------
Completed!
