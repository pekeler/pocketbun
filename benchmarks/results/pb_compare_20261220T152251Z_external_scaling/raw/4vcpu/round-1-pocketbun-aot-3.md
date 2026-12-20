# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-4vcpu-pocketbun-aot-3
- timestamp: 2026-12-20T12:51:56.674Z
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
┌─ Best:      705.282µs
├─ Worst:     7.470862ms
├─ Completed: 17.50222ms
├─ Workers:   0=14 1=13 2=23
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      914.107µs
├─ Worst:     6.238045ms
├─ Completed: 13.864611ms
├─ Workers:   0=15 1=15 2=20
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      767.466µs
├─ Worst:     3.535666ms
├─ Completed: 7.895241ms
├─ Workers:   0=8 1=6 2=11
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      602.537µs
├─ Worst:     4.359295ms
├─ Completed: 9.41538ms
├─ Workers:   0=7 1=7 2=11
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      106.79816ms
├─ Worst:     2.090555645s
├─ Completed: 4.039908055s
├─ Workers:   0=112 1=71 2=67
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      74.062126ms
├─ Worst:     2.924008727s
├─ Completed: 4.198934975s
├─ Workers:   0=74 1=92 2=84
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      2.739657ms
├─ Worst:     415.372978ms
├─ Completed: 477.210451ms
├─ Workers:   0=1177 1=1529 2=2294
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      19.239697ms
├─ Worst:     263.465378ms
├─ Completed: 656.772762ms
├─ Workers:   0=1713 1=1570 2=1717
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      3.484668ms
├─ Worst:     503.911295ms
├─ Completed: 1.178866432s
├─ Workers:   0=5954 1=2702 2=3844
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      10.911924ms
├─ Worst:     600.508132ms
├─ Completed: 1.652105882s
├─ Workers:   0=4478 1=4392 2=3630
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      1.123262ms
├─ Worst:     357.784042ms
├─ Completed: 2.276791146s
├─ Workers:   0=7429 1=9013 2=8558
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      10.463941ms
├─ Worst:     413.705525ms
├─ Completed: 3.190827446s
├─ Workers:   0=7623 1=8937 2=8440
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      365.23µs
├─ Worst:     740.811513ms
├─ Completed: 4.578279711s
├─ Workers:   0=16120 1=21510 2=12370
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.901064ms
├─ Worst:     630.226701ms
├─ Completed: 6.30396412s
├─ Workers:   0=15573 1=18418 2=16009
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      209.283924ms
├─ Worst:     4.01391145s
├─ Completed: 4.014262119s
├─ Workers:   0=76 1=96 2=78
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      65.222954ms
├─ Worst:     381.151446ms
├─ Completed: 4.048694988s
├─ Workers:   0=81 1=74 2=95
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      41.247543ms
├─ Worst:     93.961937ms
├─ Completed: 96.263062ms
├─ Workers:   0=351 1=307 2=342
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      500.833µs
├─ Worst:     34.854084ms
├─ Completed: 91.512348ms
├─ Workers:   0=329 1=403 2=268
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/w7odh759qhyesry`]
```
┌─ Best:      375.275µs
├─ Worst:     21.05418ms
├─ Completed: 79.215897ms
├─ Workers:   0=343 1=303 2=354
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/w7odh759qhyesry`]
```
┌─ Best:      32.415781ms
├─ Worst:     99.52095ms
├─ Completed: 101.645339ms
├─ Workers:   0=363 1=282 2=355
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      528.256µs
├─ Worst:     3.906653ms
├─ Completed: 1.043568047s
├─ Workers:   0=331 1=405 2=264
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      48.441808ms
├─ Worst:     152.063033ms
├─ Completed: 154.169225ms
├─ Workers:   0=306 1=357 2=337
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      42.52101ms
├─ Worst:     147.744088ms
├─ Completed: 150.254639ms
├─ Workers:   0=352 1=254 2=394
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.0264ms
├─ Worst:     139.508545ms
├─ Completed: 142.2003ms
├─ Workers:   0=349 1=255 2=396
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.457406ms
├─ Worst:     11.078115ms
├─ Completed: 56.003427ms
├─ Workers:   0=34 1=33 2=33
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      799.394µs
├─ Worst:     12.092062ms
├─ Completed: 61.432414ms
├─ Workers:   0=34 1=39 2=27
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.234198ms
├─ Worst:     17.458414ms
├─ Completed: 69.568357ms
├─ Workers:   0=33 1=41 2=26
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.091393ms
├─ Worst:     18.027701ms
├─ Completed: 80.221903ms
├─ Workers:   0=28 1=45 2=27
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.068649ms
├─ Worst:     14.358686ms
├─ Completed: 51.962631ms
├─ Workers:   0=31 1=35 2=34
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.75992ms
├─ Worst:     37.848574ms
├─ Completed: 109.761143ms
├─ Workers:   0=35 1=32 2=33
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      845.353µs
├─ Worst:     9.146665ms
├─ Completed: 36.897713ms
├─ Workers:   0=35 1=32 2=33
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      868.939µs
├─ Worst:     6.951541ms
├─ Completed: 31.354934ms
├─ Workers:   0=35 1=33 2=32
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.425463ms
├─ Worst:     41.706945ms
├─ Completed: 112.360006ms
├─ Workers:   0=35 1=32 2=33
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.105123ms
├─ Worst:     4.958808ms
├─ Completed: 25.710503ms
├─ Workers:   0=32 1=34 2=34
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      973.626µs
├─ Worst:     5.985524ms
├─ Completed: 28.018469ms
├─ Workers:   0=35 1=32 2=33
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.781212ms
├─ Worst:     41.987027ms
├─ Completed: 115.370231ms
├─ Workers:   0=36 1=17 2=47
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.60003ms
├─ Worst:     31.138097ms
├─ Completed: 104.470483ms
├─ Workers:   0=40 1=6 2=54
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      917.641µs
├─ Worst:     7.345023ms
├─ Completed: 34.58625ms
├─ Workers:   0=32 1=33 2=35
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      11.567471ms
├─ Worst:     120.392624ms
├─ Completed: 586.02592ms
├─ Workers:   0=34 1=42 2=24
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.468872ms
├─ Worst:     9.970777ms
├─ Completed: 42.409373ms
├─ Workers:   0=33 1=40 2=27
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      4.394237ms
├─ Worst:     64.856712ms
├─ Completed: 259.252594ms
├─ Workers:   0=28 1=46 2=26
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.641312ms
├─ Worst:     6.296913ms
├─ Completed: 36.142715ms
├─ Workers:   0=31 1=34 2=35
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      6.910367ms
├─ Worst:     78.261791ms
├─ Completed: 371.545588ms
├─ Workers:   0=34 1=29 2=37
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.135921ms
├─ Worst:     10.242897ms
├─ Completed: 42.717206ms
├─ Workers:   0=35 1=33 2=32
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      5.619424ms
├─ Worst:     65.589575ms
├─ Completed: 280.47761ms
├─ Workers:   0=39 1=32 2=29
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.87933ms
├─ Worst:     20.887168ms
├─ Completed: 74.267104ms
├─ Workers:   0=33 1=33 2=34
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      6.597206ms
├─ Worst:     74.870573ms
├─ Completed: 308.891094ms
├─ Workers:   0=33 1=33 2=34
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.681623ms
├─ Worst:     16.290905ms
├─ Completed: 68.349862ms
├─ Workers:   0=34 1=32 2=34
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      641.787µs
├─ Worst:     4.763304ms
├─ Completed: 1.055198224s
├─ Workers:   0=341 1=311 2=348
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      47.709686ms
├─ Worst:     147.675956ms
├─ Completed: 149.877643ms
├─ Workers:   0=336 1=320 2=344
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      32.102219ms
├─ Worst:     137.065566ms
├─ Completed: 139.697219ms
├─ Workers:   0=375 1=348 2=277
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      42.256613ms
├─ Worst:     153.530043ms
├─ Completed: 156.040104ms
├─ Workers:   0=373 1=348 2=279
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.308351ms
├─ Worst:     9.628511ms
├─ Completed: 51.794738ms
├─ Workers:   0=29 1=35 2=36
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.086516ms
├─ Worst:     17.29608ms
├─ Completed: 70.000238ms
├─ Workers:   0=40 1=28 2=32
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.316303ms
├─ Worst:     15.449289ms
├─ Completed: 59.412932ms
├─ Workers:   0=22 1=29 2=49
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.58067ms
├─ Worst:     21.627102ms
├─ Completed: 83.713892ms
├─ Workers:   0=26 1=24 2=50
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.689604ms
├─ Worst:     12.557754ms
├─ Completed: 54.537138ms
├─ Workers:   0=32 1=36 2=32
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.656047ms
├─ Worst:     68.976707ms
├─ Completed: 206.234292ms
├─ Workers:   0=32 1=32 2=36
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      900.797µs
├─ Worst:     8.045117ms
├─ Completed: 35.884376ms
├─ Workers:   0=32 1=33 2=35
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.026546ms
├─ Worst:     7.809642ms
├─ Completed: 35.80735ms
├─ Workers:   0=33 1=32 2=35
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      4.003098ms
├─ Worst:     66.246274ms
├─ Completed: 198.685162ms
├─ Workers:   0=32 1=32 2=36
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      925.555µs
├─ Worst:     7.810674ms
├─ Completed: 35.351754ms
├─ Workers:   0=32 1=34 2=34
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.066607ms
├─ Worst:     7.066793ms
├─ Completed: 32.353617ms
├─ Workers:   0=35 1=30 2=35
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      7.008105ms
├─ Worst:     70.558649ms
├─ Completed: 310.260666ms
├─ Workers:   0=33 1=36 2=31
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      3.483886ms
├─ Worst:     76.641089ms
├─ Completed: 309.454341ms
├─ Workers:   0=67 1=28 2=5
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      981.138µs
├─ Worst:     6.853593ms
├─ Completed: 35.204631ms
├─ Workers:   0=25 1=39 2=36
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      34.684859ms
├─ Worst:     308.49635ms
├─ Completed: 1.631474399s
├─ Workers:   0=40 1=24 2=36
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.258796ms
├─ Worst:     10.341365ms
├─ Completed: 42.851129ms
├─ Workers:   0=24 1=29 2=47
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      10.838765ms
├─ Worst:     134.847395ms
├─ Completed: 615.281391ms
├─ Workers:   0=24 1=26 2=50
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      589.237µs
├─ Worst:     7.176479ms
├─ Completed: 27.316392ms
├─ Workers:   0=34 1=35 2=31
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      17.077941ms
├─ Worst:     152.980996ms
├─ Completed: 845.830833ms
├─ Workers:   0=33 1=31 2=36
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      645.663µs
├─ Worst:     5.45173ms
├─ Completed: 29.322473ms
├─ Workers:   0=30 1=36 2=34
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      10.20463ms
├─ Worst:     127.825059ms
├─ Completed: 618.100937ms
├─ Workers:   0=33 1=31 2=36
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.663316ms
├─ Worst:     20.090529ms
├─ Completed: 81.002338ms
├─ Workers:   0=30 1=34 2=36
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      16.140449ms
├─ Worst:     161.459807ms
├─ Completed: 712.267172ms
├─ Workers:   0=35 1=30 2=35
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      958.935µs
├─ Worst:     14.263682ms
├─ Completed: 59.330639ms
├─ Workers:   0=33 1=33 2=34
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      838.101µs
├─ Worst:     5.014433ms
├─ Completed: 1.051307174s
├─ Workers:   0=346 1=313 2=341
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.093102ms
├─ Worst:     156.306886ms
├─ Completed: 158.791738ms
├─ Workers:   0=343 1=313 2=344
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      32.444525ms
├─ Worst:     145.674272ms
├─ Completed: 148.333005ms
├─ Workers:   0=323 1=337 2=340
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      38.236429ms
├─ Worst:     166.198393ms
├─ Completed: 168.800442ms
├─ Workers:   0=321 1=341 2=338
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      2.021254ms
├─ Worst:     12.532976ms
├─ Completed: 54.025939ms
├─ Workers:   0=25 1=55 2=20
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.574141ms
├─ Worst:     21.111014ms
├─ Completed: 67.257457ms
├─ Workers:   0=47 1=37 2=16
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.36068ms
├─ Worst:     18.572473ms
├─ Completed: 76.756925ms
├─ Workers:   0=43 1=23 2=34
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.61982ms
├─ Worst:     23.553224ms
├─ Completed: 89.784645ms
├─ Workers:   0=23 1=39 2=38
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.950507ms
├─ Worst:     14.601021ms
├─ Completed: 70.183044ms
├─ Workers:   0=28 1=48 2=24
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      16.016352ms
├─ Worst:     153.951579ms
├─ Completed: 866.199832ms
├─ Workers:   0=32 1=49 2=19
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.251664ms
├─ Worst:     6.589735ms
├─ Completed: 39.078046ms
├─ Workers:   0=30 1=50 2=20
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.056732ms
├─ Worst:     7.611153ms
├─ Completed: 37.810926ms
├─ Workers:   0=28 1=52 2=20
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      16.285357ms
├─ Worst:     157.813094ms
├─ Completed: 911.460248ms
├─ Workers:   0=30 1=51 2=19
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.114207ms
├─ Worst:     8.873595ms
├─ Completed: 48.348688ms
├─ Workers:   0=52 1=1 2=47
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.236492ms
├─ Worst:     6.735214ms
├─ Completed: 43.03822ms
├─ Workers:   0=44 2=56
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      15.894059ms
├─ Worst:     160.370506ms
├─ Completed: 976.799067ms
├─ Workers:   0=41 2=59
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      14.317103ms
├─ Worst:     102.833938ms
├─ Completed: 786.05849ms
├─ Workers:   0=19 1=9 2=72
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.131134ms
├─ Worst:     7.417441ms
├─ Completed: 42.045566ms
├─ Workers:   0=27 1=56 2=17
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      74.528638ms
├─ Worst:     882.626934ms
├─ Completed: 3.991765947s
├─ Workers:   0=45 1=32 2=23
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      956.19µs
├─ Worst:     9.866421ms
├─ Completed: 45.458315ms
├─ Workers:   0=41 1=25 2=34
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      30.847851ms
├─ Worst:     279.869964ms
├─ Completed: 1.491218949s
├─ Workers:   0=24 1=39 2=37
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.126827ms
├─ Worst:     7.032311ms
├─ Completed: 38.768138ms
├─ Workers:   0=29 1=49 2=22
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      44.168653ms
├─ Worst:     445.966454ms
├─ Completed: 2.311865713s
├─ Workers:   0=33 1=47 2=20
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      979.926µs
├─ Worst:     10.25223ms
├─ Completed: 48.729391ms
├─ Workers:   0=30 1=51 2=19
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      40.782123ms
├─ Worst:     484.747073ms
├─ Completed: 2.396451879s
├─ Workers:   0=27 1=52 2=21
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.838028ms
├─ Worst:     23.29219ms
├─ Completed: 104.940461ms
├─ Workers:   0=31 1=45 2=24
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      49.11944ms
├─ Worst:     440.65814ms
├─ Completed: 2.583631182s
├─ Workers:   0=52 2=48
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      891.173µs
├─ Worst:     12.160976ms
├─ Completed: 71.481379ms
├─ Workers:   0=46 2=54
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      866.064µs
├─ Worst:     8.059539ms
├─ Completed: 1.132254189s
├─ Workers:   0=314 1=366 2=320
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      29.821464ms
├─ Worst:     185.394875ms
├─ Completed: 187.658614ms
├─ Workers:   0=354 1=260 2=386
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.483196ms
├─ Worst:     148.796895ms
├─ Completed: 151.307576ms
├─ Workers:   0=405 1=370 2=225
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      40.770215ms
├─ Worst:     179.263631ms
├─ Completed: 182.314947ms
├─ Workers:   0=399 1=370 2=231
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.718749ms
├─ Worst:     14.868063ms
├─ Completed: 55.464215ms
├─ Workers:   0=35 1=35 2=30
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.306878ms
├─ Worst:     23.063505ms
├─ Completed: 78.671797ms
├─ Workers:   0=14 1=15 2=71
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      2.107674ms
├─ Worst:     20.274435ms
├─ Completed: 75.07415ms
├─ Workers:   0=13 1=17 2=70
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.326058ms
├─ Worst:     23.105299ms
├─ Completed: 83.880413ms
├─ Workers:   0=24 1=24 2=52
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.986342ms
├─ Worst:     26.340482ms
├─ Completed: 96.273458ms
├─ Workers:   0=30 1=38 2=32
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      30.544835ms
├─ Worst:     228.948121ms
├─ Completed: 1.366334339s
├─ Workers:   0=34 1=34 2=32
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.02948ms
├─ Worst:     10.452312ms
├─ Completed: 44.884431ms
├─ Workers:   0=32 1=38 2=30
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.276633ms
├─ Worst:     5.473314ms
├─ Completed: 28.626715ms
├─ Workers:   0=33 1=34 2=33
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      30.443281ms
├─ Worst:     229.871571ms
├─ Completed: 1.421135176s
├─ Workers:   0=33 1=34 2=33
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      966.945µs
├─ Worst:     7.299324ms
├─ Completed: 41.145208ms
├─ Workers:   0=31 1=39 2=30
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      924.282µs
├─ Worst:     10.146322ms
├─ Completed: 43.585695ms
├─ Workers:   0=37 1=35 2=28
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      31.95615ms
├─ Worst:     317.037753ms
├─ Completed: 1.828083704s
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      25.969152ms
├─ Worst:     328.078942ms
├─ Completed: 1.850160104s
├─ Workers:   0=69 1=25 2=6
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.092967ms
├─ Worst:     10.004698ms
├─ Completed: 41.671581ms
├─ Workers:   0=33 1=32 2=35
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      157.489096ms
├─ Worst:     1.609761658s
├─ Completed: 11.37132463s
├─ Workers:   0=13 1=16 2=71
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      917.181µs
├─ Worst:     11.956738ms
├─ Completed: 61.228968ms
├─ Workers:   0=14 1=17 2=69
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      60.391397ms
├─ Worst:     653.333652ms
├─ Completed: 3.570266152s
├─ Workers:   0=28 1=25 2=47
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      991.904µs
├─ Worst:     7.589311ms
├─ Completed: 40.895022ms
├─ Workers:   0=27 1=41 2=32
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      85.778092ms
├─ Worst:     817.646495ms
├─ Completed: 3.985274659s
├─ Workers:   0=37 1=30 2=33
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.398196ms
├─ Worst:     7.135316ms
├─ Completed: 35.711425ms
├─ Workers:   0=30 1=40 2=30
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      83.445688ms
├─ Worst:     680.717245ms
├─ Completed: 3.622123854s
├─ Workers:   0=32 1=36 2=32
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.099932ms
├─ Worst:     22.321619ms
├─ Completed: 77.984844ms
├─ Workers:   0=34 1=33 2=33
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      99.969776ms
├─ Worst:     817.409277ms
├─ Completed: 4.426149826s
├─ Workers:   0=29 1=38 2=33
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.265706ms
├─ Worst:     14.986872ms
├─ Completed: 69.992567ms
├─ Workers:   0=42 1=38 2=20
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      29.607492ms
├─ Worst:     2.357677681s
├─ Completed: 2.358959011s
├─ Workers:   0=179 1=128 2=193
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      34.86464ms
├─ Worst:     2.055994594s
├─ Completed: 2.057250956s
├─ Workers:   0=160 1=173 2=167
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      9.603504ms
├─ Worst:     412.240048ms
├─ Completed: 2.0387428s
├─ Workers:   0=160 1=196 2=144
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      9.696621ms
├─ Worst:     449.55083ms
├─ Completed: 2.328168945s
├─ Workers:   0=214 1=96 2=190
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      9.382698ms
├─ Worst:     28.094435ms
├─ Completed: 11.240964617s
├─ Workers:   0=139 1=193 2=168
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      9.404029ms
├─ Worst:     37.346693ms
├─ Completed: 10.894434238s
├─ Workers:   0=165 1=152 2=183
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      977.904µs
├─ Worst:     10.436505ms
├─ Completed: 36.032553ms
├─ Workers:   0=33 1=23 2=44
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      966.106µs
├─ Worst:     8.268147ms
├─ Completed: 33.718636ms
├─ Workers:   0=37 1=27 2=36
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      709.539µs
├─ Worst:     11.088888ms
├─ Completed: 47.622957ms
├─ Workers:   0=70 1=15 2=15
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      799.526µs
├─ Worst:     11.201208ms
├─ Completed: 36.653448ms
├─ Workers:   0=45 1=28 2=27
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.039707ms
├─ Worst:     7.251486ms
├─ Completed: 42.111903ms
├─ Workers:   0=9 1=46 2=45
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      770.501µs
├─ Worst:     7.349534ms
├─ Completed: 38.863158ms
├─ Workers:   0=15 1=44 2=41
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      774.437µs
├─ Worst:     9.373964ms
├─ Completed: 39.799348ms
├─ Workers:   0=40 1=33 2=27
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      821.618µs
├─ Worst:     12.315776ms
├─ Completed: 42.007516ms
├─ Workers:   0=26 1=46 2=28
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      780.085µs
├─ Worst:     7.637158ms
├─ Completed: 34.224609ms
├─ Workers:   0=27 1=46 2=27
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      881.558µs
├─ Worst:     14.476474ms
├─ Completed: 44.251268ms
├─ Workers:   0=27 1=46 2=27
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      61.016348ms
├─ Worst:     1.520759648s
├─ Completed: 7.266132135s
├─ Workers:   0=35 1=25 2=40
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      51.263883ms
├─ Worst:     5.746422619s
├─ Completed: 17.279015687s
├─ Workers:   0=30 1=26 2=44
└─ Errors:    0
```

---------------------------------------------------
Completed!
