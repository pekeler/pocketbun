# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-4vcpu-pocketbun-aot-3
- timestamp: 2026-12-20T17:02:07.937Z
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
┌─ Best:      623.342µs
├─ Worst:     6.611915ms
├─ Completed: 14.428338ms
├─ Workers:   0=16 1=15 2=19
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      803.354µs
├─ Worst:     6.470411ms
├─ Completed: 14.793219ms
├─ Workers:   0=14 1=17 2=19
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      725.134µs
├─ Worst:     3.166171ms
├─ Completed: 8.542439ms
├─ Workers:   0=10 1=6 2=9
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      870.425µs
├─ Worst:     3.784144ms
├─ Completed: 9.253443ms
├─ Workers:   0=7 1=8 2=10
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      144.190237ms
├─ Worst:     2.372299979s
├─ Completed: 4.043802868s
├─ Workers:   0=94 1=65 2=91
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      172.14489ms
├─ Worst:     2.738941523s
├─ Completed: 4.157697848s
├─ Workers:   0=88 1=98 2=64
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      4.228537ms
├─ Worst:     414.255893ms
├─ Completed: 518.94442ms
├─ Workers:   0=1641 1=1274 2=2085
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      5.293204ms
├─ Worst:     414.853907ms
├─ Completed: 704.574284ms
├─ Workers:   0=1667 1=1353 2=1980
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      16.454347ms
├─ Worst:     321.332913ms
├─ Completed: 1.205679485s
├─ Workers:   0=4159 1=4583 2=3758
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      7.970025ms
├─ Worst:     379.807285ms
├─ Completed: 1.577223672s
├─ Workers:   0=4472 1=4058 2=3970
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      8.720248ms
├─ Worst:     405.251917ms
├─ Completed: 2.24722695s
├─ Workers:   0=8622 1=8827 2=7551
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      9.166862ms
├─ Worst:     430.478501ms
├─ Completed: 3.06864081s
├─ Workers:   0=8337 1=8427 2=8236
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      10.460787ms
├─ Worst:     302.442169ms
├─ Completed: 4.183779382s
├─ Workers:   0=16227 1=16686 2=17087
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      14.094003ms
├─ Worst:     398.795047ms
├─ Completed: 6.345934949s
├─ Workers:   0=17094 1=17385 2=15521
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      181.464923ms
├─ Worst:     4.021366898s
├─ Completed: 4.021881125s
├─ Workers:   0=96 1=66 2=88
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      65.292436ms
├─ Worst:     387.219387ms
├─ Completed: 4.01807663s
├─ Workers:   0=71 1=106 2=73
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      28.14496ms
├─ Worst:     90.557437ms
├─ Completed: 92.445087ms
├─ Workers:   0=339 1=323 2=338
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      363.68µs
├─ Worst:     30.001774ms
├─ Completed: 102.006696ms
├─ Workers:   0=326 1=309 2=365
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/qim8i22ge6w7wwh`]
```
┌─ Best:      517.492µs
├─ Worst:     29.834433ms
├─ Completed: 89.921037ms
├─ Workers:   0=365 1=367 2=268
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/qim8i22ge6w7wwh`]
```
┌─ Best:      50.325395ms
├─ Worst:     83.742917ms
├─ Completed: 86.03622ms
├─ Workers:   0=353 1=335 2=312
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      521.969µs
├─ Worst:     10.610002ms
├─ Completed: 1.00426839s
├─ Workers:   0=431 1=231 2=338
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      35.140954ms
├─ Worst:     152.468778ms
├─ Completed: 154.948293ms
├─ Workers:   0=322 1=386 2=292
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      26.180184ms
├─ Worst:     145.411651ms
├─ Completed: 148.567717ms
├─ Workers:   0=431 1=278 2=291
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      45.391084ms
├─ Worst:     186.713669ms
├─ Completed: 188.937507ms
├─ Workers:   0=426 1=282 2=292
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      2.672876ms
├─ Worst:     10.604233ms
├─ Completed: 56.350523ms
├─ Workers:   0=12 1=41 2=47
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      903.685µs
├─ Worst:     13.82692ms
├─ Completed: 65.385697ms
├─ Workers:   0=17 1=53 2=30
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.410599ms
├─ Worst:     20.330539ms
├─ Completed: 72.359188ms
├─ Workers:   0=24 1=45 2=31
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.537392ms
├─ Worst:     18.838488ms
├─ Completed: 77.34699ms
├─ Workers:   0=26 1=35 2=39
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.009785ms
├─ Worst:     12.733088ms
├─ Completed: 54.477644ms
├─ Workers:   0=23 1=31 2=46
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.905227ms
├─ Worst:     36.374287ms
├─ Completed: 102.480623ms
├─ Workers:   0=29 1=40 2=31
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.043476ms
├─ Worst:     5.028773ms
├─ Completed: 30.559988ms
├─ Workers:   0=27 1=34 2=39
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      997.386µs
├─ Worst:     6.279302ms
├─ Completed: 34.632607ms
├─ Workers:   0=20 1=31 2=49
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.874901ms
├─ Worst:     40.176008ms
├─ Completed: 116.950934ms
├─ Workers:   0=19 1=28 2=53
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      825.997µs
├─ Worst:     9.622491ms
├─ Completed: 46.536924ms
├─ Workers:   0=21 1=28 2=51
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.215275ms
├─ Worst:     8.815353ms
├─ Completed: 48.366807ms
├─ Workers:   0=38 1=54 2=8
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      9.857366ms
├─ Worst:     36.916846ms
├─ Completed: 152.776301ms
├─ Workers:   0=88 1=12
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.056095ms
├─ Worst:     43.003688ms
├─ Completed: 161.703552ms
├─ Workers:   0=97 1=1 2=2
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.101243ms
├─ Worst:     9.041193ms
├─ Completed: 42.073275ms
├─ Workers:   0=10 1=43 2=47
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      11.773809ms
├─ Worst:     162.92615ms
├─ Completed: 760.305191ms
├─ Workers:   0=18 1=51 2=31
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.343329ms
├─ Worst:     9.718916ms
├─ Completed: 41.738949ms
├─ Workers:   0=24 1=46 2=30
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      3.991168ms
├─ Worst:     72.313619ms
├─ Completed: 289.516669ms
├─ Workers:   0=26 1=36 2=38
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.142555ms
├─ Worst:     7.389429ms
├─ Completed: 35.810737ms
├─ Workers:   0=23 1=31 2=46
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      10.84074ms
├─ Worst:     68.507631ms
├─ Completed: 340.636032ms
├─ Workers:   0=29 1=39 2=32
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.41761ms
├─ Worst:     6.383751ms
├─ Completed: 36.073853ms
├─ Workers:   0=26 1=35 2=39
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      5.447857ms
├─ Worst:     66.839472ms
├─ Completed: 352.787333ms
├─ Workers:   0=21 1=29 2=50
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.601929ms
├─ Worst:     18.030286ms
├─ Completed: 85.664849ms
├─ Workers:   0=19 1=29 2=52
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      6.646416ms
├─ Worst:     74.481271ms
├─ Completed: 395.391648ms
├─ Workers:   0=21 1=27 2=52
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.730543ms
├─ Worst:     12.96008ms
├─ Completed: 66.683615ms
├─ Workers:   0=39 1=56 2=5
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      861.851µs
├─ Worst:     4.307264ms
├─ Completed: 1.100014194s
├─ Workers:   0=362 1=322 2=316
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      50.78643ms
├─ Worst:     158.076116ms
├─ Completed: 160.255107ms
├─ Workers:   0=362 1=333 2=305
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.626648ms
├─ Worst:     151.116376ms
├─ Completed: 153.872759ms
├─ Workers:   0=222 1=432 2=346
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.507659ms
├─ Worst:     165.020031ms
├─ Completed: 167.089397ms
├─ Workers:   0=225 1=430 2=345
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.599236ms
├─ Worst:     10.570902ms
├─ Completed: 54.773812ms
├─ Workers:   0=49 1=5 2=46
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.19207ms
├─ Worst:     14.18462ms
├─ Completed: 67.467671ms
├─ Workers:   0=37 1=17 2=46
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.130417ms
├─ Worst:     11.721199ms
├─ Completed: 60.295511ms
├─ Workers:   0=53 1=23 2=24
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.82185ms
├─ Worst:     14.156096ms
├─ Completed: 71.893123ms
├─ Workers:   0=50 1=23 2=27
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.052439ms
├─ Worst:     13.064639ms
├─ Completed: 57.200097ms
├─ Workers:   0=40 1=26 2=34
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.702892ms
├─ Worst:     72.040897ms
├─ Completed: 221.058853ms
├─ Workers:   0=33 1=34 2=33
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.396468ms
├─ Worst:     5.64193ms
├─ Completed: 29.574759ms
├─ Workers:   0=32 1=32 2=36
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.218811ms
├─ Worst:     10.400105ms
├─ Completed: 40.437993ms
├─ Workers:   0=33 1=33 2=34
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.578013ms
├─ Worst:     64.311965ms
├─ Completed: 219.083521ms
├─ Workers:   0=32 1=32 2=36
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.031798ms
├─ Worst:     9.045949ms
├─ Completed: 40.683355ms
├─ Workers:   0=33 1=32 2=35
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      787.648µs
├─ Worst:     10.141044ms
├─ Completed: 41.30256ms
├─ Workers:   0=32 1=33 2=35
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.411482ms
├─ Worst:     78.150262ms
├─ Completed: 342.808966ms
├─ Workers:   0=14 1=48 2=38
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      9.444702ms
├─ Worst:     67.11704ms
├─ Completed: 325.822795ms
├─ Workers:   0=3 1=95 2=2
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      899.649µs
├─ Worst:     9.062395ms
├─ Completed: 43.788924ms
├─ Workers:   0=48 1=6 2=46
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      33.733199ms
├─ Worst:     309.077427ms
├─ Completed: 1.665387305s
├─ Workers:   0=38 1=17 2=45
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      737.404µs
├─ Worst:     7.636582ms
├─ Completed: 34.650114ms
├─ Workers:   0=53 1=22 2=25
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      10.087342ms
├─ Worst:     140.985587ms
├─ Completed: 607.697363ms
├─ Workers:   0=50 1=24 2=26
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.191129ms
├─ Worst:     6.534767ms
├─ Completed: 37.339936ms
├─ Workers:   0=40 1=26 2=34
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      17.738155ms
├─ Worst:     182.179061ms
├─ Completed: 843.768206ms
├─ Workers:   0=32 1=34 2=34
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.04565ms
├─ Worst:     9.578995ms
├─ Completed: 39.745749ms
├─ Workers:   0=32 1=32 2=36
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      10.732888ms
├─ Worst:     135.161634ms
├─ Completed: 605.240322ms
├─ Workers:   0=34 1=33 2=33
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.484471ms
├─ Worst:     19.557553ms
├─ Completed: 72.753733ms
├─ Workers:   0=31 1=32 2=37
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      15.917797ms
├─ Worst:     137.121864ms
├─ Completed: 764.052239ms
├─ Workers:   0=34 1=32 2=34
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.765676ms
├─ Worst:     12.202987ms
├─ Completed: 59.485026ms
├─ Workers:   0=31 1=33 2=36
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      821.451µs
├─ Worst:     5.154143ms
├─ Completed: 1.068890965s
├─ Workers:   0=343 1=337 2=320
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      29.571245ms
├─ Worst:     155.485924ms
├─ Completed: 158.25827ms
├─ Workers:   0=342 1=334 2=324
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.862394ms
├─ Worst:     136.961872ms
├─ Completed: 139.542047ms
├─ Workers:   0=341 1=349 2=310
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      47.55398ms
├─ Worst:     151.009544ms
├─ Completed: 152.407536ms
├─ Workers:   0=339 1=350 2=311
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.882273ms
├─ Worst:     10.856263ms
├─ Completed: 49.274237ms
├─ Workers:   0=32 1=35 2=33
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      931.857µs
├─ Worst:     14.26533ms
├─ Completed: 68.36153ms
├─ Workers:   0=27 1=27 2=46
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.307945ms
├─ Worst:     13.31091ms
├─ Completed: 61.147978ms
├─ Workers:   0=41 1=25 2=34
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.744955ms
├─ Worst:     18.962565ms
├─ Completed: 76.571428ms
├─ Workers:   0=35 1=35 2=30
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.040742ms
├─ Worst:     17.119661ms
├─ Completed: 83.601394ms
├─ Workers:   0=30 1=30 2=40
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      15.779618ms
├─ Worst:     114.153009ms
├─ Completed: 714.705251ms
├─ Workers:   0=34 1=34 2=32
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      972.138µs
├─ Worst:     10.034792ms
├─ Completed: 40.287797ms
├─ Workers:   0=30 1=33 2=37
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.193032ms
├─ Worst:     7.951428ms
├─ Completed: 36.267025ms
├─ Workers:   0=34 1=31 2=35
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      15.868883ms
├─ Worst:     126.089373ms
├─ Completed: 729.805074ms
├─ Workers:   0=33 1=33 2=34
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.134072ms
├─ Worst:     9.015504ms
├─ Completed: 38.765278ms
├─ Workers:   0=32 1=32 2=36
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      853.758µs
├─ Worst:     10.879739ms
├─ Completed: 43.652399ms
├─ Workers:   0=34 1=34 2=32
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      16.495008ms
├─ Worst:     201.889857ms
├─ Completed: 834.024713ms
├─ Workers:   0=31 1=34 2=35
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      29.761552ms
├─ Worst:     109.781338ms
├─ Completed: 673.092314ms
├─ Workers:   0=47 1=51 2=2
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.428347ms
├─ Worst:     6.311281ms
├─ Completed: 32.981534ms
├─ Workers:   0=32 1=35 2=33
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      75.34144ms
├─ Worst:     889.755919ms
├─ Completed: 4.016704859s
├─ Workers:   0=27 1=27 2=46
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.038648ms
├─ Worst:     9.120732ms
├─ Completed: 47.178243ms
├─ Workers:   0=41 1=24 2=35
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      31.939451ms
├─ Worst:     307.250588ms
├─ Completed: 1.524077327s
├─ Workers:   0=35 1=35 2=30
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.068784ms
├─ Worst:     9.896314ms
├─ Completed: 39.929457ms
├─ Workers:   0=30 1=31 2=39
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      44.306556ms
├─ Worst:     422.045225ms
├─ Completed: 2.08766437s
├─ Workers:   0=33 1=35 2=32
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.286062ms
├─ Worst:     7.250819ms
├─ Completed: 35.205583ms
├─ Workers:   0=31 1=32 2=37
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      42.900953ms
├─ Worst:     286.661889ms
├─ Completed: 1.860021014s
├─ Workers:   0=34 1=31 2=35
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.501408ms
├─ Worst:     17.946791ms
├─ Completed: 70.627762ms
├─ Workers:   0=33 1=33 2=34
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      49.509413ms
├─ Worst:     410.228662ms
├─ Completed: 2.212610147s
├─ Workers:   0=32 1=32 2=36
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.0192ms
├─ Worst:     10.457472ms
├─ Completed: 57.130501ms
├─ Workers:   0=35 1=34 2=31
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      860.11µs
├─ Worst:     7.88037ms
├─ Completed: 1.11520862s
├─ Workers:   0=340 1=335 2=325
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.61461ms
├─ Worst:     153.438853ms
├─ Completed: 155.914201ms
├─ Workers:   0=343 1=336 2=321
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      40.983478ms
├─ Worst:     137.950585ms
├─ Completed: 140.389917ms
├─ Workers:   0=337 1=372 2=291
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      45.737457ms
├─ Worst:     170.960441ms
├─ Completed: 172.080483ms
├─ Workers:   0=337 1=371 2=292
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.715791ms
├─ Worst:     13.711336ms
├─ Completed: 55.130441ms
├─ Workers:   0=27 1=31 2=42
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.296978ms
├─ Worst:     19.754861ms
├─ Completed: 70.951261ms
├─ Workers:   0=22 1=21 2=57
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.939229ms
├─ Worst:     20.823175ms
├─ Completed: 83.286307ms
├─ Workers:   0=49 1=18 2=33
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.707558ms
├─ Worst:     18.936736ms
├─ Completed: 88.664249ms
├─ Workers:   0=32 1=32 2=36
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.441646ms
├─ Worst:     26.968634ms
├─ Completed: 100.113317ms
├─ Workers:   0=31 1=32 2=37
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      29.56829ms
├─ Worst:     247.091765ms
├─ Completed: 1.353215374s
├─ Workers:   0=37 1=29 2=34
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.044869ms
├─ Worst:     12.320905ms
├─ Completed: 44.078792ms
├─ Workers:   0=32 1=32 2=36
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.305812ms
├─ Worst:     5.538263ms
├─ Completed: 29.511034ms
├─ Workers:   0=32 1=31 2=37
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      29.247707ms
├─ Worst:     356.312255ms
├─ Completed: 1.462767976s
├─ Workers:   0=31 1=31 2=38
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.221304ms
├─ Worst:     8.882423ms
├─ Completed: 38.591095ms
├─ Workers:   0=33 1=32 2=35
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.241915ms
├─ Worst:     7.036496ms
├─ Completed: 34.183299ms
├─ Workers:   0=32 1=33 2=35
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      79.208411ms
├─ Worst:     235.38645ms
├─ Completed: 1.589708073s
├─ Workers:   0=46 1=50 2=4
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      27.944227ms
├─ Worst:     281.588628ms
├─ Completed: 1.643441114s
├─ Workers:   0=36 1=61 2=3
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.167704ms
├─ Worst:     8.239272ms
├─ Completed: 44.061386ms
├─ Workers:   0=28 1=31 2=41
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      152.824314ms
├─ Worst:     1.786762579s
├─ Completed: 9.830997063s
├─ Workers:   0=22 1=21 2=57
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      767.91µs
├─ Worst:     11.958237ms
├─ Completed: 54.121326ms
├─ Workers:   0=49 1=20 2=31
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      58.087079ms
├─ Worst:     715.942759ms
├─ Completed: 3.164419326s
├─ Workers:   0=32 1=31 2=37
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      707.776µs
├─ Worst:     6.633702ms
├─ Completed: 32.470206ms
├─ Workers:   0=30 1=32 2=38
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      87.468001ms
├─ Worst:     819.241014ms
├─ Completed: 3.785412354s
├─ Workers:   0=38 1=29 2=33
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.101519ms
├─ Worst:     10.452763ms
├─ Completed: 43.48131ms
├─ Workers:   0=30 1=32 2=38
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      81.225369ms
├─ Worst:     872.222473ms
├─ Completed: 3.715220464s
├─ Workers:   0=33 1=31 2=36
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.804418ms
├─ Worst:     23.800156ms
├─ Completed: 97.288184ms
├─ Workers:   0=31 1=31 2=38
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      95.4608ms
├─ Worst:     928.376871ms
├─ Completed: 4.10594573s
├─ Workers:   0=33 1=32 2=35
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.870116ms
├─ Worst:     11.297606ms
├─ Completed: 57.370259ms
├─ Workers:   0=31 1=34 2=35
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      37.728295ms
├─ Worst:     626.452723ms
├─ Completed: 627.702325ms
├─ Workers:   0=183 1=183 2=134
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      28.653857ms
├─ Worst:     641.761791ms
├─ Completed: 643.027768ms
├─ Workers:   0=162 1=154 2=184
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      5.306051ms
├─ Worst:     101.467718ms
├─ Completed: 604.691077ms
├─ Workers:   0=152 1=154 2=194
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      5.785144ms
├─ Worst:     100.796557ms
├─ Completed: 604.604976ms
├─ Workers:   0=216 1=180 2=104
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.840198ms
├─ Worst:     12.264352ms
├─ Completed: 3.35185167s
├─ Workers:   0=129 1=157 2=214
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      3.132888ms
├─ Worst:     10.505113ms
├─ Completed: 3.392942529s
├─ Workers:   0=174 1=174 2=152
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      683.78µs
├─ Worst:     6.204476ms
├─ Completed: 23.884715ms
├─ Workers:   0=48 1=36 2=16
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.008629ms
├─ Worst:     8.601515ms
├─ Completed: 42.155554ms
├─ Workers:   0=45 1=27 2=28
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      916.02µs
├─ Worst:     12.722532ms
├─ Completed: 39.419773ms
├─ Workers:   0=44 1=40 2=16
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      893.296µs
├─ Worst:     10.913026ms
├─ Completed: 40.414831ms
├─ Workers:   0=45 1=27 2=28
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.032485ms
├─ Worst:     9.905049ms
├─ Completed: 47.193351ms
├─ Workers:   0=23 1=38 2=39
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      870.901µs
├─ Worst:     9.542934ms
├─ Completed: 50.115554ms
├─ Workers:   0=3 1=34 2=63
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      893.756µs
├─ Worst:     12.69451ms
├─ Completed: 46.419126ms
├─ Workers:   0=29 1=29 2=42
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      924.653µs
├─ Worst:     6.662134ms
├─ Completed: 36.422438ms
├─ Workers:   0=29 1=29 2=42
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      856.951µs
├─ Worst:     6.875225ms
├─ Completed: 36.782641ms
├─ Workers:   0=30 1=29 2=41
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      907.746µs
├─ Worst:     10.600186ms
├─ Completed: 40.65314ms
├─ Workers:   0=29 1=29 2=42
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      61.185966ms
├─ Worst:     1.923064806s
├─ Completed: 7.351963305s
├─ Workers:   0=35 1=39 2=26
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      765.933µs
├─ Worst:     4.69441904s
├─ Completed: 17.029840907s
├─ Workers:   0=30 1=29 2=41
└─ Errors:    0
```

---------------------------------------------------
Completed!
