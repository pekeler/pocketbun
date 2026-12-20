# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-2vcpu-pocketbun-aot-2
- timestamp: 2026-12-20T15:19:33.743Z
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
┌─ Best:      903.821µs
├─ Worst:     6.689965ms
├─ Completed: 15.120932ms
├─ Workers:   0=25 1=25
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      776.258µs
├─ Worst:     6.190032ms
├─ Completed: 14.756683ms
├─ Workers:   0=38 1=12
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      990.051µs
├─ Worst:     3.434402ms
├─ Completed: 10.279922ms
├─ Workers:   0=18 1=7
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.077273ms
├─ Worst:     3.149783ms
├─ Completed: 9.94698ms
├─ Workers:   0=13 1=12
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      127.326473ms
├─ Worst:     4.077374657s
├─ Completed: 8.052475968s
├─ Workers:   0=150 1=100
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      157.924844ms
├─ Worst:     4.412674466s
├─ Completed: 8.085256926s
├─ Workers:   0=97 1=153
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      22.353555ms
├─ Worst:     490.986474ms
├─ Completed: 810.846681ms
├─ Workers:   0=2728 1=2272
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      25.761476ms
├─ Worst:     489.299963ms
├─ Completed: 1.07532237s
├─ Workers:   0=2645 1=2355
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      14.124831ms
├─ Worst:     398.30124ms
├─ Completed: 1.973363075s
├─ Workers:   0=6713 1=5787
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      13.590026ms
├─ Worst:     505.346739ms
├─ Completed: 2.645576995s
├─ Workers:   0=6905 1=5595
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      12.396249ms
├─ Worst:     432.118729ms
├─ Completed: 3.873684559s
├─ Workers:   0=12634 1=12366
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      10.875688ms
├─ Worst:     647.509847ms
├─ Completed: 5.300579646s
├─ Workers:   0=13911 1=11089
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      12.640387ms
├─ Worst:     499.804803ms
├─ Completed: 7.90776233s
├─ Workers:   0=28441 1=21559
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      12.165863ms
├─ Worst:     669.572263ms
├─ Completed: 10.917033969s
├─ Workers:   0=22799 1=27201
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      168.761204ms
├─ Worst:     7.98212494s
├─ Completed: 7.982213904s
├─ Workers:   0=103 1=147
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      94.446426ms
├─ Worst:     1.02767926s
├─ Completed: 7.981847952s
├─ Workers:   0=111 1=139
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      67.232292ms
├─ Worst:     131.420518ms
├─ Completed: 133.769366ms
├─ Workers:   0=518 1=482
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      559.243µs
├─ Worst:     36.305175ms
├─ Completed: 122.299933ms
├─ Workers:   0=528 1=472
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/2k61g5n087z8ywu`]
```
┌─ Best:      789.409µs
├─ Worst:     27.679856ms
├─ Completed: 115.108362ms
├─ Workers:   0=511 1=489
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/2k61g5n087z8ywu`]
```
┌─ Best:      46.555794ms
├─ Worst:     119.431923ms
├─ Completed: 121.726178ms
├─ Workers:   0=496 1=504
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      594.805µs
├─ Worst:     3.765201ms
├─ Completed: 1.077198074s
├─ Workers:   0=544 1=456
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      50.172279ms
├─ Worst:     229.953939ms
├─ Completed: 232.443729ms
├─ Workers:   0=478 1=522
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      51.312556ms
├─ Worst:     233.896126ms
├─ Completed: 236.303642ms
├─ Workers:   0=562 1=438
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      51.548791ms
├─ Worst:     258.625217ms
├─ Completed: 261.15604ms
├─ Workers:   0=562 1=438
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.026696ms
├─ Worst:     11.575963ms
├─ Completed: 65.329775ms
├─ Workers:   0=40 1=60
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.148029ms
├─ Worst:     16.341881ms
├─ Completed: 80.155755ms
├─ Workers:   0=34 1=66
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.546588ms
├─ Worst:     18.538859ms
├─ Completed: 82.866546ms
├─ Workers:   0=33 1=67
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.684106ms
├─ Worst:     22.113994ms
├─ Completed: 99.720208ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      893.245µs
├─ Worst:     11.988094ms
├─ Completed: 60.45186ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.556636ms
├─ Worst:     47.894318ms
├─ Completed: 130.2667ms
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.050632ms
├─ Worst:     10.43846ms
├─ Completed: 53.359338ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.080398ms
├─ Worst:     9.349561ms
├─ Completed: 52.401857ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      5.355125ms
├─ Worst:     50.320633ms
├─ Completed: 226.793329ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.973462ms
├─ Worst:     7.595277ms
├─ Completed: 48.959172ms
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.317654ms
├─ Worst:     12.29706ms
├─ Completed: 52.878364ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      11.681412ms
├─ Worst:     52.059151ms
├─ Completed: 179.061555ms
├─ Workers:   0=85 1=15
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.084493ms
├─ Worst:     44.187426ms
├─ Completed: 177.625864ms
├─ Workers:   0=93 1=7
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.32145ms
├─ Worst:     8.064956ms
├─ Completed: 50.105187ms
├─ Workers:   0=40 1=60
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      19.706608ms
├─ Worst:     367.90318ms
├─ Completed: 1.090666919s
├─ Workers:   0=34 1=66
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.32107ms
├─ Worst:     11.516944ms
├─ Completed: 62.062886ms
├─ Workers:   0=33 1=67
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      8.073188ms
├─ Worst:     74.553327ms
├─ Completed: 392.857392ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.392373ms
├─ Worst:     8.252598ms
├─ Completed: 50.742147ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      11.887292ms
├─ Worst:     100.035694ms
├─ Completed: 611.062216ms
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.521862ms
├─ Worst:     8.59973ms
├─ Completed: 50.819493ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      8.003404ms
├─ Worst:     86.074467ms
├─ Completed: 440.959983ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.851078ms
├─ Worst:     23.464768ms
├─ Completed: 103.090033ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      9.972458ms
├─ Worst:     96.07519ms
├─ Completed: 549.57657ms
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.251283ms
├─ Worst:     16.020747ms
├─ Completed: 80.828136ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      855.688µs
├─ Worst:     4.243671ms
├─ Completed: 1.073884896s
├─ Workers:   0=505 1=495
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      30.562848ms
├─ Worst:     228.410645ms
├─ Completed: 230.459331ms
├─ Workers:   0=504 1=496
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.212558ms
├─ Worst:     223.184144ms
├─ Completed: 225.548394ms
├─ Workers:   0=533 1=467
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      44.9272ms
├─ Worst:     257.567035ms
├─ Completed: 259.646616ms
├─ Workers:   0=541 1=459
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.135881ms
├─ Worst:     12.342187ms
├─ Completed: 68.328492ms
├─ Workers:   0=70 1=30
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.066426ms
├─ Worst:     16.896685ms
├─ Completed: 75.557048ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.185637ms
├─ Worst:     23.247901ms
├─ Completed: 97.236288ms
├─ Workers:   0=33 1=67
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.671787ms
├─ Worst:     26.724838ms
├─ Completed: 100.886625ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.115821ms
├─ Worst:     17.032621ms
├─ Completed: 71.34871ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      6.435742ms
├─ Worst:     78.63242ms
├─ Completed: 352.256986ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.32135ms
├─ Worst:     8.896108ms
├─ Completed: 51.489194ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.475532ms
├─ Worst:     7.657011ms
├─ Completed: 43.832351ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      6.054748ms
├─ Worst:     76.210263ms
├─ Completed: 353.651446ms
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.012615ms
├─ Worst:     9.64827ms
├─ Completed: 52.386283ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      767.506µs
├─ Worst:     4.15036ms
├─ Completed: 22.72229ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      8.292719ms
├─ Worst:     85.519432ms
├─ Completed: 464.799997ms
├─ Workers:   0=53 1=47
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      11.891168ms
├─ Worst:     84.021907ms
├─ Completed: 504.997714ms
├─ Workers:   0=5 1=95
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.256972ms
├─ Worst:     8.525169ms
├─ Completed: 52.942762ms
├─ Workers:   0=70 1=30
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      51.94532ms
├─ Worst:     405.882106ms
├─ Completed: 2.755516894s
├─ Workers:   0=40 1=60
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.347048ms
├─ Worst:     9.602752ms
├─ Completed: 57.748518ms
├─ Workers:   0=34 1=66
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      19.247938ms
├─ Worst:     176.724866ms
├─ Completed: 1.050928854s
├─ Workers:   0=40 1=60
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.408831ms
├─ Worst:     10.426963ms
├─ Completed: 58.51994ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      28.086349ms
├─ Worst:     226.062409ms
├─ Completed: 1.529059266s
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      994.067µs
├─ Worst:     9.801401ms
├─ Completed: 53.879102ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      19.22292ms
├─ Worst:     181.558687ms
├─ Completed: 1.066846926s
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.953421ms
├─ Worst:     21.264684ms
├─ Completed: 104.047926ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      24.671275ms
├─ Worst:     211.656905ms
├─ Completed: 1.364707774s
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.319147ms
├─ Worst:     17.167555ms
├─ Completed: 77.001304ms
├─ Workers:   0=53 1=47
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      876.039µs
├─ Worst:     4.897566ms
├─ Completed: 1.124079248s
├─ Workers:   0=471 1=529
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      46.898208ms
├─ Worst:     235.554254ms
├─ Completed: 237.71578ms
├─ Workers:   0=466 1=534
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      39.953059ms
├─ Worst:     213.6927ms
├─ Completed: 216.1696ms
├─ Workers:   0=462 1=538
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      50.702338ms
├─ Worst:     253.347721ms
├─ Completed: 255.601024ms
├─ Workers:   0=462 1=538
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.104303ms
├─ Worst:     13.994174ms
├─ Completed: 67.417781ms
├─ Workers:   0=37 1=63
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.121538ms
├─ Worst:     18.907514ms
├─ Completed: 75.184037ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.447821ms
├─ Worst:     20.858131ms
├─ Completed: 87.545493ms
├─ Workers:   0=76 1=24
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      4.733959ms
├─ Worst:     27.535478ms
├─ Completed: 98.441062ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.465597ms
├─ Worst:     20.618091ms
├─ Completed: 92.136297ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      21.297194ms
├─ Worst:     207.376428ms
├─ Completed: 1.230827611s
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.06898ms
├─ Worst:     10.201424ms
├─ Completed: 53.530026ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.765225ms
├─ Worst:     7.250839ms
├─ Completed: 48.985993ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      21.326448ms
├─ Worst:     209.932537ms
├─ Completed: 1.207823776s
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.907589ms
├─ Worst:     7.076418ms
├─ Completed: 49.486948ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.459864ms
├─ Worst:     7.160824ms
├─ Completed: 49.319435ms
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      22.635097ms
├─ Worst:     218.163113ms
├─ Completed: 1.272231264s
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.201331ms
├─ Worst:     126.126166ms
├─ Completed: 942.589565ms
├─ Workers:   0=74 1=26
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.296633ms
├─ Worst:     9.209239ms
├─ Completed: 55.152259ms
├─ Workers:   0=38 1=62
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      109.933218ms
├─ Worst:     837.492259ms
├─ Completed: 5.807571154s
├─ Workers:   0=53 1=47
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      943.16µs
├─ Worst:     11.308691ms
├─ Completed: 62.591393ms
├─ Workers:   0=74 1=26
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      96.550585ms
├─ Worst:     288.986282ms
├─ Completed: 2.378734413s
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      896.359µs
├─ Worst:     9.519717ms
├─ Completed: 54.228247ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      62.794208ms
├─ Worst:     578.651806ms
├─ Completed: 3.45594778s
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      924.923µs
├─ Worst:     9.846208ms
├─ Completed: 53.987563ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      56.004864ms
├─ Worst:     503.743765ms
├─ Completed: 2.996714948s
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.858759ms
├─ Worst:     21.468351ms
├─ Completed: 103.57266ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      67.119262ms
├─ Worst:     625.544106ms
├─ Completed: 3.652555059s
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.41467ms
├─ Worst:     18.160139ms
├─ Completed: 79.289309ms
├─ Workers:   0=47 1=53
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      898.293µs
├─ Worst:     8.407652ms
├─ Completed: 1.14070759s
├─ Workers:   0=501 1=499
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      37.392273ms
├─ Worst:     248.723596ms
├─ Completed: 250.961967ms
├─ Workers:   0=506 1=494
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      35.141893ms
├─ Worst:     208.876597ms
├─ Completed: 211.268299ms
├─ Workers:   0=434 1=566
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      44.499086ms
├─ Worst:     274.253604ms
├─ Completed: 276.360306ms
├─ Workers:   0=434 1=566
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.108099ms
├─ Worst:     17.735339ms
├─ Completed: 69.612106ms
├─ Workers:   0=37 1=63
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.141549ms
├─ Worst:     23.384467ms
├─ Completed: 81.651868ms
├─ Workers:   0=65 1=35
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.389363ms
├─ Worst:     24.170991ms
├─ Completed: 94.472835ms
├─ Workers:   0=84 1=16
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      3.052637ms
├─ Worst:     30.423888ms
├─ Completed: 102.574877ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      2.272132ms
├─ Worst:     30.73087ms
├─ Completed: 117.368788ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      40.085048ms
├─ Worst:     372.986366ms
├─ Completed: 2.205497767s
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.887077ms
├─ Worst:     7.164019ms
├─ Completed: 48.963449ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.038375ms
├─ Worst:     9.188689ms
├─ Completed: 52.575858ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      39.774259ms
├─ Worst:     433.40112ms
├─ Completed: 2.327183065s
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.823406ms
├─ Worst:     8.601073ms
├─ Completed: 50.848817ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.884274ms
├─ Worst:     6.917277ms
├─ Completed: 47.769239ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      44.878307ms
├─ Worst:     444.328396ms
├─ Completed: 2.486337942s
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      35.941429ms
├─ Worst:     353.259918ms
├─ Completed: 1.891012335s
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      997.562µs
├─ Worst:     9.2165ms
├─ Completed: 53.514092ms
├─ Workers:   0=37 1=63
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      240.802037ms
├─ Worst:     1.852686978s
├─ Completed: 13.460562669s
├─ Workers:   0=67 1=33
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      987.317µs
├─ Worst:     10.879204ms
├─ Completed: 62.930844ms
├─ Workers:   0=84 1=16
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      93.849297ms
├─ Worst:     844.133781ms
├─ Completed: 4.814932053s
├─ Workers:   0=53 1=47
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      809.569µs
├─ Worst:     9.848391ms
├─ Completed: 54.922893ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      127.685747ms
├─ Worst:     1.07879739s
├─ Completed: 7.116873177s
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.45702ms
├─ Worst:     8.47067ms
├─ Completed: 50.634035ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      109.066157ms
├─ Worst:     952.726847ms
├─ Completed: 5.967720534s
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.733862ms
├─ Worst:     24.949414ms
├─ Completed: 105.811925ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      130.483399ms
├─ Worst:     1.277565255s
├─ Completed: 6.997693184s
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.203863ms
├─ Worst:     18.264044ms
├─ Completed: 76.822386ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      62.350635ms
├─ Worst:     4.432169279s
├─ Completed: 4.433135955s
├─ Workers:   0=280 1=220
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      53.016923ms
├─ Worst:     4.419491852s
├─ Completed: 4.42068482s
├─ Workers:   0=227 1=273
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      42.417908ms
├─ Worst:     776.482343ms
├─ Completed: 4.457977366s
├─ Workers:   0=229 1=271
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      17.254833ms
├─ Worst:     846.641951ms
├─ Completed: 4.464810359s
├─ Workers:   0=280 1=220
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      11.029243ms
├─ Worst:     27.876193ms
├─ Completed: 6.070289023s
├─ Workers:   0=227 1=273
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      11.085689ms
├─ Worst:     26.794051ms
├─ Completed: 6.202843972s
├─ Workers:   0=230 1=270
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.047638ms
├─ Worst:     13.996505ms
├─ Completed: 51.770347ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.305476ms
├─ Worst:     7.006073ms
├─ Completed: 44.191571ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      908.939µs
├─ Worst:     13.143811ms
├─ Completed: 52.408619ms
├─ Workers:   0=74 1=26
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      843.571µs
├─ Worst:     10.520479ms
├─ Completed: 44.811925ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.295291ms
├─ Worst:     7.296832ms
├─ Completed: 43.355111ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.066737ms
├─ Worst:     11.444681ms
├─ Completed: 53.490959ms
├─ Workers:   0=28 1=72
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      959.195µs
├─ Worst:     13.15122ms
├─ Completed: 50.885833ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      936.189µs
├─ Worst:     11.090267ms
├─ Completed: 50.246321ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      896.771µs
├─ Worst:     10.524225ms
├─ Completed: 48.099507ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      953.066µs
├─ Worst:     12.855236ms
├─ Completed: 52.373074ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      64.347534ms
├─ Worst:     3.918430354s
├─ Completed: 6.989867286s
├─ Workers:   0=30 1=70
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      52.840519ms
├─ Worst:     4.729942565s
├─ Completed: 17.016694376s
├─ Workers:   0=50 1=50
└─ Errors:    0
```

---------------------------------------------------
Completed!
