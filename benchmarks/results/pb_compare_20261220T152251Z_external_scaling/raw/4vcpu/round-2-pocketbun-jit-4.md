# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-4vcpu-pocketbun-jit-4
- timestamp: 2026-12-20T14:00:24.026Z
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
┌─ Best:      812.745µs
├─ Worst:     9.449676ms
├─ Completed: 20.652776ms
├─ Workers:   0=13 1=22 3=15
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.103141ms
├─ Worst:     10.736967ms
├─ Completed: 24.892344ms
├─ Workers:   0=18 1=12 3=20
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      960.296µs
├─ Worst:     6.016234ms
├─ Completed: 14.311172ms
├─ Workers:   0=8 3=17
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.024503ms
├─ Worst:     6.293302ms
├─ Completed: 19.086355ms
├─ Workers:   0=5 1=4 2=1 3=15
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      129.020635ms
├─ Worst:     2.42180531s
├─ Completed: 4.11829795s
├─ Workers:   0=51 1=51 2=53 3=95
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      194.819418ms
├─ Worst:     2.358228262s
├─ Completed: 4.11569612s
├─ Workers:   0=70 1=67 2=76 3=37
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      504.561µs
├─ Worst:     451.457885ms
├─ Completed: 568.9822ms
├─ Workers:   0=1409 1=1359 2=808 3=1424
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      3.264989ms
├─ Worst:     407.043719ms
├─ Completed: 689.920017ms
├─ Workers:   0=1138 1=1282 2=1291 3=1289
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      665.072µs
├─ Worst:     622.266019ms
├─ Completed: 1.274860279s
├─ Workers:   0=3566 1=2741 2=2724 3=3469
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      616.359µs
├─ Worst:     658.501341ms
├─ Completed: 1.861098227s
├─ Workers:   0=2821 1=3443 2=3439 3=2797
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      3.379842ms
├─ Worst:     491.017287ms
├─ Completed: 1.999730023s
├─ Workers:   0=5386 1=6179 2=6554 3=6881
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      682.398µs
├─ Worst:     636.193751ms
├─ Completed: 2.775203817s
├─ Workers:   0=4868 1=6217 2=6776 3=7139
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      1.394902ms
├─ Worst:     465.367813ms
├─ Completed: 3.881234726s
├─ Workers:   0=11952 1=13017 2=12119 3=12912
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.417265ms
├─ Worst:     677.658183ms
├─ Completed: 5.06390455s
├─ Workers:   0=13180 1=11353 2=14110 3=11357
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      293.16592ms
├─ Worst:     4.031608161s
├─ Completed: 4.032082065s
├─ Workers:   0=62 1=64 2=60 3=64
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      63.936558ms
├─ Worst:     414.974088ms
├─ Completed: 4.075053396s
├─ Workers:   0=78 1=63 2=69 3=40
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      43.002188ms
├─ Worst:     94.863814ms
├─ Completed: 97.64941ms
├─ Workers:   0=237 1=252 2=230 3=281
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      702.739µs
├─ Worst:     26.674138ms
├─ Completed: 79.115075ms
├─ Workers:   0=186 1=246 2=261 3=307
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/6gj4j0hk102ws10`]
```
┌─ Best:      769.009µs
├─ Worst:     22.406208ms
├─ Completed: 77.379422ms
├─ Workers:   0=279 1=279 2=195 3=247
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/6gj4j0hk102ws10`]
```
┌─ Best:      30.982438ms
├─ Worst:     79.79545ms
├─ Completed: 81.908324ms
├─ Workers:   0=290 1=254 2=217 3=239
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      532.111µs
├─ Worst:     4.885241ms
├─ Completed: 919.254617ms
├─ Workers:   0=144 1=290 2=285 3=281
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      46.059293ms
├─ Worst:     151.666603ms
├─ Completed: 153.671315ms
├─ Workers:   0=268 1=244 2=231 3=257
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      47.88202ms
├─ Worst:     127.936272ms
├─ Completed: 129.766459ms
├─ Workers:   0=283 1=279 2=262 3=176
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      40.86618ms
├─ Worst:     157.773114ms
├─ Completed: 160.368905ms
├─ Workers:   0=284 1=279 2=261 3=176
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.490185ms
├─ Worst:     20.246804ms
├─ Completed: 72.415623ms
├─ Workers:   0=41 1=16 2=21 3=22
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.324095ms
├─ Worst:     12.640304ms
├─ Completed: 66.908056ms
├─ Workers:   0=27 1=23 2=17 3=33
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.127869ms
├─ Worst:     17.832216ms
├─ Completed: 67.736072ms
├─ Workers:   0=25 1=20 2=18 3=37
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      2.022406ms
├─ Worst:     25.665868ms
├─ Completed: 96.110482ms
├─ Workers:   0=16 1=9 2=26 3=49
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.339578ms
├─ Worst:     7.61324ms
├─ Completed: 41.96774ms
├─ Workers:   0=23 1=12 2=29 3=36
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.118212ms
├─ Worst:     38.243178ms
├─ Completed: 130.142976ms
├─ Workers:   0=21 1=20 2=26 3=33
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      913.827µs
├─ Worst:     8.372104ms
├─ Completed: 30.387933ms
├─ Workers:   0=24 1=19 2=22 3=35
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      801.588µs
├─ Worst:     8.140565ms
├─ Completed: 34.397303ms
├─ Workers:   0=34 1=14 2=17 3=35
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.905242ms
├─ Worst:     39.234902ms
├─ Completed: 116.778542ms
├─ Workers:   0=27 1=17 2=18 3=38
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.099267ms
├─ Worst:     6.363006ms
├─ Completed: 36.208622ms
├─ Workers:   0=21 1=33 2=31 3=15
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      951.363µs
├─ Worst:     9.840567ms
├─ Completed: 43.395431ms
├─ Workers:   0=16 1=41 2=43
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.805059ms
├─ Worst:     34.470964ms
├─ Completed: 115.989382ms
├─ Workers:   0=28 1=32 2=40
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.559048ms
├─ Worst:     28.326197ms
├─ Completed: 137.071986ms
├─ Workers:   0=24 1=73 2=1 3=2
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      904.613µs
├─ Worst:     8.998748ms
├─ Completed: 42.810249ms
├─ Workers:   0=39 1=17 2=22 3=22
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      13.154759ms
├─ Worst:     138.033663ms
├─ Completed: 598.044776ms
├─ Workers:   0=28 1=24 2=16 3=32
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.071234ms
├─ Worst:     10.671338ms
├─ Completed: 43.158263ms
├─ Workers:   0=26 1=18 2=19 3=37
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      4.047528ms
├─ Worst:     65.308394ms
├─ Completed: 291.277885ms
├─ Workers:   0=15 1=10 2=25 3=50
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      892.744µs
├─ Worst:     12.902318ms
├─ Completed: 45.921697ms
├─ Workers:   0=22 1=13 2=30 3=35
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      6.955239ms
├─ Worst:     79.635801ms
├─ Completed: 353.686992ms
├─ Workers:   0=22 1=19 2=25 3=34
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.072145ms
├─ Worst:     5.823144ms
├─ Completed: 33.786925ms
├─ Workers:   0=24 1=19 2=22 3=35
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      5.450582ms
├─ Worst:     56.164558ms
├─ Completed: 279.197414ms
├─ Workers:   0=35 1=13 2=17 3=35
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.67886ms
├─ Worst:     17.538222ms
├─ Completed: 74.154683ms
├─ Workers:   0=26 1=19 2=19 3=36
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      9.82941ms
├─ Worst:     84.380359ms
├─ Completed: 321.928544ms
├─ Workers:   0=20 1=34 2=31 3=15
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.406028ms
├─ Worst:     15.148373ms
├─ Completed: 62.45679ms
├─ Workers:   0=18 1=40 2=42
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      713.185µs
├─ Worst:     3.37206ms
├─ Completed: 1.02157224s
├─ Workers:   0=263 1=236 2=216 3=285
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      31.556584ms
├─ Worst:     134.633722ms
├─ Completed: 137.135041ms
├─ Workers:   0=242 1=280 2=249 3=229
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.022412ms
├─ Worst:     121.86236ms
├─ Completed: 124.125341ms
├─ Workers:   0=293 1=257 2=230 3=220
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      42.586562ms
├─ Worst:     165.655479ms
├─ Completed: 167.833651ms
├─ Workers:   0=290 1=258 2=232 3=220
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.31385ms
├─ Worst:     9.756429ms
├─ Completed: 52.022988ms
├─ Workers:   0=23 1=37 2=30 3=10
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.358478ms
├─ Worst:     10.573991ms
├─ Completed: 59.93573ms
├─ Workers:   0=21 1=32 2=31 3=16
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.851169ms
├─ Worst:     11.919087ms
├─ Completed: 57.914995ms
├─ Workers:   0=24 1=21 2=26 3=29
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.460479ms
├─ Worst:     15.945654ms
├─ Completed: 76.914461ms
├─ Workers:   0=26 1=21 2=24 3=29
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      2.029338ms
├─ Worst:     10.969157ms
├─ Completed: 49.424014ms
├─ Workers:   0=25 1=20 2=24 3=31
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      4.59355ms
├─ Worst:     69.531678ms
├─ Completed: 242.109427ms
├─ Workers:   0=30 1=23 2=26 3=21
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.13571ms
├─ Worst:     9.923621ms
├─ Completed: 36.747925ms
├─ Workers:   0=30 1=28 2=23 3=19
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.402263ms
├─ Worst:     7.730768ms
├─ Completed: 34.017181ms
├─ Workers:   0=29 1=25 2=29 3=17
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.880576ms
├─ Worst:     76.530343ms
├─ Completed: 289.96034ms
├─ Workers:   0=32 1=28 2=34 3=6
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      939.305µs
├─ Worst:     6.526963ms
├─ Completed: 32.745696ms
├─ Workers:   0=26 1=23 2=33 3=18
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      864.863µs
├─ Worst:     8.395568ms
├─ Completed: 28.462872ms
├─ Workers:   0=30 1=27 2=28 3=15
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      8.002146ms
├─ Worst:     96.264465ms
├─ Completed: 390.509931ms
├─ Workers:   0=29 1=41 3=30
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      14.080814ms
├─ Worst:     71.948959ms
├─ Completed: 346.346973ms
├─ Workers:   0=1 1=5 2=2 3=92
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      930.352µs
├─ Worst:     7.366388ms
├─ Completed: 34.59379ms
├─ Workers:   0=24 1=36 2=29 3=11
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      52.132494ms
├─ Worst:     265.524424ms
├─ Completed: 1.600959257s
├─ Workers:   0=20 1=33 2=31 3=16
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.177535ms
├─ Worst:     12.857211ms
├─ Completed: 44.559685ms
├─ Workers:   0=24 1=20 2=27 3=29
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      19.250332ms
├─ Worst:     120.91984ms
├─ Completed: 563.679901ms
├─ Workers:   0=26 1=21 2=23 3=30
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      904.913µs
├─ Worst:     6.894267ms
├─ Completed: 32.471913ms
├─ Workers:   0=27 1=19 2=23 3=31
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      18.824871ms
├─ Worst:     133.958875ms
├─ Completed: 818.85322ms
├─ Workers:   0=29 1=25 2=26 3=20
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.060368ms
├─ Worst:     5.764905ms
├─ Completed: 30.418188ms
├─ Workers:   0=30 1=27 2=24 3=19
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      16.260969ms
├─ Worst:     112.778665ms
├─ Completed: 636.516869ms
├─ Workers:   0=29 1=25 2=29 3=17
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.724749ms
├─ Worst:     13.695203ms
├─ Completed: 73.054486ms
├─ Workers:   0=31 1=28 2=35 3=6
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      17.612705ms
├─ Worst:     144.208667ms
├─ Completed: 752.751691ms
├─ Workers:   0=27 1=23 2=32 3=18
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.542735ms
├─ Worst:     17.047554ms
├─ Completed: 64.269669ms
├─ Workers:   0=29 1=28 2=27 3=16
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      688.748µs
├─ Worst:     7.244634ms
├─ Completed: 921.011945ms
├─ Workers:   0=240 1=251 2=215 3=294
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      35.468258ms
├─ Worst:     154.276406ms
├─ Completed: 157.090526ms
├─ Workers:   0=238 1=254 2=230 3=278
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.546038ms
├─ Worst:     132.258594ms
├─ Completed: 134.207931ms
├─ Workers:   0=308 1=257 2=182 3=253
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.215106ms
├─ Worst:     168.306454ms
├─ Completed: 170.949887ms
├─ Workers:   0=309 1=257 2=181 3=253
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.499069ms
├─ Worst:     12.841457ms
├─ Completed: 50.675158ms
├─ Workers:   0=16 1=40 2=26 3=18
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.185767ms
├─ Worst:     14.786909ms
├─ Completed: 60.037874ms
├─ Workers:   0=18 1=33 2=27 3=22
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.406268ms
├─ Worst:     14.926889ms
├─ Completed: 65.135224ms
├─ Workers:   0=18 1=18 2=33 3=31
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.466089ms
├─ Worst:     12.658613ms
├─ Completed: 67.30941ms
├─ Workers:   0=27 1=12 2=40 3=21
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.520682ms
├─ Worst:     17.155637ms
├─ Completed: 68.406262ms
├─ Workers:   0=36 1=23 2=24 3=17
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      17.500227ms
├─ Worst:     178.653864ms
├─ Completed: 788.124504ms
├─ Workers:   0=12 1=23 2=35 3=30
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.246407ms
├─ Worst:     7.28086ms
├─ Completed: 40.759449ms
├─ Workers:   0=32 1=25 2=29 3=14
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.419389ms
├─ Worst:     6.401915ms
├─ Completed: 35.917464ms
├─ Workers:   0=29 1=29 2=25 3=17
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      23.676461ms
├─ Worst:     213.979806ms
├─ Completed: 807.461417ms
├─ Workers:   0=29 1=29 2=25 3=17
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.354561ms
├─ Worst:     7.220288ms
├─ Completed: 36.105118ms
├─ Workers:   0=28 1=31 2=22 3=19
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.024875ms
├─ Worst:     9.46454ms
├─ Completed: 36.97673ms
├─ Workers:   0=30 1=28 2=22 3=20
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      16.594331ms
├─ Worst:     152.782164ms
├─ Completed: 822.10508ms
├─ Workers:   0=38 1=38 3=24
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      12.442586ms
├─ Worst:     134.534403ms
├─ Completed: 824.967121ms
├─ Workers:   0=14 1=2 2=1 3=83
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      995.891µs
├─ Worst:     11.115927ms
├─ Completed: 33.161973ms
├─ Workers:   0=16 1=39 2=26 3=19
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      81.711889ms
├─ Worst:     672.948629ms
├─ Completed: 3.376701706s
├─ Workers:   0=17 1=34 2=27 3=22
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      998.824µs
├─ Worst:     9.839385ms
├─ Completed: 39.778362ms
├─ Workers:   0=19 1=16 2=35 3=30
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      31.31496ms
├─ Worst:     297.029171ms
├─ Completed: 1.478300698s
├─ Workers:   0=26 1=13 2=38 3=23
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.08226ms
├─ Worst:     6.06008ms
├─ Completed: 28.546639ms
├─ Workers:   0=36 1=23 2=25 3=16
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      51.789467ms
├─ Worst:     370.614225ms
├─ Completed: 1.994967037s
├─ Workers:   0=12 1=24 2=34 3=30
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.36717ms
├─ Worst:     5.567488ms
├─ Completed: 31.505588ms
├─ Workers:   0=32 1=25 2=29 3=14
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      43.309902ms
├─ Worst:     289.220886ms
├─ Completed: 1.674268667s
├─ Workers:   0=28 1=29 2=26 3=17
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.629746ms
├─ Worst:     16.71256ms
├─ Completed: 68.273471ms
├─ Workers:   0=31 1=28 2=24 3=17
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      67.175678ms
├─ Worst:     385.581314ms
├─ Completed: 2.026027684s
├─ Workers:   0=27 1=32 2=22 3=19
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.985582ms
├─ Worst:     14.391463ms
├─ Completed: 64.178613ms
├─ Workers:   0=31 1=27 2=21 3=21
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      605.281µs
├─ Worst:     8.04448ms
├─ Completed: 1.08192538s
├─ Workers:   0=237 1=243 2=243 3=277
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      46.704246ms
├─ Worst:     162.320475ms
├─ Completed: 164.566288ms
├─ Workers:   0=253 1=253 2=220 3=274
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.468931ms
├─ Worst:     137.469093ms
├─ Completed: 139.904964ms
├─ Workers:   0=198 1=262 2=281 3=259
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      48.701775ms
├─ Worst:     170.030672ms
├─ Completed: 172.689347ms
├─ Workers:   0=197 1=262 2=281 3=260
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.386619ms
├─ Worst:     14.415048ms
├─ Completed: 65.417449ms
├─ Workers:   0=33 1=33 2=11 3=23
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.319739ms
├─ Worst:     18.951533ms
├─ Completed: 71.276417ms
├─ Workers:   0=47 1=24 2=8 3=21
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.186197ms
├─ Worst:     15.721797ms
├─ Completed: 70.376721ms
├─ Workers:   0=49 1=14 2=10 3=27
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.46035ms
├─ Worst:     23.754739ms
├─ Completed: 83.508897ms
├─ Workers:   0=27 1=30 2=16 3=27
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      2.539686ms
├─ Worst:     26.692296ms
├─ Completed: 86.474204ms
├─ Workers:   0=23 1=30 2=18 3=29
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      38.736772ms
├─ Worst:     356.98451ms
├─ Completed: 1.32371158s
├─ Workers:   0=23 1=26 2=22 3=29
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      771.153µs
├─ Worst:     8.833488ms
├─ Completed: 28.707562ms
├─ Workers:   0=24 1=30 2=16 3=30
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.101149ms
├─ Worst:     11.161616ms
├─ Completed: 41.491201ms
├─ Workers:   0=26 1=32 2=13 3=29
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      31.860511ms
├─ Worst:     223.58683ms
├─ Completed: 1.286783955s
├─ Workers:   0=30 1=26 2=12 3=32
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      859.615µs
├─ Worst:     8.310891ms
├─ Completed: 30.894936ms
├─ Workers:   0=25 1=32 2=17 3=26
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      806.666µs
├─ Worst:     9.329216ms
├─ Completed: 35.05831ms
├─ Workers:   0=18 1=31 2=21 3=30
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      42.560972ms
├─ Worst:     317.489106ms
├─ Completed: 1.811125938s
├─ Workers:   1=21 2=49 3=30
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      26.073874ms
├─ Worst:     305.927717ms
├─ Completed: 2.594093754s
├─ Workers:   0=1 1=3 2=95 3=1
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.010492ms
├─ Worst:     7.091184ms
├─ Completed: 39.448132ms
├─ Workers:   0=34 1=32 2=11 3=23
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      163.629207ms
├─ Worst:     1.820512531s
├─ Completed: 8.9593272s
├─ Workers:   0=47 1=23 2=9 3=21
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.234851ms
├─ Worst:     9.64351ms
├─ Completed: 46.36232ms
├─ Workers:   0=49 1=14 2=10 3=27
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      96.771237ms
├─ Worst:     495.531097ms
├─ Completed: 2.69250374s
├─ Workers:   0=25 1=30 2=17 3=28
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      980.907µs
├─ Worst:     8.210359ms
├─ Completed: 32.925728ms
├─ Workers:   0=24 1=30 2=18 3=28
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      115.313575ms
├─ Worst:     688.372836ms
├─ Completed: 3.428365865s
├─ Workers:   0=24 1=27 2=21 3=28
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.085515ms
├─ Worst:     8.984135ms
├─ Completed: 34.50714ms
├─ Workers:   0=24 1=29 2=16 3=31
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      110.338038ms
├─ Worst:     674.311692ms
├─ Completed: 3.445780573s
├─ Workers:   0=25 1=32 2=14 3=29
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.418257ms
├─ Worst:     13.806271ms
├─ Completed: 74.450338ms
├─ Workers:   0=31 1=26 2=12 3=31
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      99.421701ms
├─ Worst:     858.193201ms
├─ Completed: 3.967663431s
├─ Workers:   0=24 1=32 2=16 3=28
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.616736ms
├─ Worst:     11.250831ms
├─ Completed: 58.717646ms
├─ Workers:   0=17 1=32 2=22 3=29
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      44.611023ms
├─ Worst:     2.162054004s
├─ Completed: 2.163107642s
├─ Workers:   0=133 1=92 2=173 3=102
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      43.423872ms
├─ Worst:     2.186795631s
├─ Completed: 2.187993536s
├─ Workers:   0=121 1=148 2=87 3=144
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      14.913659ms
├─ Worst:     393.902132ms
├─ Completed: 2.017596943s
├─ Workers:   0=120 1=141 2=102 3=137
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      14.876523ms
├─ Worst:     634.585029ms
├─ Completed: 2.097593948s
├─ Workers:   0=136 1=91 2=171 3=102
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      11.230088ms
├─ Worst:     28.312446ms
├─ Completed: 11.789330139s
├─ Workers:   0=120 1=150 2=74 3=156
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      8.750924ms
├─ Worst:     26.912698ms
├─ Completed: 11.264365417s
├─ Workers:   0=129 1=128 2=116 3=127
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.043643ms
├─ Worst:     13.739549ms
├─ Completed: 51.488874ms
├─ Workers:   0=36 1=13 2=37 3=14
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.136623ms
├─ Worst:     8.185112ms
├─ Completed: 37.006224ms
├─ Workers:   0=25 1=25 2=26 3=24
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      911.774µs
├─ Worst:     25.731087ms
├─ Completed: 59.453584ms
├─ Workers:   0=16 1=15 2=56 3=13
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      839.736µs
├─ Worst:     18.234453ms
├─ Completed: 48.51218ms
├─ Workers:   0=25 1=25 2=25 3=25
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      870.542µs
├─ Worst:     13.870628ms
├─ Completed: 46.454869ms
├─ Workers:   0=36 1=27 2=9 3=28
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      841.609µs
├─ Worst:     8.458123ms
├─ Completed: 40.709604ms
├─ Workers:   0=9 1=45 2=3 3=43
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      827.446µs
├─ Worst:     19.79268ms
├─ Completed: 48.349312ms
├─ Workers:   0=26 1=26 2=19 3=29
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      892.674µs
├─ Worst:     11.288332ms
├─ Completed: 40.854483ms
├─ Workers:   0=25 1=26 2=17 3=32
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      852.704µs
├─ Worst:     19.788303ms
├─ Completed: 43.369822ms
├─ Workers:   0=25 1=26 2=23 3=26
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      854.176µs
├─ Worst:     23.980889ms
├─ Completed: 49.507206ms
├─ Workers:   0=24 1=24 2=26 3=26
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      60.388857ms
├─ Worst:     2.831298535s
├─ Completed: 8.285305567s
├─ Workers:   0=21 1=39 2=16 3=24
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      79.745579ms
├─ Worst:     7.3832696s
├─ Completed: 17.621176889s
├─ Workers:   0=24 1=25 2=26 3=25
└─ Errors:    0
```

---------------------------------------------------
Completed!
