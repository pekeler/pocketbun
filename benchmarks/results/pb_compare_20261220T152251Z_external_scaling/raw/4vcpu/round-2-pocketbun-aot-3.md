# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-4vcpu-pocketbun-aot-3
- timestamp: 2026-12-20T13:46:41.305Z
- tests: create,auth,search,custom,delete
- benchmark source: 76f31672094d015f272fbbcf6b5fe3551299f92b
- server mode: aot
- server workers: 3
- load generator: http://load-generator:19102
- benchmark target host: application-host
- warmup request target/cap: 1000
## Creating organizations (100)
#### Creating 50 organizations [reqs:50, conc:10, rule:`""`]
```
┌─ Best:      828.738µs
├─ Worst:     8.659797ms
├─ Completed: 15.389038ms
├─ Workers:   0=26 1=24
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.617977ms
├─ Worst:     7.200038ms
├─ Completed: 15.552364ms
├─ Workers:   0=25 1=25
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      838.513µs
├─ Worst:     4.185286ms
├─ Completed: 10.026537ms
├─ Workers:   0=9 1=10 2=6
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      838.174µs
├─ Worst:     3.039349ms
├─ Completed: 8.931958ms
├─ Workers:   0=8 1=9 2=8
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      96.713322ms
├─ Worst:     3.521321539s
├─ Completed: 4.052938787s
├─ Workers:   0=71 1=80 2=99
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      147.350548ms
├─ Worst:     2.713097066s
├─ Completed: 4.051882856s
├─ Workers:   0=95 1=97 2=58
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      460.825µs
├─ Worst:     461.933623ms
├─ Completed: 485.705641ms
├─ Workers:   0=2237 1=1601 2=1162
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      2.93324ms
├─ Worst:     464.988026ms
├─ Completed: 662.369578ms
├─ Workers:   0=2191 1=1604 2=1205
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      11.648712ms
├─ Worst:     228.869246ms
├─ Completed: 1.088408095s
├─ Workers:   0=4248 1=4107 2=4145
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      8.920151ms
├─ Worst:     425.144392ms
├─ Completed: 1.602250792s
├─ Workers:   0=4363 1=3796 2=4341
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      5.263079ms
├─ Worst:     399.984754ms
├─ Completed: 2.285254601s
├─ Workers:   0=8603 1=7429 2=8968
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      9.205251ms
├─ Worst:     537.755457ms
├─ Completed: 3.167111677s
├─ Workers:   0=8589 1=7665 2=8746
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      622.268µs
├─ Worst:     427.99716ms
├─ Completed: 4.295527914s
├─ Workers:   0=16346 1=16207 2=17447
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      12.996052ms
├─ Worst:     322.714145ms
├─ Completed: 6.170238893s
├─ Workers:   0=16785 1=16526 2=16689
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      146.818808ms
├─ Worst:     4.081767075s
├─ Completed: 4.082152776s
├─ Workers:   0=96 1=77 2=77
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      63.687719ms
├─ Worst:     480.982385ms
├─ Completed: 4.018636282s
├─ Workers:   0=78 1=86 2=86
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      63.353327ms
├─ Worst:     103.606959ms
├─ Completed: 105.719532ms
├─ Workers:   0=310 1=362 2=328
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      668.218µs
├─ Worst:     36.644955ms
├─ Completed: 99.150224ms
├─ Workers:   0=258 1=369 2=373
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/pnozpaqh59wtmvo`]
```
┌─ Best:      1.69206ms
├─ Worst:     35.700362ms
├─ Completed: 104.366484ms
├─ Workers:   0=316 1=361 2=323
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/pnozpaqh59wtmvo`]
```
┌─ Best:      58.218951ms
├─ Worst:     88.625105ms
├─ Completed: 90.663416ms
├─ Workers:   0=380 1=309 2=311
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      575.327µs
├─ Worst:     4.257494ms
├─ Completed: 1.0651221s
├─ Workers:   0=385 1=441 2=174
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      44.714843ms
├─ Worst:     152.995023ms
├─ Completed: 154.951942ms
├─ Workers:   0=274 1=329 2=397
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.699697ms
├─ Worst:     149.341909ms
├─ Completed: 151.547542ms
├─ Workers:   0=412 1=310 2=278
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      50.774503ms
├─ Worst:     160.117415ms
├─ Completed: 162.933287ms
├─ Workers:   0=412 1=311 2=277
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.4669ms
├─ Worst:     13.513982ms
├─ Completed: 64.076105ms
├─ Workers:   1=60 2=40
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.065416ms
├─ Worst:     11.663864ms
├─ Completed: 56.384557ms
├─ Workers:   0=24 1=37 2=39
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.409894ms
├─ Worst:     10.753542ms
├─ Completed: 58.349387ms
├─ Workers:   0=25 1=36 2=39
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.477015ms
├─ Worst:     15.077539ms
├─ Completed: 76.153815ms
├─ Workers:   0=19 1=42 2=39
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.333519ms
├─ Worst:     8.379826ms
├─ Completed: 47.285577ms
├─ Workers:   0=24 1=49 2=27
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.946263ms
├─ Worst:     44.853783ms
├─ Completed: 126.250576ms
├─ Workers:   0=22 1=48 2=30
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      954.258µs
├─ Worst:     6.453394ms
├─ Completed: 39.174306ms
├─ Workers:   0=17 1=52 2=31
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      896.23µs
├─ Worst:     6.24564ms
├─ Completed: 38.976527ms
├─ Workers:   0=21 1=51 2=28
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.731566ms
├─ Worst:     47.227799ms
├─ Completed: 143.128317ms
├─ Workers:   0=22 1=48 2=30
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      989.471µs
├─ Worst:     6.428797ms
├─ Completed: 33.80808ms
├─ Workers:   0=31 1=29 2=40
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.120665ms
├─ Worst:     6.541927ms
├─ Completed: 34.328435ms
├─ Workers:   0=53 2=47
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      2.483832ms
├─ Worst:     40.643059ms
├─ Completed: 134.349269ms
├─ Workers:   0=69 2=31
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      8.326464ms
├─ Worst:     25.321303ms
├─ Completed: 150.9552ms
├─ Workers:   0=85 1=7 2=8
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.50705ms
├─ Worst:     4.882016ms
├─ Completed: 36.619776ms
├─ Workers:   0=3 1=58 2=39
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      13.129122ms
├─ Worst:     134.796814ms
├─ Completed: 661.507378ms
├─ Workers:   0=26 1=37 2=37
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      776.711µs
├─ Worst:     9.245701ms
├─ Completed: 38.372057ms
├─ Workers:   0=24 1=36 2=40
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      5.512847ms
├─ Worst:     69.289081ms
├─ Completed: 285.868578ms
├─ Workers:   0=20 1=42 2=38
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.470946ms
├─ Worst:     6.761648ms
├─ Completed: 37.610199ms
├─ Workers:   0=23 1=50 2=27
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      8.486248ms
├─ Worst:     89.256086ms
├─ Completed: 486.371524ms
├─ Workers:   0=21 1=48 2=31
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.288472ms
├─ Worst:     6.88851ms
├─ Completed: 35.563124ms
├─ Workers:   0=18 1=52 2=30
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      5.695061ms
├─ Worst:     70.309289ms
├─ Completed: 334.938725ms
├─ Workers:   0=21 1=50 2=29
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.512638ms
├─ Worst:     23.244544ms
├─ Completed: 82.426747ms
├─ Workers:   0=21 1=49 2=30
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      7.111125ms
├─ Worst:     78.533009ms
├─ Completed: 392.437801ms
├─ Workers:   0=35 1=23 2=42
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.378477ms
├─ Worst:     13.81094ms
├─ Completed: 65.235713ms
├─ Workers:   0=54 2=46
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      793.005µs
├─ Worst:     3.748519ms
├─ Completed: 1.074137844s
├─ Workers:   0=307 1=384 2=309
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      48.568159ms
├─ Worst:     139.794804ms
├─ Completed: 141.860035ms
├─ Workers:   0=355 1=310 2=335
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      22.823589ms
├─ Worst:     135.963081ms
├─ Completed: 137.686337ms
├─ Workers:   0=294 1=379 2=327
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      36.401228ms
├─ Worst:     144.377529ms
├─ Completed: 147.100331ms
├─ Workers:   0=294 1=379 2=327
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.541573ms
├─ Worst:     10.457346ms
├─ Completed: 48.496001ms
├─ Workers:   0=34 1=34 2=32
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.485578ms
├─ Worst:     12.866046ms
├─ Completed: 61.755469ms
├─ Workers:   0=47 1=20 2=33
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.428892ms
├─ Worst:     14.657345ms
├─ Completed: 72.969826ms
├─ Workers:   0=44 1=27 2=29
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.714563ms
├─ Worst:     15.772104ms
├─ Completed: 73.486686ms
├─ Workers:   0=29 1=33 2=38
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      904.503µs
├─ Worst:     10.472669ms
├─ Completed: 56.193769ms
├─ Workers:   0=38 1=31 2=31
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      5.128938ms
├─ Worst:     67.059151ms
├─ Completed: 264.937081ms
├─ Workers:   0=31 1=35 2=34
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      883.941µs
├─ Worst:     11.038611ms
├─ Completed: 39.068596ms
├─ Workers:   0=38 1=30 2=32
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.166298ms
├─ Worst:     5.160816ms
├─ Completed: 28.646994ms
├─ Workers:   0=34 1=33 2=33
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.482508ms
├─ Worst:     74.325608ms
├─ Completed: 228.615053ms
├─ Workers:   0=34 1=33 2=33
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.392137ms
├─ Worst:     6.461085ms
├─ Completed: 37.13939ms
├─ Workers:   0=37 1=31 2=32
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.36696ms
├─ Worst:     8.303761ms
├─ Completed: 38.197794ms
├─ Workers:   0=32 1=36 2=32
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      5.074216ms
├─ Worst:     84.569975ms
├─ Completed: 353.147541ms
├─ Workers:   0=14 1=40 2=46
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      9.72903ms
├─ Worst:     61.879767ms
├─ Completed: 294.597642ms
├─ Workers:   0=5 1=74 2=21
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.16145ms
├─ Worst:     10.703197ms
├─ Completed: 42.533397ms
├─ Workers:   0=35 1=34 2=31
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      32.719129ms
├─ Worst:     353.384028ms
├─ Completed: 1.780059183s
├─ Workers:   0=45 1=23 2=32
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.120108ms
├─ Worst:     9.944414ms
├─ Completed: 46.340013ms
├─ Workers:   0=44 1=26 2=30
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      10.654473ms
├─ Worst:     103.247167ms
├─ Completed: 613.545181ms
├─ Workers:   0=29 1=33 2=38
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.205507ms
├─ Worst:     5.96ms
├─ Completed: 36.623803ms
├─ Workers:   0=38 1=31 2=31
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      18.516659ms
├─ Worst:     145.126737ms
├─ Completed: 912.304193ms
├─ Workers:   0=33 1=33 2=34
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.010313ms
├─ Worst:     5.437083ms
├─ Completed: 28.354634ms
├─ Workers:   0=37 1=30 2=33
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      10.670199ms
├─ Worst:     119.900118ms
├─ Completed: 617.596065ms
├─ Workers:   0=35 1=34 2=31
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.590977ms
├─ Worst:     13.201832ms
├─ Completed: 72.542033ms
├─ Workers:   0=33 1=32 2=35
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      14.404263ms
├─ Worst:     120.952654ms
├─ Completed: 743.298706ms
├─ Workers:   0=36 1=33 2=31
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.306679ms
├─ Worst:     13.697068ms
├─ Completed: 63.923456ms
├─ Workers:   0=35 1=32 2=33
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      645.723µs
├─ Worst:     5.110571ms
├─ Completed: 1.095335944s
├─ Workers:   0=314 1=360 2=326
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.829641ms
├─ Worst:     150.710321ms
├─ Completed: 153.439283ms
├─ Workers:   0=309 1=363 2=328
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      42.486436ms
├─ Worst:     133.298036ms
├─ Completed: 136.180498ms
├─ Workers:   0=356 1=319 2=325
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      36.701389ms
├─ Worst:     167.553979ms
├─ Completed: 170.602052ms
├─ Workers:   0=356 1=324 2=320
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.819562ms
├─ Worst:     11.447007ms
├─ Completed: 53.421683ms
├─ Workers:   0=33 1=48 2=19
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.05671ms
├─ Worst:     14.883503ms
├─ Completed: 66.912592ms
├─ Workers:   0=31 1=43 2=26
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      991.882µs
├─ Worst:     15.425758ms
├─ Completed: 84.650118ms
├─ Workers:   0=15 1=45 2=40
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.068588ms
├─ Worst:     27.283149ms
├─ Completed: 81.579759ms
├─ Workers:   0=28 1=38 2=34
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.538775ms
├─ Worst:     16.097018ms
├─ Completed: 72.460128ms
├─ Workers:   0=37 1=33 2=30
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      17.734954ms
├─ Worst:     180.603893ms
├─ Completed: 782.030667ms
├─ Workers:   0=34 1=37 2=29
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.026293ms
├─ Worst:     7.488427ms
├─ Completed: 38.304901ms
├─ Workers:   0=36 1=32 2=32
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      938.562µs
├─ Worst:     8.894792ms
├─ Completed: 36.304141ms
├─ Workers:   0=35 1=36 2=29
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      17.679459ms
├─ Worst:     137.518942ms
├─ Completed: 727.680175ms
├─ Workers:   0=36 1=32 2=32
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.114157ms
├─ Worst:     9.968238ms
├─ Completed: 43.573888ms
├─ Workers:   0=35 1=36 2=29
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.10278ms
├─ Worst:     8.445367ms
├─ Completed: 38.334205ms
├─ Workers:   0=36 1=33 2=31
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      16.101104ms
├─ Worst:     163.464828ms
├─ Completed: 823.877977ms
├─ Workers:   0=35 1=35 2=30
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      15.950978ms
├─ Worst:     125.422681ms
├─ Completed: 694.288326ms
├─ Workers:   0=27 1=13 2=60
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      747.905µs
├─ Worst:     6.197864ms
├─ Completed: 24.748544ms
├─ Workers:   0=34 1=45 2=21
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      83.323883ms
├─ Worst:     683.491462ms
├─ Completed: 3.488555248s
├─ Workers:   0=27 1=44 2=29
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.24897ms
├─ Worst:     8.24782ms
├─ Completed: 45.763683ms
├─ Workers:   0=16 1=44 2=40
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      31.901336ms
├─ Worst:     391.68463ms
├─ Completed: 1.588956139s
├─ Workers:   0=28 1=36 2=36
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      989.208µs
├─ Worst:     9.958584ms
├─ Completed: 42.409447ms
├─ Workers:   0=37 1=36 2=27
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      44.405399ms
├─ Worst:     514.028891ms
├─ Completed: 2.269086915s
├─ Workers:   0=35 1=36 2=29
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.133515ms
├─ Worst:     8.129912ms
├─ Completed: 35.608835ms
├─ Workers:   0=37 1=30 2=33
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      42.144016ms
├─ Worst:     437.072227ms
├─ Completed: 1.84853977s
├─ Workers:   0=33 1=39 2=28
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.973259ms
├─ Worst:     27.059521ms
├─ Completed: 103.04947ms
├─ Workers:   0=36 1=30 2=34
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      48.742475ms
├─ Worst:     563.431049ms
├─ Completed: 2.315826476s
├─ Workers:   0=35 1=36 2=29
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.374287ms
├─ Worst:     14.814919ms
├─ Completed: 65.747879ms
├─ Workers:   0=39 1=32 2=29
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      626.032µs
├─ Worst:     8.092095ms
├─ Completed: 1.173281965s
├─ Workers:   0=306 1=358 2=336
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      35.109123ms
├─ Worst:     156.592458ms
├─ Completed: 159.223246ms
├─ Workers:   0=313 1=352 2=335
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      20.984422ms
├─ Worst:     132.320439ms
├─ Completed: 134.152757ms
├─ Workers:   0=315 1=344 2=341
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.646407ms
├─ Worst:     151.206425ms
├─ Completed: 153.985245ms
├─ Workers:   0=315 1=344 2=341
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.916443ms
├─ Worst:     14.818504ms
├─ Completed: 53.692322ms
├─ Workers:   0=33 1=35 2=32
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.12981ms
├─ Worst:     18.983962ms
├─ Completed: 66.636066ms
├─ Workers:   0=38 1=45 2=17
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.175879ms
├─ Worst:     25.145462ms
├─ Completed: 78.510602ms
├─ Workers:   0=26 1=33 2=41
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.536471ms
├─ Worst:     19.45523ms
├─ Completed: 73.469526ms
├─ Workers:   0=26 1=36 2=38
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.683302ms
├─ Worst:     26.937058ms
├─ Completed: 99.585048ms
├─ Workers:   0=45 1=25 2=30
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      32.14251ms
├─ Worst:     218.856666ms
├─ Completed: 1.361973748s
├─ Workers:   0=30 1=33 2=37
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      877.009µs
├─ Worst:     8.318276ms
├─ Completed: 40.673304ms
├─ Workers:   0=33 1=31 2=36
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.084782ms
├─ Worst:     4.549214ms
├─ Completed: 24.909377ms
├─ Workers:   0=30 1=31 2=39
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      31.1531ms
├─ Worst:     288.196299ms
├─ Completed: 1.535304199s
├─ Workers:   0=27 1=41 2=32
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.423922ms
├─ Worst:     6.742885ms
├─ Completed: 37.24136ms
├─ Workers:   0=33 1=31 2=36
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.245784ms
├─ Worst:     5.264971ms
├─ Completed: 35.420241ms
├─ Workers:   0=32 1=34 2=34
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      32.944046ms
├─ Worst:     249.532569ms
├─ Completed: 1.497877008s
├─ Workers:   0=33 1=31 2=36
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      27.305893ms
├─ Worst:     270.894267ms
├─ Completed: 1.413035161s
├─ Workers:   0=31 1=51 2=18
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.510643ms
├─ Worst:     4.825901ms
├─ Completed: 31.568075ms
├─ Workers:   0=34 1=35 2=31
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      213.871755ms
├─ Worst:     1.188034061s
├─ Completed: 7.648504921s
├─ Workers:   0=36 1=45 2=19
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.1766ms
├─ Worst:     10.312196ms
├─ Completed: 42.876588ms
├─ Workers:   0=26 1=33 2=41
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      63.164182ms
├─ Worst:     772.421519ms
├─ Completed: 3.110162016s
├─ Workers:   0=30 1=34 2=36
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.174767ms
├─ Worst:     6.716946ms
├─ Completed: 35.658569ms
├─ Workers:   0=41 1=28 2=31
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      87.284942ms
├─ Worst:     1.052419976s
├─ Completed: 4.274263579s
├─ Workers:   0=32 1=31 2=37
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.104471ms
├─ Worst:     7.721177ms
├─ Completed: 38.626254ms
├─ Workers:   0=31 1=31 2=38
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      87.632314ms
├─ Worst:     568.448969ms
├─ Completed: 3.656210793s
├─ Workers:   0=31 1=33 2=36
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.571715ms
├─ Worst:     23.885176ms
├─ Completed: 90.563586ms
├─ Workers:   0=28 1=39 2=33
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      99.807141ms
├─ Worst:     960.404997ms
├─ Completed: 4.546743503s
├─ Workers:   0=32 1=32 2=36
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.764514ms
├─ Worst:     12.466276ms
├─ Completed: 61.396994ms
├─ Workers:   0=31 1=33 2=36
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      48.182442ms
├─ Worst:     2.553417878s
├─ Completed: 2.554409169s
├─ Workers:   0=161 1=196 2=143
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      34.93378ms
├─ Worst:     2.441874239s
├─ Completed: 2.443445684s
├─ Workers:   0=164 1=156 2=180
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      10.552466ms
├─ Worst:     423.517394ms
├─ Completed: 2.413613089s
├─ Workers:   0=149 1=190 2=161
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      9.61023ms
├─ Worst:     562.425194ms
├─ Completed: 2.320812176s
├─ Workers:   0=158 1=201 2=141
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      9.210308ms
├─ Worst:     41.963414ms
├─ Completed: 10.243620235s
├─ Workers:   0=164 1=139 2=197
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      11.530799ms
├─ Worst:     32.40201ms
├─ Completed: 11.56185788s
├─ Workers:   0=146 1=212 2=142
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      957.701µs
├─ Worst:     13.537587ms
├─ Completed: 43.58836ms
├─ Workers:   0=29 1=28 2=43
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      915.758µs
├─ Worst:     7.54364ms
├─ Completed: 34.94071ms
├─ Workers:   0=29 1=44 2=27
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      746.343µs
├─ Worst:     8.965488ms
├─ Completed: 41.611476ms
├─ Workers:   0=48 1=35 2=17
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      855.948µs
├─ Worst:     9.433603ms
├─ Completed: 39.028238ms
├─ Workers:   0=28 1=44 2=28
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      736.709µs
├─ Worst:     8.247399ms
├─ Completed: 37.967783ms
├─ Workers:   0=42 1=11 2=47
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      773.513µs
├─ Worst:     7.932385ms
├─ Completed: 43.496071ms
├─ Workers:   0=39 1=8 2=53
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      837.64µs
├─ Worst:     10.96011ms
├─ Completed: 36.513826ms
├─ Workers:   0=28 1=33 2=39
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      833.305µs
├─ Worst:     6.847322ms
├─ Completed: 35.518527ms
├─ Workers:   0=27 1=44 2=29
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      915.357µs
├─ Worst:     8.737857ms
├─ Completed: 39.446098ms
├─ Workers:   0=27 1=44 2=29
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      881.186µs
├─ Worst:     14.629199ms
├─ Completed: 49.147893ms
├─ Workers:   0=28 1=43 2=29
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      64.458131ms
├─ Worst:     2.647023241s
├─ Completed: 8.214298675s
├─ Workers:   0=39 1=32 2=29
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      89.7229ms
├─ Worst:     7.658640872s
├─ Completed: 18.491751361s
├─ Workers:   0=26 1=46 2=28
└─ Errors:    0
```

---------------------------------------------------
Completed!
