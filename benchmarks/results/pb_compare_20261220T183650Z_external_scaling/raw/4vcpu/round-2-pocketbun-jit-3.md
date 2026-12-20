# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-4vcpu-pocketbun-jit-3
- timestamp: 2026-12-20T17:41:35.694Z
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
┌─ Best:      1.227299ms
├─ Worst:     7.363574ms
├─ Completed: 16.118916ms
├─ Workers:   0=4 1=23 2=23
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      3.144087ms
├─ Worst:     10.828805ms
├─ Completed: 37.176052ms
├─ Workers:   1=50
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      1.041269ms
├─ Worst:     3.72357ms
├─ Completed: 11.368058ms
├─ Workers:   0=1 1=20 2=4
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.011234ms
├─ Worst:     6.534936ms
├─ Completed: 13.063793ms
├─ Workers:   0=8 1=12 2=5
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      106.005092ms
├─ Worst:     1.919672161s
├─ Completed: 4.090930935s
├─ Workers:   0=60 1=118 2=72
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      96.93736ms
├─ Worst:     2.192896504s
├─ Completed: 4.081963153s
├─ Workers:   0=151 1=22 2=77
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      490.138µs
├─ Worst:     330.501609ms
├─ Completed: 492.413741ms
├─ Workers:   0=1431 1=1864 2=1705
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      4.48745ms
├─ Worst:     493.291174ms
├─ Completed: 709.431391ms
├─ Workers:   0=1422 1=2025 2=1553
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      2.499363ms
├─ Worst:     442.008985ms
├─ Completed: 1.202849572s
├─ Workers:   0=4410 1=3666 2=4424
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      12.628249ms
├─ Worst:     319.034002ms
├─ Completed: 1.553892582s
├─ Workers:   0=4229 1=3880 2=4391
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      1.001278ms
├─ Worst:     650.004874ms
├─ Completed: 2.109471998s
├─ Workers:   0=9452 1=7050 2=8498
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      5.77267ms
├─ Worst:     421.623971ms
├─ Completed: 2.903470649s
├─ Workers:   0=9058 1=7464 2=8478
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      354.113µs
├─ Worst:     426.994526ms
├─ Completed: 3.972667613s
├─ Workers:   0=16690 1=17018 2=16292
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      3.037323ms
├─ Worst:     1.094497261s
├─ Completed: 5.613537901s
├─ Workers:   0=22232 1=11653 2=16115
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      119.626395ms
├─ Worst:     4.01664737s
├─ Completed: 4.017285281s
├─ Workers:   0=118 1=46 2=86
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      63.931071ms
├─ Worst:     449.993989ms
├─ Completed: 4.055367339s
├─ Workers:   0=113 1=48 2=89
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      40.305956ms
├─ Worst:     95.352283ms
├─ Completed: 97.829512ms
├─ Workers:   0=267 1=391 2=342
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.376182ms
├─ Worst:     40.831778ms
├─ Completed: 103.458537ms
├─ Workers:   0=413 1=227 2=360
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/k6an97t355f6qmd`]
```
┌─ Best:      463.438µs
├─ Worst:     38.374699ms
├─ Completed: 108.9951ms
├─ Workers:   0=314 1=348 2=338
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/k6an97t355f6qmd`]
```
┌─ Best:      53.464474ms
├─ Worst:     93.371781ms
├─ Completed: 95.673907ms
├─ Workers:   0=255 1=394 2=351
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      793.485µs
├─ Worst:     7.411398ms
├─ Completed: 1.100346185s
├─ Workers:   0=393 1=172 2=435
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      35.852342ms
├─ Worst:     156.912105ms
├─ Completed: 159.434852ms
├─ Workers:   0=311 1=352 2=337
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.000619ms
├─ Worst:     165.316186ms
├─ Completed: 167.43141ms
├─ Workers:   0=413 1=242 2=345
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      36.134757ms
├─ Worst:     155.769454ms
├─ Completed: 157.943617ms
├─ Workers:   0=412 1=249 2=339
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.037652ms
├─ Worst:     15.085189ms
├─ Completed: 67.091359ms
├─ Workers:   0=9 1=55 2=36
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.735934ms
├─ Worst:     19.558924ms
├─ Completed: 75.502572ms
├─ Workers:   0=34 1=41 2=25
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.431896ms
├─ Worst:     16.218515ms
├─ Completed: 79.044613ms
├─ Workers:   0=22 1=45 2=33
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.710375ms
├─ Worst:     24.723559ms
├─ Completed: 98.633433ms
├─ Workers:   0=27 1=51 2=22
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.855033ms
├─ Worst:     9.02776ms
├─ Completed: 42.37415ms
├─ Workers:   0=37 1=39 2=24
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.797156ms
├─ Worst:     41.461445ms
├─ Completed: 105.647632ms
├─ Workers:   0=33 1=45 2=22
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.018233ms
├─ Worst:     6.697272ms
├─ Completed: 34.092573ms
├─ Workers:   0=32 1=50 2=18
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.083011ms
├─ Worst:     8.063188ms
├─ Completed: 35.736026ms
├─ Workers:   0=33 1=46 2=21
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.039891ms
├─ Worst:     35.065708ms
├─ Completed: 115.338391ms
├─ Workers:   0=30 1=52 2=18
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      803.199µs
├─ Worst:     10.217281ms
├─ Completed: 45.617814ms
├─ Workers:   0=48 1=15 2=37
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.212355ms
├─ Worst:     10.073966ms
├─ Completed: 47.576712ms
├─ Workers:   0=56 2=44
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.932479ms
├─ Worst:     35.369454ms
├─ Completed: 110.325882ms
├─ Workers:   0=48 2=52
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      5.016812ms
├─ Worst:     31.602164ms
├─ Completed: 162.319224ms
├─ Workers:   0=4 1=8 2=88
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.174759ms
├─ Worst:     9.046228ms
├─ Completed: 37.128933ms
├─ Workers:   0=14 1=50 2=36
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      11.93752ms
├─ Worst:     138.41499ms
├─ Completed: 688.110368ms
├─ Workers:   0=33 1=43 2=24
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.157733ms
├─ Worst:     11.606582ms
├─ Completed: 52.357439ms
├─ Workers:   0=23 1=44 2=33
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      4.245361ms
├─ Worst:     71.493947ms
├─ Completed: 303.362951ms
├─ Workers:   0=27 1=51 2=22
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.095379ms
├─ Worst:     4.110258ms
├─ Completed: 23.333727ms
├─ Workers:   0=37 1=39 2=24
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      10.452134ms
├─ Worst:     78.744562ms
├─ Completed: 351.163519ms
├─ Workers:   0=31 1=48 2=21
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.220417ms
├─ Worst:     9.444318ms
├─ Completed: 40.99291ms
├─ Workers:   0=32 1=49 2=19
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      7.731629ms
├─ Worst:     61.322935ms
├─ Completed: 262.489852ms
├─ Workers:   0=34 1=46 2=20
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.166562ms
├─ Worst:     21.773608ms
├─ Completed: 82.990573ms
├─ Workers:   0=29 1=52 2=19
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      7.575193ms
├─ Worst:     73.463511ms
├─ Completed: 368.509042ms
├─ Workers:   0=51 1=9 2=40
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.614881ms
├─ Worst:     11.474973ms
├─ Completed: 65.293182ms
├─ Workers:   0=57 2=43
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      540.423µs
├─ Worst:     5.404395ms
├─ Completed: 990.579883ms
├─ Workers:   0=281 1=382 2=337
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.385644ms
├─ Worst:     146.869296ms
├─ Completed: 149.14421ms
├─ Workers:   0=319 1=304 2=377
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      31.931059ms
├─ Worst:     177.64811ms
├─ Completed: 180.0993ms
├─ Workers:   0=237 1=353 2=410
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      37.713073ms
├─ Worst:     187.763649ms
├─ Completed: 190.646408ms
├─ Workers:   0=233 1=357 2=410
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.858498ms
├─ Worst:     11.685201ms
├─ Completed: 48.887094ms
├─ Workers:   0=27 1=47 2=26
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.314328ms
├─ Worst:     11.832523ms
├─ Completed: 65.918583ms
├─ Workers:   0=48 1=39 2=13
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.418396ms
├─ Worst:     12.354047ms
├─ Completed: 72.048883ms
├─ Workers:   0=49 1=33 2=18
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.310893ms
├─ Worst:     31.703847ms
├─ Completed: 124.161001ms
├─ Workers:   0=49 1=34 2=17
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.146025ms
├─ Worst:     14.263682ms
├─ Completed: 55.61993ms
├─ Workers:   0=43 1=31 2=26
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      4.084168ms
├─ Worst:     65.629127ms
├─ Completed: 216.071222ms
├─ Workers:   0=29 1=46 2=25
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      985.764µs
├─ Worst:     10.323301ms
├─ Completed: 40.324253ms
├─ Workers:   0=36 1=48 2=16
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.927171ms
├─ Worst:     7.883178ms
├─ Completed: 38.698016ms
├─ Workers:   0=32 1=46 2=22
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      5.286058ms
├─ Worst:     62.339485ms
├─ Completed: 186.276339ms
├─ Workers:   0=27 1=49 2=24
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.738697ms
├─ Worst:     6.842982ms
├─ Completed: 34.949181ms
├─ Workers:   0=32 1=46 2=22
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.149737ms
├─ Worst:     7.866272ms
├─ Completed: 43.318512ms
├─ Workers:   0=41 1=20 2=39
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      22.016173ms
├─ Worst:     57.748845ms
├─ Completed: 354.45234ms
├─ Workers:   2=100
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      7.968255ms
├─ Worst:     68.674932ms
├─ Completed: 315.251318ms
├─ Workers:   0=4 1=7 2=89
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.252946ms
├─ Worst:     5.141109ms
├─ Completed: 32.737352ms
├─ Workers:   0=29 1=47 2=24
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      51.491525ms
├─ Worst:     241.453422ms
├─ Completed: 1.632666518s
├─ Workers:   0=48 1=36 2=16
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.905319ms
├─ Worst:     6.789481ms
├─ Completed: 39.968818ms
├─ Workers:   0=48 1=33 2=19
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      10.074877ms
├─ Worst:     118.675934ms
├─ Completed: 559.037791ms
├─ Workers:   0=51 1=30 2=19
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.732228ms
├─ Worst:     6.07877ms
├─ Completed: 33.652138ms
├─ Workers:   0=39 1=35 2=26
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      17.281315ms
├─ Worst:     183.385128ms
├─ Completed: 957.064419ms
├─ Workers:   0=28 1=52 2=20
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.110342ms
├─ Worst:     8.812186ms
├─ Completed: 41.10594ms
├─ Workers:   0=39 1=43 2=18
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      18.720602ms
├─ Worst:     105.345767ms
├─ Completed: 560.217778ms
├─ Workers:   0=30 1=48 2=22
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.710695ms
├─ Worst:     19.502689ms
├─ Completed: 88.365766ms
├─ Workers:   0=29 1=47 2=24
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      23.33553ms
├─ Worst:     123.78118ms
├─ Completed: 702.465828ms
├─ Workers:   0=31 1=47 2=22
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.752428ms
├─ Worst:     16.881383ms
├─ Completed: 81.137753ms
├─ Workers:   0=37 1=14 2=49
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      588.825µs
├─ Worst:     5.684957ms
├─ Completed: 1.037227187s
├─ Workers:   0=322 1=335 2=343
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      34.080684ms
├─ Worst:     148.145137ms
├─ Completed: 150.478088ms
├─ Workers:   0=318 1=301 2=381
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.239458ms
├─ Worst:     145.54275ms
├─ Completed: 147.8484ms
├─ Workers:   0=242 1=361 2=397
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      40.21547ms
├─ Worst:     169.5963ms
├─ Completed: 171.684853ms
├─ Workers:   0=240 1=362 2=398
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.530854ms
├─ Worst:     11.374643ms
├─ Completed: 50.743829ms
├─ Workers:   0=21 1=40 2=39
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.890246ms
├─ Worst:     15.066852ms
├─ Completed: 79.173807ms
├─ Workers:   0=25 1=48 2=27
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.397744ms
├─ Worst:     18.415693ms
├─ Completed: 85.123363ms
├─ Workers:   0=59 1=20 2=21
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.730445ms
├─ Worst:     25.398035ms
├─ Completed: 107.201049ms
├─ Workers:   0=62 1=19 2=19
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.602973ms
├─ Worst:     21.310229ms
├─ Completed: 69.838074ms
├─ Workers:   0=42 1=32 2=26
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      16.87921ms
├─ Worst:     157.608864ms
├─ Completed: 781.775832ms
├─ Workers:   0=25 1=38 2=37
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      628.006µs
├─ Worst:     4.084689ms
├─ Completed: 17.366623ms
├─ Workers:   0=28 1=36 2=36
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      822.208µs
├─ Worst:     7.702795ms
├─ Completed: 35.089864ms
├─ Workers:   0=34 1=31 2=35
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      20.763067ms
├─ Worst:     143.532824ms
├─ Completed: 785.153485ms
├─ Workers:   0=26 1=40 2=34
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      880.737µs
├─ Worst:     11.641093ms
├─ Completed: 38.254468ms
├─ Workers:   0=31 1=34 2=35
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      914.357µs
├─ Worst:     8.292193ms
├─ Completed: 34.636161ms
├─ Workers:   0=31 1=32 2=37
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      16.531036ms
├─ Worst:     171.038921ms
├─ Completed: 854.349073ms
├─ Workers:   0=29 1=38 2=33
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      14.6804ms
├─ Worst:     124.820544ms
├─ Completed: 729.371812ms
├─ Workers:   0=5 1=35 2=60
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.464676ms
├─ Worst:     6.251982ms
├─ Completed: 33.543185ms
├─ Workers:   0=18 1=43 2=39
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      75.56214ms
├─ Worst:     739.302942ms
├─ Completed: 3.774673304s
├─ Workers:   0=27 1=45 2=28
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.241939ms
├─ Worst:     11.190656ms
├─ Completed: 59.192086ms
├─ Workers:   0=60 1=20 2=20
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      29.293299ms
├─ Worst:     383.137493ms
├─ Completed: 2.062403491s
├─ Workers:   0=61 1=18 2=21
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.086026ms
├─ Worst:     10.385413ms
├─ Completed: 36.4358ms
├─ Workers:   0=41 1=35 2=24
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      44.542985ms
├─ Worst:     420.696615ms
├─ Completed: 2.139974537s
├─ Workers:   0=26 1=36 2=38
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.066896ms
├─ Worst:     8.131141ms
├─ Completed: 39.321234ms
├─ Workers:   0=27 1=38 2=35
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      58.215666ms
├─ Worst:     316.299167ms
├─ Completed: 1.864435761s
├─ Workers:   0=35 1=30 2=35
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.872469ms
├─ Worst:     20.847894ms
├─ Completed: 82.527056ms
├─ Workers:   0=24 1=42 2=34
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      54.977682ms
├─ Worst:     463.351768ms
├─ Completed: 2.25247261s
├─ Workers:   0=32 1=33 2=35
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.023421ms
├─ Worst:     8.454116ms
├─ Completed: 43.166662ms
├─ Workers:   0=34 1=29 2=37
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      871.161µs
├─ Worst:     7.795645ms
├─ Completed: 1.102996305s
├─ Workers:   0=329 1=339 2=332
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      34.347076ms
├─ Worst:     152.004957ms
├─ Completed: 154.156606ms
├─ Workers:   0=326 1=342 2=332
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      53.39443ms
├─ Worst:     144.69964ms
├─ Completed: 147.302599ms
├─ Workers:   0=334 1=341 2=325
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.979286ms
├─ Worst:     146.082141ms
├─ Completed: 148.988897ms
├─ Workers:   0=332 1=340 2=328
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.429331ms
├─ Worst:     15.409006ms
├─ Completed: 58.314597ms
├─ Workers:   0=31 1=29 2=40
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.66764ms
├─ Worst:     17.88223ms
├─ Completed: 74.066159ms
├─ Workers:   0=26 1=26 2=48
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.271935ms
├─ Worst:     19.842321ms
├─ Completed: 75.643474ms
├─ Workers:   0=27 1=44 2=29
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.672698ms
├─ Worst:     24.283786ms
├─ Completed: 81.01535ms
├─ Workers:   0=35 1=30 2=35
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.625647ms
├─ Worst:     27.584916ms
├─ Completed: 95.330771ms
├─ Workers:   0=34 1=35 2=31
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      30.505573ms
├─ Worst:     297.252192ms
├─ Completed: 1.456499387s
├─ Workers:   0=34 1=30 2=36
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      936.12µs
├─ Worst:     8.460657ms
├─ Completed: 38.506267ms
├─ Workers:   0=33 1=30 2=37
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      850.941µs
├─ Worst:     10.826938ms
├─ Completed: 38.721843ms
├─ Workers:   0=30 1=34 2=36
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      31.751119ms
├─ Worst:     340.805156ms
├─ Completed: 1.524933367s
├─ Workers:   0=41 1=36 2=23
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      850.18µs
├─ Worst:     8.643583ms
├─ Completed: 36.772187ms
├─ Workers:   0=32 1=31 2=37
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      854.396µs
├─ Worst:     7.446892ms
├─ Completed: 38.033926ms
├─ Workers:   0=30 1=33 2=37
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      32.359965ms
├─ Worst:     345.179902ms
├─ Completed: 1.597381599s
├─ Workers:   0=35 1=28 2=37
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      26.708277ms
├─ Worst:     274.084324ms
├─ Completed: 1.770294111s
├─ Workers:   0=29 1=58 2=13
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.039704ms
├─ Worst:     8.865426ms
├─ Completed: 40.446097ms
├─ Workers:   0=31 1=28 2=41
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      154.841328ms
├─ Worst:     1.570975298s
├─ Completed: 7.823470472s
├─ Workers:   0=29 1=25 2=46
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.166786ms
├─ Worst:     12.074646ms
├─ Completed: 48.520642ms
├─ Workers:   0=25 1=44 2=31
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      62.968782ms
├─ Worst:     482.216115ms
├─ Completed: 3.008820403s
├─ Workers:   0=33 1=34 2=33
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.041398ms
├─ Worst:     8.714179ms
├─ Completed: 35.795406ms
├─ Workers:   0=35 1=33 2=32
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      89.028123ms
├─ Worst:     772.111333ms
├─ Completed: 4.096722143s
├─ Workers:   0=33 1=30 2=37
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.129721ms
├─ Worst:     6.391162ms
├─ Completed: 35.370746ms
├─ Workers:   0=36 1=27 2=37
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      81.940303ms
├─ Worst:     748.642174ms
├─ Completed: 3.865099781s
├─ Workers:   0=28 1=38 2=34
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.78688ms
├─ Worst:     19.784923ms
├─ Completed: 71.376178ms
├─ Workers:   0=42 1=32 2=26
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      97.011521ms
├─ Worst:     1.064288646s
├─ Completed: 4.524114178s
├─ Workers:   0=30 1=33 2=37
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.956214ms
├─ Worst:     10.793027ms
├─ Completed: 55.304515ms
├─ Workers:   0=31 1=34 2=35
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      34.758234ms
├─ Worst:     663.871369ms
├─ Completed: 664.973788ms
├─ Workers:   0=149 1=181 2=170
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      22.072949ms
├─ Worst:     602.189154ms
├─ Completed: 603.529771ms
├─ Workers:   0=167 1=162 2=171
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.823481ms
├─ Worst:     113.683188ms
├─ Completed: 608.250657ms
├─ Workers:   0=190 1=154 2=156
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.728328ms
├─ Worst:     133.335612ms
├─ Completed: 633.090371ms
├─ Workers:   0=112 1=218 2=170
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      5.502803ms
├─ Worst:     11.548345ms
├─ Completed: 3.540303345s
├─ Workers:   0=179 1=151 2=170
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      3.149981ms
├─ Worst:     11.91064ms
├─ Completed: 3.46977435s
├─ Workers:   0=178 1=130 2=192
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.424624ms
├─ Worst:     14.48087ms
├─ Completed: 52.685822ms
├─ Workers:   0=18 1=51 2=31
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.051143ms
├─ Worst:     9.340251ms
├─ Completed: 38.148529ms
├─ Workers:   0=27 1=45 2=28
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.021688ms
├─ Worst:     14.372065ms
├─ Completed: 54.680575ms
├─ Workers:   0=15 1=68 2=17
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      844.822µs
├─ Worst:     11.218508ms
├─ Completed: 44.883027ms
├─ Workers:   0=27 1=44 2=29
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      899.976µs
├─ Worst:     10.521779ms
├─ Completed: 40.949565ms
├─ Workers:   0=40 1=17 2=43
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      884.261µs
├─ Worst:     11.354992ms
├─ Completed: 46.046838ms
├─ Workers:   0=47 1=12 2=41
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      890.109µs
├─ Worst:     8.344933ms
├─ Completed: 42.224144ms
├─ Workers:   0=27 1=45 2=28
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      894.656µs
├─ Worst:     9.410056ms
├─ Completed: 41.693065ms
├─ Workers:   0=39 1=31 2=30
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      833.365µs
├─ Worst:     8.530692ms
├─ Completed: 42.50774ms
├─ Workers:   0=41 1=29 2=30
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      870.58µs
├─ Worst:     16.371415ms
├─ Completed: 42.782324ms
├─ Workers:   0=40 1=29 2=31
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      63.918223ms
├─ Worst:     2.054899194s
├─ Completed: 7.675629765s
├─ Workers:   0=43 1=15 2=42
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      894.456µs
├─ Worst:     6.170326007s
├─ Completed: 17.21744969s
├─ Workers:   0=28 1=27 2=45
└─ Errors:    0
```

---------------------------------------------------
Completed!
