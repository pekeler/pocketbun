# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-2vcpu-pocketbun-jit-2
- timestamp: 2026-12-20T17:20:40.674Z
- tests: create,auth,search,custom,delete
- benchmark source: 76f31672094d015f272fbbcf6b5fe3551299f92b
- server mode: jit
- server workers: 2
- load generator: http://load-generator:19101
- benchmark target host: application-host
- warmup request target/cap: 1000
## Creating organizations (100)
#### Creating 50 organizations [reqs:50, conc:10, rule:`""`]
```
┌─ Best:      889.56µs
├─ Worst:     8.919777ms
├─ Completed: 26.304604ms
├─ Workers:   0=28 1=22
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.307048ms
├─ Worst:     12.441051ms
├─ Completed: 31.096934ms
├─ Workers:   0=31 1=19
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      1.843688ms
├─ Worst:     3.798853ms
├─ Completed: 12.190274ms
├─ Workers:   0=25
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.956037ms
├─ Worst:     4.67962ms
├─ Completed: 16.373735ms
├─ Workers:   0=24 1=1
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      160.787899ms
├─ Worst:     3.981661692s
├─ Completed: 8.154679041s
├─ Workers:   0=136 1=114
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      99.827027ms
├─ Worst:     4.082684302s
├─ Completed: 8.326223171s
├─ Workers:   0=116 1=134
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      31.054831ms
├─ Worst:     354.358471ms
├─ Completed: 889.777829ms
├─ Workers:   0=2818 1=2182
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      13.135737ms
├─ Worst:     543.116613ms
├─ Completed: 1.196894877s
├─ Workers:   0=2383 1=2617
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      3.552702ms
├─ Worst:     635.546769ms
├─ Completed: 2.094098743s
├─ Workers:   0=5422 1=7078
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.801784ms
├─ Worst:     644.127545ms
├─ Completed: 2.569682625s
├─ Workers:   0=5562 1=6938
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      9.123443ms
├─ Worst:     577.619819ms
├─ Completed: 3.503510833s
├─ Workers:   0=14162 1=10838
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      3.059098ms
├─ Worst:     606.24493ms
├─ Completed: 4.870731754s
├─ Workers:   0=13042 1=11958
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      2.803843ms
├─ Worst:     617.60384ms
├─ Completed: 6.843268269s
├─ Workers:   0=22201 1=27799
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      10.620398ms
├─ Worst:     760.596573ms
├─ Completed: 9.406733378s
├─ Workers:   0=23635 1=26365
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      175.495223ms
├─ Worst:     8.039079232s
├─ Completed: 8.039316329s
├─ Workers:   0=131 1=119
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      67.621573ms
├─ Worst:     1.104316547s
├─ Completed: 8.224922023s
├─ Workers:   0=141 1=109
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      31.713372ms
├─ Worst:     127.742941ms
├─ Completed: 129.727681ms
├─ Workers:   0=513 1=487
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.888786ms
├─ Worst:     30.540236ms
├─ Completed: 112.727531ms
├─ Workers:   0=417 1=583
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/odwkrh8ekrx562e`]
```
┌─ Best:      826.805µs
├─ Worst:     29.864437ms
├─ Completed: 111.588475ms
├─ Workers:   0=539 1=461
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/odwkrh8ekrx562e`]
```
┌─ Best:      29.711527ms
├─ Worst:     108.860326ms
├─ Completed: 111.022173ms
├─ Workers:   0=556 1=444
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      497.539µs
├─ Worst:     4.91214ms
├─ Completed: 939.537136ms
├─ Workers:   0=427 1=573
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      29.900702ms
├─ Worst:     203.229652ms
├─ Completed: 205.174692ms
├─ Workers:   0=552 1=448
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      31.479711ms
├─ Worst:     221.003036ms
├─ Completed: 223.410854ms
├─ Workers:   0=534 1=466
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      47.972555ms
├─ Worst:     245.293738ms
├─ Completed: 247.640132ms
├─ Workers:   0=534 1=466
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.640902ms
├─ Worst:     20.000118ms
├─ Completed: 75.568785ms
├─ Workers:   0=29 1=71
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.534472ms
├─ Worst:     22.519904ms
├─ Completed: 88.841239ms
├─ Workers:   0=52 1=48
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      2.2102ms
├─ Worst:     17.872473ms
├─ Completed: 82.350853ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      3.610088ms
├─ Worst:     24.245923ms
├─ Completed: 101.790286ms
├─ Workers:   0=52 1=48
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      975.579µs
├─ Worst:     10.136349ms
├─ Completed: 60.330711ms
├─ Workers:   0=35 1=65
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.386432ms
├─ Worst:     47.319771ms
├─ Completed: 154.589411ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.176773ms
├─ Worst:     9.2533ms
├─ Completed: 48.336083ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.61265ms
├─ Worst:     6.602967ms
├─ Completed: 42.099969ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.600938ms
├─ Worst:     49.891857ms
├─ Completed: 150.829908ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.183263ms
├─ Worst:     9.970339ms
├─ Completed: 49.567688ms
├─ Workers:   0=52 1=48
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.301751ms
├─ Worst:     7.304783ms
├─ Completed: 45.869528ms
├─ Workers:   0=36 1=64
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.307217ms
├─ Worst:     52.562099ms
├─ Completed: 178.746021ms
├─ Workers:   0=99 1=1
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      11.946567ms
├─ Worst:     45.133188ms
├─ Completed: 163.672134ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.384705ms
├─ Worst:     9.543045ms
├─ Completed: 52.771914ms
├─ Workers:   0=28 1=72
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      19.698724ms
├─ Worst:     191.705022ms
├─ Completed: 1.053852499s
├─ Workers:   0=52 1=48
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.425948ms
├─ Worst:     10.934121ms
├─ Completed: 56.565811ms
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      14.521034ms
├─ Worst:     82.609371ms
├─ Completed: 432.218678ms
├─ Workers:   0=52 1=48
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      855.839µs
├─ Worst:     12.439318ms
├─ Completed: 61.694355ms
├─ Workers:   0=35 1=65
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      11.960438ms
├─ Worst:     91.565443ms
├─ Completed: 607.884299ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.131746ms
├─ Worst:     11.707496ms
├─ Completed: 51.826071ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      8.109767ms
├─ Worst:     81.268232ms
├─ Completed: 475.01625ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.031871ms
├─ Worst:     24.840258ms
├─ Completed: 116.381815ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      9.85855ms
├─ Worst:     100.022302ms
├─ Completed: 574.24757ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.25453ms
├─ Worst:     15.837337ms
├─ Completed: 86.666864ms
├─ Workers:   0=37 1=63
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      807.917µs
├─ Worst:     4.780712ms
├─ Completed: 1.045002167s
├─ Workers:   0=551 1=449
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      40.866371ms
├─ Worst:     213.708848ms
├─ Completed: 216.164988ms
├─ Workers:   0=553 1=447
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      44.354846ms
├─ Worst:     227.669009ms
├─ Completed: 230.315976ms
├─ Workers:   0=475 1=525
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      57.202479ms
├─ Worst:     263.828157ms
├─ Completed: 266.616778ms
├─ Workers:   0=473 1=527
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.110423ms
├─ Worst:     11.613144ms
├─ Completed: 61.759694ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.220409ms
├─ Worst:     21.949144ms
├─ Completed: 79.905809ms
├─ Workers:   0=60 1=40
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.30018ms
├─ Worst:     18.541751ms
├─ Completed: 84.789266ms
├─ Workers:   0=70 1=30
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.711359ms
├─ Worst:     27.129558ms
├─ Completed: 103.733542ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.247969ms
├─ Worst:     15.139406ms
├─ Completed: 69.165501ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      6.54571ms
├─ Worst:     86.181632ms
├─ Completed: 414.17693ms
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.005825ms
├─ Worst:     9.45329ms
├─ Completed: 53.396066ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.158126ms
├─ Worst:     9.774334ms
├─ Completed: 47.58992ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      7.470884ms
├─ Worst:     77.001675ms
├─ Completed: 369.4338ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.037193ms
├─ Worst:     9.581042ms
├─ Completed: 53.732152ms
├─ Workers:   0=64 1=36
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.143644ms
├─ Worst:     7.739841ms
├─ Completed: 48.901606ms
├─ Workers:   0=73 1=27
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      8.332322ms
├─ Worst:     86.209825ms
├─ Completed: 514.438844ms
├─ Workers:   0=37 1=63
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      7.007326ms
├─ Worst:     83.559934ms
├─ Completed: 455.254309ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.375142ms
├─ Worst:     8.2981ms
├─ Completed: 49.982983ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      49.33625ms
├─ Worst:     449.060128ms
├─ Completed: 2.71650106s
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.493139ms
├─ Worst:     11.586664ms
├─ Completed: 74.184982ms
├─ Workers:   0=70 1=30
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      18.016059ms
├─ Worst:     281.628382ms
├─ Completed: 1.255721212s
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.136231ms
├─ Worst:     9.068941ms
├─ Completed: 52.420085ms
├─ Workers:   0=40 1=60
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      56.697118ms
├─ Worst:     222.376705ms
├─ Completed: 1.452042267s
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.133197ms
├─ Worst:     8.932355ms
├─ Completed: 53.288343ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      18.839409ms
├─ Worst:     167.99207ms
├─ Completed: 1.025959462s
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.299544ms
├─ Worst:     19.195316ms
├─ Completed: 93.214497ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      24.908201ms
├─ Worst:     227.867817ms
├─ Completed: 1.487768665s
├─ Workers:   0=65 1=35
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.266729ms
├─ Worst:     17.807776ms
├─ Completed: 82.480187ms
├─ Workers:   0=72 1=28
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      641.887µs
├─ Worst:     4.596744ms
├─ Completed: 1.047325217s
├─ Workers:   0=496 1=504
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.350959ms
├─ Worst:     218.004118ms
├─ Completed: 220.340658ms
├─ Workers:   0=551 1=449
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      51.254599ms
├─ Worst:     214.548583ms
├─ Completed: 216.79736ms
├─ Workers:   0=529 1=471
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      65.960813ms
├─ Worst:     253.281541ms
├─ Completed: 255.864922ms
├─ Workers:   0=530 1=470
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.260679ms
├─ Worst:     14.157738ms
├─ Completed: 65.637946ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.41379ms
├─ Worst:     16.866408ms
├─ Completed: 77.347606ms
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.396844ms
├─ Worst:     21.314137ms
├─ Completed: 85.952098ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.787443ms
├─ Worst:     26.705188ms
├─ Completed: 108.973396ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.404537ms
├─ Worst:     19.893908ms
├─ Completed: 91.62276ms
├─ Workers:   0=38 1=62
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      29.2881ms
├─ Worst:     177.673384ms
├─ Completed: 1.168769649s
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.119857ms
├─ Worst:     14.318559ms
├─ Completed: 54.382921ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.15556ms
├─ Worst:     7.593447ms
├─ Completed: 46.75413ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      20.996839ms
├─ Worst:     205.984853ms
├─ Completed: 1.177677207s
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.311146ms
├─ Worst:     7.968194ms
├─ Completed: 50.64435ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.322148ms
├─ Worst:     7.998039ms
├─ Completed: 45.863198ms
├─ Workers:   0=39 1=61
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      72.260282ms
├─ Worst:     164.902547ms
├─ Completed: 1.608202505s
├─ Workers:   0=95 1=5
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      33.571621ms
├─ Worst:     160.756563ms
├─ Completed: 1.149048962s
├─ Workers:   0=98 1=2
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.133237ms
├─ Worst:     8.891705ms
├─ Completed: 48.149381ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      114.325018ms
├─ Worst:     1.029205882s
├─ Completed: 5.861103268s
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      878.262µs
├─ Worst:     8.511893ms
├─ Completed: 54.711337ms
├─ Workers:   0=60 1=40
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      47.422677ms
├─ Worst:     461.250371ms
├─ Completed: 2.558981015s
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.249262ms
├─ Worst:     10.303241ms
├─ Completed: 60.510823ms
├─ Workers:   0=38 1=62
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      62.999752ms
├─ Worst:     455.856887ms
├─ Completed: 3.347338315s
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.236312ms
├─ Worst:     7.364403ms
├─ Completed: 51.432297ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      55.526816ms
├─ Worst:     494.937567ms
├─ Completed: 3.063681769s
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.966512ms
├─ Worst:     24.966039ms
├─ Completed: 105.661186ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      67.279098ms
├─ Worst:     608.936283ms
├─ Completed: 3.740025605s
├─ Workers:   0=40 1=60
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.344115ms
├─ Worst:     18.962334ms
├─ Completed: 82.489822ms
├─ Workers:   0=40 1=60
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      603.685µs
├─ Worst:     7.759928ms
├─ Completed: 1.026296258s
├─ Workers:   0=558 1=442
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      42.661703ms
├─ Worst:     261.540685ms
├─ Completed: 263.582999ms
├─ Workers:   0=555 1=445
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      35.080914ms
├─ Worst:     215.801867ms
├─ Completed: 218.421195ms
├─ Workers:   0=419 1=581
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.51164ms
├─ Worst:     272.993523ms
├─ Completed: 276.111949ms
├─ Workers:   0=419 1=581
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.038788ms
├─ Worst:     21.971293ms
├─ Completed: 68.344132ms
├─ Workers:   0=66 1=34
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.185819ms
├─ Worst:     20.988929ms
├─ Completed: 95.458147ms
├─ Workers:   0=90 1=10
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.519599ms
├─ Worst:     22.986986ms
├─ Completed: 92.118478ms
├─ Workers:   0=88 1=12
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.586519ms
├─ Worst:     30.418781ms
├─ Completed: 109.683843ms
├─ Workers:   0=62 1=38
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      2.221162ms
├─ Worst:     35.747383ms
├─ Completed: 130.742176ms
├─ Workers:   0=62 1=38
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      94.865638ms
├─ Worst:     337.097015ms
├─ Completed: 2.222543636s
├─ Workers:   0=52 1=48
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.10645ms
├─ Worst:     8.580479ms
├─ Completed: 48.236284ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      885.048µs
├─ Worst:     9.446688ms
├─ Completed: 50.472288ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      86.264749ms
├─ Worst:     351.555439ms
├─ Completed: 2.274450175s
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      869.113µs
├─ Worst:     14.431815ms
├─ Completed: 56.701288ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.291787ms
├─ Worst:     8.806107ms
├─ Completed: 53.092518ms
├─ Workers:   0=33 1=67
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      79.520914ms
├─ Worst:     356.233314ms
├─ Completed: 3.177830015s
├─ Workers:   1=100
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      36.794113ms
├─ Worst:     302.471043ms
├─ Completed: 2.561686189s
├─ Workers:   0=2 1=98
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.345037ms
├─ Worst:     8.942663ms
├─ Completed: 52.229263ms
├─ Workers:   0=67 1=33
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      209.668248ms
├─ Worst:     1.769110141s
├─ Completed: 15.092166337s
├─ Workers:   0=89 1=11
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.227081ms
├─ Worst:     10.074329ms
├─ Completed: 61.113517ms
├─ Workers:   0=88 1=12
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      90.253181ms
├─ Worst:     898.893111ms
├─ Completed: 5.077575364s
├─ Workers:   0=62 1=38
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.228593ms
├─ Worst:     9.847199ms
├─ Completed: 55.202812ms
├─ Workers:   0=62 1=38
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      175.822708ms
├─ Worst:     815.513348ms
├─ Completed: 6.566508288s
├─ Workers:   0=52 1=48
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.261371ms
├─ Worst:     10.051085ms
├─ Completed: 57.919106ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      108.769952ms
├─ Worst:     1.035108665s
├─ Completed: 6.067975294s
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.969163ms
├─ Worst:     10.857384ms
├─ Completed: 75.533214ms
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      131.636987ms
├─ Worst:     1.153808419s
├─ Completed: 7.167065467s
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.911546ms
├─ Worst:     14.720527ms
├─ Completed: 77.450939ms
├─ Workers:   0=31 1=69
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      49.314821ms
├─ Worst:     1.248561678s
├─ Completed: 1.24960346s
├─ Workers:   0=247 1=253
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      24.212252ms
├─ Worst:     1.212204652s
├─ Completed: 1.21337793s
├─ Workers:   0=292 1=208
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      13.194489ms
├─ Worst:     193.18682ms
├─ Completed: 1.213606474s
├─ Workers:   0=244 1=256
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      13.469331ms
├─ Worst:     145.722463ms
├─ Completed: 1.17829272s
├─ Workers:   0=247 1=253
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      3.208361ms
├─ Worst:     10.757223ms
├─ Completed: 2.546649066s
├─ Workers:   0=291 1=209
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      3.123955ms
├─ Worst:     13.710432ms
├─ Completed: 2.165188717s
├─ Workers:   0=245 1=255
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.014371ms
├─ Worst:     13.646296ms
├─ Completed: 58.100189ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.555994ms
├─ Worst:     8.988962ms
├─ Completed: 49.071356ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      872.317µs
├─ Worst:     16.065325ms
├─ Completed: 64.577733ms
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.034702ms
├─ Worst:     9.909131ms
├─ Completed: 56.135572ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      984.967µs
├─ Worst:     7.981351ms
├─ Completed: 43.778619ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      2.331597ms
├─ Worst:     10.744945ms
├─ Completed: 55.106778ms
├─ Workers:   0=93 1=7
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.005458ms
├─ Worst:     7.842402ms
├─ Completed: 46.944858ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.022094ms
├─ Worst:     15.247558ms
├─ Completed: 60.79629ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      826.68µs
├─ Worst:     9.827699ms
├─ Completed: 45.652008ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      973.941µs
├─ Worst:     16.321599ms
├─ Completed: 54.989622ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      63.669611ms
├─ Worst:     1.815557654s
├─ Completed: 7.129555289s
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      53.736935ms
├─ Worst:     5.15183077s
├─ Completed: 16.93975546s
├─ Workers:   0=49 1=51
└─ Errors:    0
```

---------------------------------------------------
Completed!
