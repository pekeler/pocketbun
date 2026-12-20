# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-4vcpu-pocketbun-jit-4
- timestamp: 2026-12-20T13:05:31.878Z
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
┌─ Best:      925.465µs
├─ Worst:     13.746824ms
├─ Completed: 21.820398ms
├─ Workers:   0=13 1=12 2=13 3=12
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      2.00351ms
├─ Worst:     11.809404ms
├─ Completed: 22.985774ms
├─ Workers:   0=2 2=23 3=25
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      2.093285ms
├─ Worst:     3.990503ms
├─ Completed: 14.427099ms
├─ Workers:   2=24 3=1
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.174219ms
├─ Worst:     3.75647ms
├─ Completed: 12.566916ms
├─ Workers:   0=5 1=1 2=13 3=6
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      98.969405ms
├─ Worst:     2.608764092s
├─ Completed: 4.088584254s
├─ Workers:   0=47 1=52 2=95 3=56
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      135.978589ms
├─ Worst:     1.751015211s
├─ Completed: 4.090608724s
├─ Workers:   0=95 1=90 2=19 3=46
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      485.732µs
├─ Worst:     423.617846ms
├─ Completed: 492.391873ms
├─ Workers:   0=1400 1=1347 2=1314 3=939
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      8.614629ms
├─ Worst:     420.239966ms
├─ Completed: 660.2658ms
├─ Workers:   0=1032 1=1447 2=1285 3=1236
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      458.27µs
├─ Worst:     378.967739ms
├─ Completed: 1.159157436s
├─ Workers:   0=3123 1=2678 2=3482 3=3217
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      627.706µs
├─ Worst:     542.725654ms
├─ Completed: 1.568864932s
├─ Workers:   0=3067 1=2794 2=3236 3=3403
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      495.146µs
├─ Worst:     595.812674ms
├─ Completed: 2.006419516s
├─ Workers:   0=6496 1=5262 2=6536 3=6706
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.132576ms
├─ Worst:     817.215947ms
├─ Completed: 2.649167381s
├─ Workers:   0=6470 1=7015 2=5477 3=6038
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      2.533096ms
├─ Worst:     487.639993ms
├─ Completed: 3.793176753s
├─ Workers:   0=12936 1=12887 2=10953 3=13224
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      529.568µs
├─ Worst:     562.591977ms
├─ Completed: 5.040873798s
├─ Workers:   0=12944 1=12462 2=12806 3=11788
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      216.138271ms
├─ Worst:     4.081568814s
├─ Completed: 4.082194166s
├─ Workers:   0=41 1=60 2=69 3=80
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      70.058612ms
├─ Worst:     320.996458ms
├─ Completed: 4.069946642s
├─ Workers:   0=61 1=61 2=65 3=63
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      47.766935ms
├─ Worst:     86.48941ms
├─ Completed: 88.528362ms
├─ Workers:   0=254 1=260 2=247 3=239
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      800.155µs
├─ Worst:     33.067786ms
├─ Completed: 85.413269ms
├─ Workers:   0=157 1=310 2=280 3=253
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/8ns2758psu7o58o`]
```
┌─ Best:      436.387µs
├─ Worst:     27.037449ms
├─ Completed: 91.748024ms
├─ Workers:   0=249 1=245 2=239 3=267
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/8ns2758psu7o58o`]
```
┌─ Best:      51.848385ms
├─ Worst:     84.339061ms
├─ Completed: 86.584705ms
├─ Workers:   0=289 1=235 2=252 3=224
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      850.591µs
├─ Worst:     4.681434ms
├─ Completed: 1.108364653s
├─ Workers:   0=213 1=319 2=151 3=317
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      37.364769ms
├─ Worst:     140.281503ms
├─ Completed: 142.632856ms
├─ Workers:   0=243 1=241 2=278 3=238
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      48.664023ms
├─ Worst:     134.05932ms
├─ Completed: 136.420177ms
├─ Workers:   0=281 1=248 2=259 3=212
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      44.260859ms
├─ Worst:     148.319277ms
├─ Completed: 150.668465ms
├─ Workers:   0=278 1=247 2=261 3=214
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.018274ms
├─ Worst:     12.979306ms
├─ Completed: 61.301824ms
├─ Workers:   0=14 1=25 2=34 3=27
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      2.200035ms
├─ Worst:     16.582935ms
├─ Completed: 75.677004ms
├─ Workers:   0=5 1=35 2=36 3=24
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.553791ms
├─ Worst:     13.420692ms
├─ Completed: 63.028867ms
├─ Workers:   0=19 1=30 2=21 3=30
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.614893ms
├─ Worst:     15.647896ms
├─ Completed: 69.665225ms
├─ Workers:   0=16 1=26 2=23 3=35
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.281151ms
├─ Worst:     11.125683ms
├─ Completed: 42.465664ms
├─ Workers:   0=19 1=23 2=29 3=29
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.630213ms
├─ Worst:     36.835019ms
├─ Completed: 96.4078ms
├─ Workers:   0=20 1=24 2=25 3=31
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      871.664µs
├─ Worst:     8.114165ms
├─ Completed: 31.091655ms
├─ Workers:   0=22 1=28 2=42 3=8
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      950.303µs
├─ Worst:     4.326057ms
├─ Completed: 23.892019ms
├─ Workers:   0=17 1=28 2=27 3=28
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.221186ms
├─ Worst:     43.16614ms
├─ Completed: 108.435091ms
├─ Workers:   0=17 1=36 2=23 3=24
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      850.222µs
├─ Worst:     5.724635ms
├─ Completed: 26.980421ms
├─ Workers:   0=21 1=23 2=29 3=27
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      934.58µs
├─ Worst:     6.529008ms
├─ Completed: 27.506435ms
├─ Workers:   0=20 1=32 2=20 3=28
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.954906ms
├─ Worst:     37.659552ms
├─ Completed: 122.032659ms
├─ Workers:   0=34 1=15 2=16 3=35
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      5.056578ms
├─ Worst:     41.442863ms
├─ Completed: 160.12211ms
├─ Workers:   0=91 1=3 2=3 3=3
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      919.736µs
├─ Worst:     8.480088ms
├─ Completed: 35.418004ms
├─ Workers:   0=14 1=25 2=34 3=27
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      11.684797ms
├─ Worst:     111.761023ms
├─ Completed: 566.174778ms
├─ Workers:   0=5 1=36 2=35 3=24
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.497306ms
├─ Worst:     7.833563ms
├─ Completed: 37.599282ms
├─ Workers:   0=20 1=27 2=22 3=31
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      4.242664ms
├─ Worst:     60.028146ms
├─ Completed: 238.432832ms
├─ Workers:   0=18 1=27 2=22 3=33
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.18133ms
├─ Worst:     10.022161ms
├─ Completed: 34.326771ms
├─ Workers:   0=18 1=23 2=29 3=30
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      7.00154ms
├─ Worst:     80.982568ms
├─ Completed: 312.880804ms
├─ Workers:   0=21 1=23 2=27 3=29
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.253448ms
├─ Worst:     7.131285ms
├─ Completed: 33.269318ms
├─ Workers:   0=21 1=29 2=41 3=9
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      5.398775ms
├─ Worst:     77.887986ms
├─ Completed: 256.263307ms
├─ Workers:   0=15 1=28 2=29 3=28
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.894234ms
├─ Worst:     17.855132ms
├─ Completed: 85.071689ms
├─ Workers:   0=19 1=35 2=21 3=25
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      7.0156ms
├─ Worst:     73.289758ms
├─ Completed: 299.481875ms
├─ Workers:   0=21 1=24 2=29 3=26
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.509785ms
├─ Worst:     16.218577ms
├─ Completed: 62.803799ms
├─ Workers:   0=20 1=32 2=20 3=28
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      568.226µs
├─ Worst:     3.261064ms
├─ Completed: 1.038072736s
├─ Workers:   0=255 1=236 2=259 3=250
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.210218ms
├─ Worst:     137.071769ms
├─ Completed: 139.173045ms
├─ Workers:   0=264 1=248 2=226 3=262
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      36.368447ms
├─ Worst:     147.261311ms
├─ Completed: 149.59666ms
├─ Workers:   0=259 1=194 2=272 3=275
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      34.197136ms
├─ Worst:     152.743362ms
├─ Completed: 154.731197ms
├─ Workers:   0=255 1=194 2=275 3=276
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.501212ms
├─ Worst:     15.930383ms
├─ Completed: 53.082932ms
├─ Workers:   0=13 1=17 2=31 3=39
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      998.985µs
├─ Worst:     19.365187ms
├─ Completed: 69.443653ms
├─ Workers:   0=18 1=28 2=22 3=32
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.053216ms
├─ Worst:     12.228104ms
├─ Completed: 50.627691ms
├─ Workers:   0=15 1=28 2=26 3=31
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.743417ms
├─ Worst:     31.316676ms
├─ Completed: 91.015886ms
├─ Workers:   0=23 1=31 2=24 3=22
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      941.238µs
├─ Worst:     10.417956ms
├─ Completed: 50.167058ms
├─ Workers:   0=19 1=26 2=33 3=22
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      4.431227ms
├─ Worst:     69.388089ms
├─ Completed: 224.079346ms
├─ Workers:   0=18 1=22 2=30 3=30
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.027167ms
├─ Worst:     6.626103ms
├─ Completed: 27.321206ms
├─ Workers:   0=19 1=11 2=34 3=36
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      944.423µs
├─ Worst:     7.820724ms
├─ Completed: 37.561326ms
├─ Workers:   0=19 1=11 2=29 3=41
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      4.02876ms
├─ Worst:     74.369214ms
├─ Completed: 229.262485ms
├─ Workers:   0=14 1=37 2=29 3=20
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.077965ms
├─ Worst:     10.230624ms
├─ Completed: 32.242499ms
├─ Workers:   0=18 1=28 2=25 3=29
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      943.762µs
├─ Worst:     9.310318ms
├─ Completed: 35.40133ms
├─ Workers:   0=18 1=24 2=34 3=24
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      4.655334ms
├─ Worst:     89.006487ms
├─ Completed: 352.018074ms
├─ Workers:   0=45 1=47 2=8
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      5.189148ms
├─ Worst:     62.319207ms
├─ Completed: 278.028061ms
├─ Workers:   0=76 1=17 2=2 3=5
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      649.168µs
├─ Worst:     10.026868ms
├─ Completed: 39.685905ms
├─ Workers:   0=13 1=18 2=31 3=38
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      50.853503ms
├─ Worst:     328.05646ms
├─ Completed: 1.466574979s
├─ Workers:   0=19 1=26 2=23 3=32
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.332187ms
├─ Worst:     8.374097ms
├─ Completed: 37.51858ms
├─ Workers:   0=17 1=29 2=25 3=29
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      12.259832ms
├─ Worst:     134.399052ms
├─ Completed: 592.890091ms
├─ Workers:   0=22 1=34 2=23 3=21
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.16865ms
├─ Worst:     7.601814ms
├─ Completed: 33.086141ms
├─ Workers:   0=19 1=24 2=34 3=23
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      25.63157ms
├─ Worst:     157.226347ms
├─ Completed: 828.984669ms
├─ Workers:   0=19 1=19 2=31 3=31
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      936.852µs
├─ Worst:     6.886107ms
├─ Completed: 33.030988ms
├─ Workers:   0=19 1=12 2=34 3=35
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      13.923919ms
├─ Worst:     140.120883ms
├─ Completed: 609.783354ms
├─ Workers:   0=16 1=12 2=31 3=41
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.79833ms
├─ Worst:     14.418957ms
├─ Completed: 74.14761ms
├─ Workers:   0=16 1=37 2=26 3=21
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      19.256434ms
├─ Worst:     141.325159ms
├─ Completed: 723.995279ms
├─ Workers:   0=19 1=28 2=24 3=29
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.583096ms
├─ Worst:     13.038015ms
├─ Completed: 73.518992ms
├─ Workers:   0=19 1=24 2=36 3=21
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      806.215µs
├─ Worst:     4.579931ms
├─ Completed: 1.073903244s
├─ Workers:   0=263 1=238 2=242 3=257
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.067593ms
├─ Worst:     137.854659ms
├─ Completed: 140.681419ms
├─ Workers:   0=263 1=285 2=231 3=221
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      32.198333ms
├─ Worst:     151.011832ms
├─ Completed: 153.663126ms
├─ Workers:   0=255 1=213 2=216 3=316
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.552172ms
├─ Worst:     170.543992ms
├─ Completed: 173.039201ms
├─ Workers:   0=257 1=210 2=214 3=319
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.415311ms
├─ Worst:     12.633836ms
├─ Completed: 60.526046ms
├─ Workers:   0=46 1=19 2=28 3=7
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      953.977µs
├─ Worst:     15.561397ms
├─ Completed: 75.312845ms
├─ Workers:   0=14 1=30 2=45 3=11
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      2.066934ms
├─ Worst:     16.509185ms
├─ Completed: 75.482462ms
├─ Workers:   0=12 1=34 2=39 3=15
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.767432ms
├─ Worst:     23.386256ms
├─ Completed: 80.076634ms
├─ Workers:   0=16 1=33 2=23 3=28
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.871459ms
├─ Worst:     17.073404ms
├─ Completed: 67.54383ms
├─ Workers:   0=18 1=27 2=27 3=28
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      16.598951ms
├─ Worst:     184.269573ms
├─ Completed: 706.517034ms
├─ Workers:   0=21 1=31 2=22 3=26
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      972.615µs
├─ Worst:     8.354858ms
├─ Completed: 33.7759ms
├─ Workers:   0=11 1=32 2=29 3=28
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      977.062µs
├─ Worst:     8.978268ms
├─ Completed: 29.912269ms
├─ Workers:   0=16 1=28 2=26 3=30
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      16.530637ms
├─ Worst:     143.812516ms
├─ Completed: 735.717893ms
├─ Workers:   0=23 1=32 2=11 3=34
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.067919ms
├─ Worst:     7.050754ms
├─ Completed: 38.559859ms
├─ Workers:   0=19 1=35 2=15 3=31
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.44051ms
├─ Worst:     7.784349ms
├─ Completed: 37.5056ms
├─ Workers:   0=20 1=19 2=19 3=42
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      16.245568ms
├─ Worst:     167.685095ms
├─ Completed: 849.938451ms
├─ Workers:   0=31 1=5 2=18 3=46
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      18.808629ms
├─ Worst:     119.162374ms
├─ Completed: 742.416344ms
├─ Workers:   0=70 2=25 3=5
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.27481ms
├─ Worst:     7.965963ms
├─ Completed: 38.571447ms
├─ Workers:   0=46 1=23 2=28 3=3
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      74.672099ms
├─ Worst:     822.79895ms
├─ Completed: 3.925652765s
├─ Workers:   0=13 1=29 2=46 3=12
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.25389ms
├─ Worst:     10.593392ms
├─ Completed: 48.535429ms
├─ Workers:   0=13 1=33 2=38 3=16
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      30.305722ms
├─ Worst:     419.730987ms
├─ Completed: 1.54233617s
├─ Workers:   0=16 1=33 2=23 3=28
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.154209ms
├─ Worst:     5.628861ms
├─ Completed: 29.443754ms
├─ Workers:   0=18 1=28 2=27 3=27
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      44.047717ms
├─ Worst:     320.211279ms
├─ Completed: 1.860335999s
├─ Workers:   0=21 1=31 2=22 3=26
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.242463ms
├─ Worst:     8.321448ms
├─ Completed: 32.200918ms
├─ Workers:   0=11 1=29 2=30 3=30
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      57.267355ms
├─ Worst:     307.262057ms
├─ Completed: 1.670692128s
├─ Workers:   0=16 1=31 2=24 3=29
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.656256ms
├─ Worst:     14.955703ms
├─ Completed: 69.464152ms
├─ Workers:   0=23 1=33 2=13 3=31
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      48.828762ms
├─ Worst:     568.931581ms
├─ Completed: 2.134948202s
├─ Workers:   0=19 1=33 2=15 3=33
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      899.075µs
├─ Worst:     15.38414ms
├─ Completed: 65.889326ms
├─ Workers:   0=22 1=19 2=16 3=43
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      593.305µs
├─ Worst:     9.997644ms
├─ Completed: 1.115029149s
├─ Workers:   0=253 1=243 2=282 3=222
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      57.64196ms
├─ Worst:     164.31653ms
├─ Completed: 166.53306ms
├─ Workers:   0=269 1=235 2=253 3=243
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      48.421186ms
├─ Worst:     128.784232ms
├─ Completed: 131.630611ms
├─ Workers:   0=181 1=301 2=192 3=326
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      42.703223ms
├─ Worst:     177.49777ms
├─ Completed: 179.79474ms
├─ Workers:   0=187 1=298 2=192 3=323
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.42085ms
├─ Worst:     15.325622ms
├─ Completed: 60.246013ms
├─ Workers:   0=29 1=27 2=41 3=3
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.662846ms
├─ Worst:     18.010526ms
├─ Completed: 76.064297ms
├─ Workers:   0=39 1=4 2=55 3=2
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.676196ms
├─ Worst:     16.46625ms
├─ Completed: 74.509736ms
├─ Workers:   0=45 1=9 2=37 3=9
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.43473ms
├─ Worst:     33.820308ms
├─ Completed: 91.976493ms
├─ Workers:   0=28 1=30 2=23 3=19
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.947455ms
├─ Worst:     24.535698ms
├─ Completed: 89.844071ms
├─ Workers:   0=29 1=15 2=34 3=22
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      32.624866ms
├─ Worst:     235.643458ms
├─ Completed: 1.281083515s
├─ Workers:   0=22 1=30 2=27 3=21
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.177464ms
├─ Worst:     8.229529ms
├─ Completed: 36.10527ms
├─ Workers:   0=29 1=36 2=15 3=20
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      948.339µs
├─ Worst:     8.784437ms
├─ Completed: 33.962802ms
├─ Workers:   0=29 1=30 2=28 3=13
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      42.361286ms
├─ Worst:     195.675638ms
├─ Completed: 1.251873174s
├─ Workers:   0=26 1=28 2=28 3=18
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      993.036µs
├─ Worst:     7.478538ms
├─ Completed: 33.521777ms
├─ Workers:   0=24 1=33 2=34 3=9
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      935.079µs
├─ Worst:     6.748478ms
├─ Completed: 39.614748ms
├─ Workers:   0=15 1=52 2=3 3=30
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      31.7177ms
├─ Worst:     314.432994ms
├─ Completed: 2.34884127s
├─ Workers:   1=31 3=69
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      40.214903ms
├─ Worst:     290.092369ms
├─ Completed: 2.288815067s
├─ Workers:   0=3 1=2 2=4 3=91
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.092907ms
├─ Worst:     8.754781ms
├─ Completed: 31.756619ms
├─ Workers:   0=31 1=25 2=41 3=3
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      154.279166ms
├─ Worst:     1.66290891s
├─ Completed: 8.871914764s
├─ Workers:   0=37 1=5 2=55 3=3
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.213168ms
├─ Worst:     11.706858ms
├─ Completed: 53.090923ms
├─ Workers:   0=48 1=10 2=33 3=9
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      63.867411ms
├─ Worst:     570.564722ms
├─ Completed: 2.792286047s
├─ Workers:   0=24 1=30 2=26 3=20
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.088169ms
├─ Worst:     5.799609ms
├─ Completed: 33.195207ms
├─ Workers:   0=29 1=15 2=33 3=23
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      125.452943ms
├─ Worst:     573.097328ms
├─ Completed: 3.552999831s
├─ Workers:   0=23 1=31 2=27 3=19
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.086267ms
├─ Worst:     7.263043ms
├─ Completed: 34.665862ms
├─ Workers:   0=30 1=36 2=13 3=21
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      81.99254ms
├─ Worst:     566.887472ms
├─ Completed: 3.352844192s
├─ Workers:   0=27 1=29 2=31 3=13
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.780362ms
├─ Worst:     14.848753ms
├─ Completed: 72.697374ms
├─ Workers:   0=27 1=29 2=27 3=17
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      98.673022ms
├─ Worst:     826.491572ms
├─ Completed: 4.261944522s
├─ Workers:   0=23 1=32 2=35 3=10
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.666542ms
├─ Worst:     18.56991ms
├─ Completed: 70.296528ms
├─ Workers:   0=13 1=55 3=32
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      34.030565ms
├─ Worst:     2.100049439s
├─ Completed: 2.10137073s
├─ Workers:   0=121 1=70 2=135 3=174
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      43.809729ms
├─ Worst:     1.919582217s
├─ Completed: 1.920861684s
├─ Workers:   0=133 1=141 2=131 3=95
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      10.689346ms
├─ Worst:     684.642856ms
├─ Completed: 2.110995953s
├─ Workers:   0=114 1=167 2=110 3=109
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      9.168074ms
├─ Worst:     670.186956ms
├─ Completed: 2.083223997s
├─ Workers:   0=119 1=69 2=138 3=174
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      8.617114ms
├─ Worst:     29.13031ms
├─ Completed: 10.240123814s
├─ Workers:   0=134 1=142 2=136 3=88
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      8.557624ms
├─ Worst:     30.832315ms
├─ Completed: 10.365768476s
├─ Workers:   0=130 1=131 2=117 3=122
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.005494ms
├─ Worst:     16.912082ms
├─ Completed: 54.997117ms
├─ Workers:   0=15 1=16 2=34 3=35
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      811.392µs
├─ Worst:     16.780794ms
├─ Completed: 38.922174ms
├─ Workers:   0=25 1=24 2=26 3=25
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      627.596µs
├─ Worst:     13.727714ms
├─ Completed: 38.625818ms
├─ Workers:   0=14 1=14 2=14 3=58
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.027288ms
├─ Worst:     15.937833ms
├─ Completed: 50.397615ms
├─ Workers:   0=24 1=25 2=26 3=25
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      872.254µs
├─ Worst:     7.249142ms
├─ Completed: 35.964058ms
├─ Workers:   0=32 1=25 2=27 3=16
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      831.453µs
├─ Worst:     12.986557ms
├─ Completed: 43.304338ms
├─ Workers:   0=27 1=41 2=27 3=5
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      804.291µs
├─ Worst:     11.313827ms
├─ Completed: 36.480877ms
├─ Workers:   0=25 1=26 2=32 3=17
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      767.697µs
├─ Worst:     11.790955ms
├─ Completed: 39.519936ms
├─ Workers:   0=25 1=26 2=22 3=27
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      827.657µs
├─ Worst:     25.131817ms
├─ Completed: 47.170442ms
├─ Workers:   0=26 1=32 2=17 3=25
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      814.998µs
├─ Worst:     16.736919ms
├─ Completed: 39.613166ms
├─ Workers:   0=25 1=25 2=25 3=25
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      76.412942ms
├─ Worst:     1.722034977s
├─ Completed: 7.561993157s
├─ Workers:   0=13 1=58 2=14 3=15
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      43.394003ms
├─ Worst:     7.617752811s
├─ Completed: 17.943970476s
├─ Workers:   0=35 1=13 2=26 3=26
└─ Errors:    0
```

---------------------------------------------------
Completed!
