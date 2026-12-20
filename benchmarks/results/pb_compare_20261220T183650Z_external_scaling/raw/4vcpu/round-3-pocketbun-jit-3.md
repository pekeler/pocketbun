# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-4vcpu-pocketbun-jit-3
- timestamp: 2026-12-20T18:34:28.154Z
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
┌─ Best:      570.659µs
├─ Worst:     7.392844ms
├─ Completed: 14.517824ms
├─ Workers:   0=16 1=16 2=18
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      938.204µs
├─ Worst:     10.221444ms
├─ Completed: 23.535757ms
├─ Workers:   0=17 1=11 2=22
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      1.055831ms
├─ Worst:     4.609643ms
├─ Completed: 10.023487ms
├─ Workers:   0=14 2=11
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.156102ms
├─ Worst:     5.011799ms
├─ Completed: 14.963565ms
├─ Workers:   0=13 1=3 2=9
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      103.080693ms
├─ Worst:     2.349142647s
├─ Completed: 4.087032655s
├─ Workers:   0=87 1=65 2=98
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      144.198566ms
├─ Worst:     3.000640747s
├─ Completed: 4.081310439s
├─ Workers:   0=73 1=93 2=84
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      4.920591ms
├─ Worst:     428.628313ms
├─ Completed: 511.301279ms
├─ Workers:   0=1613 1=1263 2=2124
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      10.131257ms
├─ Worst:     491.477675ms
├─ Completed: 696.744812ms
├─ Workers:   0=1946 1=1629 2=1425
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      3.261532ms
├─ Worst:     436.801873ms
├─ Completed: 1.184961216s
├─ Workers:   0=3979 1=3586 2=4935
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      3.094761ms
├─ Worst:     416.76127ms
├─ Completed: 1.554957407s
├─ Workers:   0=4016 1=4712 2=3772
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      866.934µs
├─ Worst:     427.236638ms
├─ Completed: 2.134537637s
├─ Workers:   0=8274 1=8154 2=8572
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      11.280139ms
├─ Worst:     370.764188ms
├─ Completed: 2.854055957s
├─ Workers:   0=8602 1=9078 2=7320
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      2.255576ms
├─ Worst:     407.984754ms
├─ Completed: 4.011282524s
├─ Workers:   0=17924 1=14336 2=17740
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      2.389079ms
├─ Worst:     591.413731ms
├─ Completed: 5.519623786s
├─ Workers:   0=14270 1=16952 2=18778
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      130.302629ms
├─ Worst:     4.00566863s
├─ Completed: 4.005879236s
├─ Workers:   0=91 1=77 2=82
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      63.870559ms
├─ Worst:     380.321763ms
├─ Completed: 4.034070132s
├─ Workers:   0=79 1=84 2=87
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      38.648735ms
├─ Worst:     104.073948ms
├─ Completed: 107.380598ms
├─ Workers:   0=318 1=342 2=340
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      300.783µs
├─ Worst:     26.9452ms
├─ Completed: 90.366604ms
├─ Workers:   0=320 1=298 2=382
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/75kwg5vc8a788ik`]
```
┌─ Best:      537.409µs
├─ Worst:     34.318545ms
├─ Completed: 94.218606ms
├─ Workers:   0=309 1=333 2=358
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/75kwg5vc8a788ik`]
```
┌─ Best:      32.600896ms
├─ Worst:     89.845148ms
├─ Completed: 92.071202ms
├─ Workers:   0=352 1=353 2=295
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      609.027µs
├─ Worst:     4.35524ms
├─ Completed: 990.578532ms
├─ Workers:   0=320 1=239 2=441
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.317565ms
├─ Worst:     139.206449ms
├─ Completed: 141.312349ms
├─ Workers:   0=292 1=338 2=370
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      50.810692ms
├─ Worst:     142.549433ms
├─ Completed: 144.946313ms
├─ Workers:   0=362 1=353 2=285
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      50.862351ms
├─ Worst:     165.492956ms
├─ Completed: 167.694872ms
├─ Workers:   0=362 1=353 2=285
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.575633ms
├─ Worst:     13.216755ms
├─ Completed: 61.268793ms
├─ Workers:   0=20 1=31 2=49
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.427469ms
├─ Worst:     15.122796ms
├─ Completed: 71.230996ms
├─ Workers:   0=33 1=33 2=34
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.392006ms
├─ Worst:     15.978194ms
├─ Completed: 68.958874ms
├─ Workers:   0=28 1=23 2=49
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.617265ms
├─ Worst:     22.823543ms
├─ Completed: 82.407868ms
├─ Workers:   0=34 1=33 2=33
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.205385ms
├─ Worst:     8.437858ms
├─ Completed: 43.534644ms
├─ Workers:   0=27 1=38 2=35
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.644012ms
├─ Worst:     35.331449ms
├─ Completed: 98.938652ms
├─ Workers:   0=23 1=33 2=44
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.313407ms
├─ Worst:     8.247181ms
├─ Completed: 46.494092ms
├─ Workers:   0=20 1=31 2=49
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.291806ms
├─ Worst:     7.553825ms
├─ Completed: 39.164523ms
├─ Workers:   0=21 1=30 2=49
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.074976ms
├─ Worst:     36.894554ms
├─ Completed: 108.967537ms
├─ Workers:   0=20 1=26 2=54
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.110553ms
├─ Worst:     7.515187ms
├─ Completed: 37.988411ms
├─ Workers:   0=23 1=33 2=44
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.902625ms
├─ Worst:     7.70908ms
├─ Completed: 38.575474ms
├─ Workers:   0=46 1=53 2=1
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.787623ms
├─ Worst:     41.344356ms
├─ Completed: 127.447469ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.814644ms
├─ Worst:     34.305175ms
├─ Completed: 122.820962ms
├─ Workers:   0=67 1=31 2=2
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.164334ms
├─ Worst:     6.364766ms
├─ Completed: 36.409944ms
├─ Workers:   0=21 1=31 2=48
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      11.537586ms
├─ Worst:     116.902146ms
├─ Completed: 593.612553ms
├─ Workers:   0=34 1=32 2=34
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      916.65µs
├─ Worst:     9.387196ms
├─ Completed: 40.299112ms
├─ Workers:   0=28 1=23 2=49
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      4.380967ms
├─ Worst:     63.774817ms
├─ Completed: 238.036277ms
├─ Workers:   0=33 1=34 2=33
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.271083ms
├─ Worst:     7.482218ms
├─ Completed: 37.108686ms
├─ Workers:   0=27 1=37 2=36
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      7.013342ms
├─ Worst:     87.951676ms
├─ Completed: 345.761674ms
├─ Workers:   0=23 1=33 2=44
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.076391ms
├─ Worst:     6.469012ms
├─ Completed: 36.439869ms
├─ Workers:   0=21 1=31 2=48
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      5.301093ms
├─ Worst:     74.410835ms
├─ Completed: 328.577905ms
├─ Workers:   0=20 1=30 2=50
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.4739ms
├─ Worst:     14.85423ms
├─ Completed: 78.379611ms
├─ Workers:   0=20 1=26 2=54
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      6.798599ms
├─ Worst:     73.71019ms
├─ Completed: 361.957606ms
├─ Workers:   0=24 1=34 2=42
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.348681ms
├─ Worst:     13.086489ms
├─ Completed: 66.464246ms
├─ Workers:   0=46 1=53 2=1
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      737.651µs
├─ Worst:     3.767854ms
├─ Completed: 1.041795305s
├─ Workers:   0=331 1=323 2=346
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      40.407505ms
├─ Worst:     146.052128ms
├─ Completed: 148.252541ms
├─ Workers:   0=357 1=344 2=299
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      36.537437ms
├─ Worst:     132.42169ms
├─ Completed: 135.084569ms
├─ Workers:   0=315 1=297 2=388
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.754183ms
├─ Worst:     156.093711ms
├─ Completed: 158.886837ms
├─ Workers:   0=315 1=297 2=388
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.485597ms
├─ Worst:     13.912904ms
├─ Completed: 58.61791ms
├─ Workers:   0=34 1=30 2=36
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      968.658µs
├─ Worst:     14.859239ms
├─ Completed: 68.770229ms
├─ Workers:   0=33 1=45 2=22
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.861203ms
├─ Worst:     14.897115ms
├─ Completed: 79.909946ms
├─ Workers:   0=42 1=38 2=20
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.555293ms
├─ Worst:     19.12907ms
├─ Completed: 93.580274ms
├─ Workers:   0=31 1=42 2=27
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.163843ms
├─ Worst:     12.411231ms
├─ Completed: 56.065696ms
├─ Workers:   0=33 1=36 2=31
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.482785ms
├─ Worst:     83.181543ms
├─ Completed: 205.679648ms
├─ Workers:   0=32 1=34 2=34
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.031965ms
├─ Worst:     6.371446ms
├─ Completed: 34.453017ms
├─ Workers:   0=32 1=36 2=32
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      967.607µs
├─ Worst:     9.205073ms
├─ Completed: 34.806279ms
├─ Workers:   0=31 1=37 2=32
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.903809ms
├─ Worst:     66.67862ms
├─ Completed: 229.31271ms
├─ Workers:   0=34 1=33 2=33
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.065384ms
├─ Worst:     9.732758ms
├─ Completed: 39.276721ms
├─ Workers:   0=34 1=32 2=34
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      988.388µs
├─ Worst:     9.210641ms
├─ Completed: 39.927561ms
├─ Workers:   0=34 1=32 2=34
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      7.064058ms
├─ Worst:     76.955808ms
├─ Completed: 337.760173ms
├─ Workers:   0=28 1=39 2=33
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.147388ms
├─ Worst:     69.121289ms
├─ Completed: 294.593305ms
├─ Workers:   0=23 1=2 2=75
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.018153ms
├─ Worst:     6.040657ms
├─ Completed: 34.559467ms
├─ Workers:   0=35 1=30 2=35
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      32.470951ms
├─ Worst:     315.175009ms
├─ Completed: 1.572969154s
├─ Workers:   0=32 1=46 2=22
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.193478ms
├─ Worst:     8.888747ms
├─ Completed: 44.008809ms
├─ Workers:   0=42 1=38 2=20
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      10.780846ms
├─ Worst:     122.699638ms
├─ Completed: 575.354145ms
├─ Workers:   0=31 1=42 2=27
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.143983ms
├─ Worst:     5.721206ms
├─ Completed: 29.674972ms
├─ Workers:   0=33 1=35 2=32
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      16.373127ms
├─ Worst:     182.841312ms
├─ Completed: 840.887735ms
├─ Workers:   0=32 1=34 2=34
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.140608ms
├─ Worst:     5.947917ms
├─ Completed: 33.380362ms
├─ Workers:   0=32 1=37 2=31
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      13.258348ms
├─ Worst:     103.421976ms
├─ Completed: 584.438546ms
├─ Workers:   0=32 1=36 2=32
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.518296ms
├─ Worst:     17.627057ms
├─ Completed: 93.434945ms
├─ Workers:   0=33 1=33 2=34
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      15.296097ms
├─ Worst:     154.046638ms
├─ Completed: 796.03826ms
├─ Workers:   0=34 1=32 2=34
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.796645ms
├─ Worst:     14.074678ms
├─ Completed: 57.702031ms
├─ Workers:   0=35 1=32 2=33
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      571.671µs
├─ Worst:     12.182517ms
├─ Completed: 1.081780903s
├─ Workers:   0=319 1=339 2=342
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      29.718526ms
├─ Worst:     174.597076ms
├─ Completed: 176.787637ms
├─ Workers:   0=327 1=329 2=344
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      38.031366ms
├─ Worst:     142.439387ms
├─ Completed: 144.679321ms
├─ Workers:   0=379 1=285 2=336
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.953603ms
├─ Worst:     178.968691ms
├─ Completed: 181.595817ms
├─ Workers:   0=381 1=285 2=334
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.611197ms
├─ Worst:     12.663882ms
├─ Completed: 57.817364ms
├─ Workers:   0=39 1=28 2=33
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.717617ms
├─ Worst:     18.476747ms
├─ Completed: 84.151144ms
├─ Workers:   0=10 1=25 2=65
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.812881ms
├─ Worst:     15.361454ms
├─ Completed: 69.186015ms
├─ Workers:   0=25 1=53 2=22
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.312026ms
├─ Worst:     28.343505ms
├─ Completed: 105.880838ms
├─ Workers:   0=32 1=47 2=21
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.303114ms
├─ Worst:     14.658547ms
├─ Completed: 64.847522ms
├─ Workers:   0=44 1=26 2=30
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      16.559819ms
├─ Worst:     180.33591ms
├─ Completed: 899.149949ms
├─ Workers:   0=49 1=21 2=30
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.04964ms
├─ Worst:     6.031513ms
├─ Completed: 37.546807ms
├─ Workers:   0=41 1=18 2=41
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      872.855µs
├─ Worst:     6.952571ms
├─ Completed: 36.532619ms
├─ Workers:   0=48 1=30 2=22
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      16.635323ms
├─ Worst:     180.407237ms
├─ Completed: 833.038533ms
├─ Workers:   0=39 1=26 2=35
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      932.205µs
├─ Worst:     8.654394ms
├─ Completed: 38.93742ms
├─ Workers:   0=35 1=27 2=38
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      933.116µs
├─ Worst:     7.783852ms
├─ Completed: 36.730988ms
├─ Workers:   0=44 1=25 2=31
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      16.003231ms
├─ Worst:     173.435037ms
├─ Completed: 974.508149ms
├─ Workers:   0=14 1=34 2=52
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      26.677617ms
├─ Worst:     103.412361ms
├─ Completed: 774.263316ms
├─ Workers:   0=2 1=75 2=23
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.082992ms
├─ Worst:     8.404577ms
├─ Completed: 35.690661ms
├─ Workers:   0=37 1=30 2=33
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      74.66728ms
├─ Worst:     769.887576ms
├─ Completed: 4.893971541s
├─ Workers:   0=11 1=25 2=64
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.16219ms
├─ Worst:     10.424019ms
├─ Completed: 55.822749ms
├─ Workers:   0=25 1=53 2=22
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      31.969717ms
├─ Worst:     315.967424ms
├─ Completed: 1.603166512s
├─ Workers:   0=33 1=46 2=21
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      933.837µs
├─ Worst:     6.91891ms
├─ Completed: 39.898388ms
├─ Workers:   0=44 1=26 2=30
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      45.212721ms
├─ Worst:     484.144361ms
├─ Completed: 2.471797077s
├─ Workers:   0=48 1=22 2=30
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      924.302µs
├─ Worst:     11.140257ms
├─ Completed: 40.851052ms
├─ Workers:   0=42 1=17 2=41
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      41.770989ms
├─ Worst:     413.889847ms
├─ Completed: 2.083360842s
├─ Workers:   0=47 1=30 2=23
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.347839ms
├─ Worst:     19.019615ms
├─ Completed: 79.528662ms
├─ Workers:   0=40 1=26 2=34
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      51.658388ms
├─ Worst:     451.425425ms
├─ Completed: 2.214302265s
├─ Workers:   0=35 1=27 2=38
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.133577ms
├─ Worst:     12.124109ms
├─ Completed: 69.754141ms
├─ Workers:   0=44 1=25 2=31
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      789.299µs
├─ Worst:     7.910244ms
├─ Completed: 1.041496235s
├─ Workers:   0=303 1=358 2=339
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      39.051313ms
├─ Worst:     172.767341ms
├─ Completed: 175.195007ms
├─ Workers:   0=283 1=367 2=350
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      52.560347ms
├─ Worst:     148.5769ms
├─ Completed: 151.452381ms
├─ Workers:   0=371 1=275 2=354
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      60.916882ms
├─ Worst:     188.937454ms
├─ Completed: 191.808056ms
├─ Workers:   0=373 1=276 2=351
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.490886ms
├─ Worst:     15.88308ms
├─ Completed: 58.189304ms
├─ Workers:   0=33 1=28 2=39
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      852.153µs
├─ Worst:     15.749148ms
├─ Completed: 86.601264ms
├─ Workers:   0=21 1=27 2=52
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.26153ms
├─ Worst:     21.199968ms
├─ Completed: 80.162516ms
├─ Workers:   0=15 1=62 2=23
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.605898ms
├─ Worst:     26.764718ms
├─ Completed: 102.702082ms
├─ Workers:   0=21 1=48 2=31
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.329744ms
├─ Worst:     32.945847ms
├─ Completed: 97.473818ms
├─ Workers:   0=31 1=27 2=42
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      30.548486ms
├─ Worst:     324.520064ms
├─ Completed: 1.868120588s
├─ Workers:   0=22 1=20 2=58
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      803.842µs
├─ Worst:     8.681453ms
├─ Completed: 39.986151ms
├─ Workers:   0=32 1=20 2=48
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.058695ms
├─ Worst:     6.472728ms
├─ Completed: 35.795588ms
├─ Workers:   0=30 1=19 2=51
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      29.549321ms
├─ Worst:     304.072219ms
├─ Completed: 1.671406943s
├─ Workers:   0=30 1=22 2=48
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.377224ms
├─ Worst:     5.655087ms
├─ Completed: 34.927362ms
├─ Workers:   0=27 1=24 2=49
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.317765ms
├─ Worst:     8.602427ms
├─ Completed: 43.492721ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      32.325142ms
├─ Worst:     277.712492ms
├─ Completed: 1.725898539s
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      25.443668ms
├─ Worst:     254.37279ms
├─ Completed: 1.604080779s
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.098143ms
├─ Worst:     6.260479ms
├─ Completed: 34.443524ms
├─ Workers:   0=33 1=28 2=39
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      158.538932ms
├─ Worst:     1.622775333s
├─ Completed: 9.427837426s
├─ Workers:   0=21 1=27 2=52
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.370815ms
├─ Worst:     10.450979ms
├─ Completed: 58.986575ms
├─ Workers:   0=15 1=62 2=23
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      59.907532ms
├─ Worst:     620.874389ms
├─ Completed: 3.146879676s
├─ Workers:   0=21 1=48 2=31
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.019415ms
├─ Worst:     7.871174ms
├─ Completed: 40.321094ms
├─ Workers:   0=31 1=27 2=42
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      86.785181ms
├─ Worst:     919.301136ms
├─ Completed: 5.426434061s
├─ Workers:   0=22 1=20 2=58
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.019605ms
├─ Worst:     7.754007ms
├─ Completed: 40.885184ms
├─ Workers:   0=32 1=20 2=48
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      81.075931ms
├─ Worst:     824.747156ms
├─ Completed: 4.450380004s
├─ Workers:   0=30 1=19 2=51
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.227669ms
├─ Worst:     18.256414ms
├─ Completed: 73.816648ms
├─ Workers:   0=30 1=22 2=48
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      96.760703ms
├─ Worst:     980.15945ms
├─ Completed: 4.880699183s
├─ Workers:   0=27 1=24 2=49
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.621553ms
├─ Worst:     13.209054ms
├─ Completed: 68.566202ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      39.608511ms
├─ Worst:     708.88154ms
├─ Completed: 710.018031ms
├─ Workers:   0=174 1=212 2=114
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      28.292179ms
├─ Worst:     677.578208ms
├─ Completed: 678.832416ms
├─ Workers:   0=136 1=134 2=230
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      6.06296ms
├─ Worst:     114.037001ms
├─ Completed: 617.713689ms
├─ Workers:   0=191 1=153 2=156
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.852906ms
├─ Worst:     118.887657ms
├─ Completed: 599.42719ms
├─ Workers:   0=153 1=232 2=115
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.628649ms
├─ Worst:     9.636773ms
├─ Completed: 3.118154525s
├─ Workers:   0=133 1=107 2=260
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      5.098378ms
├─ Worst:     11.463154ms
├─ Completed: 3.363794524s
├─ Workers:   0=197 1=182 2=121
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.256793ms
├─ Worst:     12.843283ms
├─ Completed: 50.261755ms
├─ Workers:   0=39 1=49 2=12
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      907.868µs
├─ Worst:     8.550267ms
├─ Completed: 38.884691ms
├─ Workers:   0=28 1=44 2=28
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.021618ms
├─ Worst:     12.406855ms
├─ Completed: 57.324121ms
├─ Workers:   0=26 1=54 2=20
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      805.944µs
├─ Worst:     10.706944ms
├─ Completed: 46.855725ms
├─ Workers:   0=28 1=43 2=29
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.100267ms
├─ Worst:     7.592886ms
├─ Completed: 37.988752ms
├─ Workers:   0=44 1=8 2=48
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.525317ms
├─ Worst:     8.7584ms
├─ Completed: 53.832953ms
├─ Workers:   0=7 2=93
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      858.292µs
├─ Worst:     9.660359ms
├─ Completed: 42.860269ms
├─ Workers:   0=27 1=29 2=44
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      942.108µs
├─ Worst:     8.79823ms
├─ Completed: 39.224843ms
├─ Workers:   0=27 1=27 2=46
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      869.328µs
├─ Worst:     8.451979ms
├─ Completed: 36.237815ms
├─ Workers:   0=43 1=38 2=19
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      851.413µs
├─ Worst:     8.394933ms
├─ Completed: 40.041073ms
├─ Workers:   0=44 1=28 2=28
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      64.487059ms
├─ Worst:     3.148996785s
├─ Completed: 7.445541559s
├─ Workers:   0=50 1=31 2=19
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      113.396547ms
├─ Worst:     4.950053732s
├─ Completed: 17.276747866s
├─ Workers:   0=28 1=44 2=28
└─ Errors:    0
```

---------------------------------------------------
Completed!
