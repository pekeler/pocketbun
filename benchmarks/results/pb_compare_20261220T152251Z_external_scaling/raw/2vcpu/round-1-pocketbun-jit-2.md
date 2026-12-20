# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-2vcpu-pocketbun-jit-2
- timestamp: 2026-12-20T14:02:24.630Z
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
┌─ Best:      1.952382ms
├─ Worst:     9.743842ms
├─ Completed: 24.80967ms
├─ Workers:   0=25 1=25
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      935.189µs
├─ Worst:     11.643603ms
├─ Completed: 30.048633ms
├─ Workers:   0=26 1=24
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      844.402µs
├─ Worst:     3.802589ms
├─ Completed: 11.185432ms
├─ Workers:   0=12 1=13
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.10741ms
├─ Worst:     3.892554ms
├─ Completed: 13.156643ms
├─ Workers:   0=9 1=16
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      98.80409ms
├─ Worst:     4.216303316s
├─ Completed: 8.125150152s
├─ Workers:   0=97 1=153
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      145.390278ms
├─ Worst:     4.662820168s
├─ Completed: 8.119434652s
├─ Workers:   0=134 1=116
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      17.989002ms
├─ Worst:     511.571213ms
├─ Completed: 890.333504ms
├─ Workers:   0=2203 1=2797
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      20.515198ms
├─ Worst:     492.673282ms
├─ Completed: 1.165916913s
├─ Workers:   0=2661 1=2339
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      5.17719ms
├─ Worst:     709.727669ms
├─ Completed: 2.404514139s
├─ Workers:   0=6311 1=6189
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      10.829656ms
├─ Worst:     543.766409ms
├─ Completed: 2.710795689s
├─ Workers:   0=5985 1=6515
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      8.735222ms
├─ Worst:     509.136726ms
├─ Completed: 3.52531566s
├─ Workers:   0=12995 1=12005
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      15.074321ms
├─ Worst:     557.231086ms
├─ Completed: 4.841121781s
├─ Workers:   0=13663 1=11337
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      2.894341ms
├─ Worst:     533.601495ms
├─ Completed: 6.92071055s
├─ Workers:   0=24539 1=25461
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      5.492765ms
├─ Worst:     502.690403ms
├─ Completed: 9.328203657s
├─ Workers:   0=27566 1=22434
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      136.0337ms
├─ Worst:     8.086041201s
├─ Completed: 8.086519802s
├─ Workers:   0=133 1=117
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      65.564069ms
├─ Worst:     1.025727251s
├─ Completed: 8.041124869s
├─ Workers:   0=146 1=104
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      54.900574ms
├─ Worst:     127.823591ms
├─ Completed: 129.967471ms
├─ Workers:   0=480 1=520
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      3.28526ms
├─ Worst:     27.655797ms
├─ Completed: 103.273295ms
├─ Workers:   0=584 1=416
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/0q6gdoph9lt79nk`]
```
┌─ Best:      840.377µs
├─ Worst:     32.261095ms
├─ Completed: 127.879156ms
├─ Workers:   0=507 1=493
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/0q6gdoph9lt79nk`]
```
┌─ Best:      48.882448ms
├─ Worst:     114.287788ms
├─ Completed: 116.356565ms
├─ Workers:   0=471 1=529
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      754.276µs
├─ Worst:     3.731452ms
├─ Completed: 1.037776405s
├─ Workers:   0=416 1=584
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.986875ms
├─ Worst:     211.954195ms
├─ Completed: 214.299378ms
├─ Workers:   0=528 1=472
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.558019ms
├─ Worst:     211.093266ms
├─ Completed: 213.787636ms
├─ Workers:   0=488 1=512
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      62.416418ms
├─ Worst:     240.066189ms
├─ Completed: 242.600807ms
├─ Workers:   0=488 1=512
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.605529ms
├─ Worst:     8.888451ms
├─ Completed: 46.069279ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.155231ms
├─ Worst:     24.082453ms
├─ Completed: 87.36751ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.145125ms
├─ Worst:     18.646463ms
├─ Completed: 83.687185ms
├─ Workers:   0=53 1=47
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.596666ms
├─ Worst:     26.552634ms
├─ Completed: 107.201962ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      901.579µs
├─ Worst:     11.377352ms
├─ Completed: 56.667467ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      5.371422ms
├─ Worst:     45.44579ms
├─ Completed: 136.446282ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.363975ms
├─ Worst:     10.459968ms
├─ Completed: 47.679294ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.102782ms
├─ Worst:     10.677748ms
├─ Completed: 49.492536ms
├─ Workers:   0=53 1=47
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.534769ms
├─ Worst:     50.395747ms
├─ Completed: 144.39613ms
├─ Workers:   0=63 1=37
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.027447ms
├─ Worst:     11.219234ms
├─ Completed: 56.646916ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      947.988µs
├─ Worst:     10.346658ms
├─ Completed: 56.971874ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      2.477143ms
├─ Worst:     47.177959ms
├─ Completed: 177.740958ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      9.778313ms
├─ Worst:     42.273379ms
├─ Completed: 160.230005ms
├─ Workers:   0=1 1=99
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.096272ms
├─ Worst:     8.390371ms
├─ Completed: 48.41954ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      19.398076ms
├─ Worst:     186.13095ms
├─ Completed: 1.024774996s
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      721.316µs
├─ Worst:     9.160411ms
├─ Completed: 55.842903ms
├─ Workers:   0=53 1=47
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      7.529584ms
├─ Worst:     73.491864ms
├─ Completed: 413.731036ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.131875ms
├─ Worst:     7.605858ms
├─ Completed: 51.449695ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      11.624694ms
├─ Worst:     92.408935ms
├─ Completed: 607.085387ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.160949ms
├─ Worst:     10.673471ms
├─ Completed: 53.722399ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      14.814781ms
├─ Worst:     89.089004ms
├─ Completed: 456.852783ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.495483ms
├─ Worst:     21.528395ms
├─ Completed: 98.516367ms
├─ Workers:   0=62 1=38
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      10.439549ms
├─ Worst:     105.489633ms
├─ Completed: 575.200148ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.685199ms
├─ Worst:     18.766905ms
├─ Completed: 74.439373ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      581.355µs
├─ Worst:     4.554402ms
├─ Completed: 904.930185ms
├─ Workers:   0=482 1=518
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      17.009377ms
├─ Worst:     228.082123ms
├─ Completed: 229.140047ms
├─ Workers:   0=494 1=506
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      50.790772ms
├─ Worst:     231.504699ms
├─ Completed: 233.726197ms
├─ Workers:   0=556 1=444
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      59.939376ms
├─ Worst:     286.702592ms
├─ Completed: 289.220906ms
├─ Workers:   0=556 1=444
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.025305ms
├─ Worst:     15.833174ms
├─ Completed: 70.196499ms
├─ Workers:   0=72 1=28
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.34782ms
├─ Worst:     18.064456ms
├─ Completed: 83.541945ms
├─ Workers:   0=47 1=53
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.237035ms
├─ Worst:     18.713333ms
├─ Completed: 88.342809ms
├─ Workers:   0=26 1=74
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      2.019693ms
├─ Worst:     26.375276ms
├─ Completed: 129.565246ms
├─ Workers:   0=31 1=69
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.337635ms
├─ Worst:     13.775714ms
├─ Completed: 69.131845ms
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      6.141443ms
├─ Worst:     76.299395ms
├─ Completed: 349.148484ms
├─ Workers:   0=47 1=53
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.180478ms
├─ Worst:     8.474016ms
├─ Completed: 50.939577ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.491958ms
├─ Worst:     8.156288ms
├─ Completed: 46.954382ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      6.009875ms
├─ Worst:     65.197539ms
├─ Completed: 334.53682ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.268991ms
├─ Worst:     10.04243ms
├─ Completed: 52.014105ms
├─ Workers:   0=63 1=37
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.300909ms
├─ Worst:     8.795482ms
├─ Completed: 47.60304ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      16.38108ms
├─ Worst:     109.579705ms
├─ Completed: 470.219902ms
├─ Workers:   0=47 1=53
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      7.998601ms
├─ Worst:     72.488543ms
├─ Completed: 499.641749ms
├─ Workers:   0=87 1=13
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      753.465µs
├─ Worst:     9.328405ms
├─ Completed: 53.831313ms
├─ Workers:   0=73 1=27
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      97.731755ms
├─ Worst:     413.019784ms
├─ Completed: 2.647177701s
├─ Workers:   0=47 1=53
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      915.649µs
├─ Worst:     10.403585ms
├─ Completed: 61.908462ms
├─ Workers:   0=26 1=74
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      19.61311ms
├─ Worst:     170.564675ms
├─ Completed: 1.105412877s
├─ Workers:   0=31 1=69
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.338106ms
├─ Worst:     10.974174ms
├─ Completed: 51.507012ms
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      55.966331ms
├─ Worst:     185.808042ms
├─ Completed: 1.470106721s
├─ Workers:   0=47 1=53
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.431818ms
├─ Worst:     7.689925ms
├─ Completed: 52.036509ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      19.907472ms
├─ Worst:     185.643363ms
├─ Completed: 1.087732559s
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.724829ms
├─ Worst:     19.534492ms
├─ Completed: 103.361025ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      25.005975ms
├─ Worst:     230.426436ms
├─ Completed: 1.460049991s
├─ Workers:   0=63 1=37
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.246428ms
├─ Worst:     16.34765ms
├─ Completed: 82.614379ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      732.844µs
├─ Worst:     4.593111ms
├─ Completed: 1.010897339s
├─ Workers:   0=488 1=512
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      31.540379ms
├─ Worst:     226.425188ms
├─ Completed: 228.817681ms
├─ Workers:   0=528 1=472
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      39.059909ms
├─ Worst:     203.294589ms
├─ Completed: 206.026844ms
├─ Workers:   0=535 1=465
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      50.04624ms
├─ Worst:     236.84802ms
├─ Completed: 239.532144ms
├─ Workers:   0=535 1=465
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.001579ms
├─ Worst:     12.98246ms
├─ Completed: 66.178366ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.107969ms
├─ Worst:     21.657139ms
├─ Completed: 89.073741ms
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.156952ms
├─ Worst:     18.723028ms
├─ Completed: 90.034017ms
├─ Workers:   0=25 1=75
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      2.397852ms
├─ Worst:     23.15148ms
├─ Completed: 100.926848ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.398217ms
├─ Worst:     20.652114ms
├─ Completed: 88.384181ms
├─ Workers:   0=61 1=39
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      20.60141ms
├─ Worst:     205.417506ms
├─ Completed: 1.138830855s
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.112226ms
├─ Worst:     9.595727ms
├─ Completed: 54.968437ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      653.435µs
├─ Worst:     11.167745ms
├─ Completed: 54.350386ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      20.699847ms
├─ Worst:     199.172978ms
├─ Completed: 1.159126183s
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.025445ms
├─ Worst:     11.687188ms
├─ Completed: 52.975825ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      912.695µs
├─ Worst:     9.169155ms
├─ Completed: 51.130625ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      23.11069ms
├─ Worst:     185.313486ms
├─ Completed: 1.219287853s
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      14.349659ms
├─ Worst:     130.884583ms
├─ Completed: 968.287081ms
├─ Workers:   0=22 1=78
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.271765ms
├─ Worst:     8.287045ms
├─ Completed: 46.685437ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      111.325596ms
├─ Worst:     1.102469672s
├─ Completed: 5.8309925s
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      828.948µs
├─ Worst:     11.742893ms
├─ Completed: 61.777426ms
├─ Workers:   0=25 1=75
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      91.453076ms
├─ Worst:     319.338372ms
├─ Completed: 2.374107337s
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.177063ms
├─ Worst:     9.147802ms
├─ Completed: 54.594373ms
├─ Workers:   0=61 1=39
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      64.659928ms
├─ Worst:     443.806346ms
├─ Completed: 3.327732038s
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.272197ms
├─ Worst:     13.595442ms
├─ Completed: 50.346443ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      55.297362ms
├─ Worst:     510.365937ms
├─ Completed: 3.136403097s
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.921225ms
├─ Worst:     20.308067ms
├─ Completed: 98.964753ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      67.060795ms
├─ Worst:     507.469093ms
├─ Completed: 3.655654501s
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.297646ms
├─ Worst:     15.098107ms
├─ Completed: 72.5134ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      828.638µs
├─ Worst:     7.794543ms
├─ Completed: 1.102502903s
├─ Workers:   0=489 1=511
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      35.121925ms
├─ Worst:     240.745332ms
├─ Completed: 243.258367ms
├─ Workers:   0=489 1=511
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.151714ms
├─ Worst:     217.265406ms
├─ Completed: 220.003551ms
├─ Workers:   0=580 1=420
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      65.337099ms
├─ Worst:     276.002181ms
├─ Completed: 278.582738ms
├─ Workers:   0=579 1=421
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.070132ms
├─ Worst:     19.330765ms
├─ Completed: 70.433327ms
├─ Workers:   0=27 1=73
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.27431ms
├─ Worst:     24.236425ms
├─ Completed: 91.812216ms
├─ Workers:   0=31 1=69
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.268711ms
├─ Worst:     27.454364ms
├─ Completed: 92.706573ms
├─ Workers:   0=31 1=69
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.694783ms
├─ Worst:     35.124329ms
├─ Completed: 118.319151ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      2.16379ms
├─ Worst:     32.149939ms
├─ Completed: 128.062792ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      40.327298ms
├─ Worst:     390.899397ms
├─ Completed: 2.251251189s
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.175381ms
├─ Worst:     13.624076ms
├─ Completed: 49.629003ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.18084ms
├─ Worst:     8.666556ms
├─ Completed: 49.165414ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      79.838405ms
├─ Worst:     284.535858ms
├─ Completed: 2.153305271s
├─ Workers:   0=47 1=53
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.791439ms
├─ Worst:     8.031781ms
├─ Completed: 48.070284ms
├─ Workers:   0=39 1=61
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.704063ms
├─ Worst:     6.866475ms
├─ Completed: 51.667934ms
├─ Workers:   0=63 1=37
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      79.036528ms
├─ Worst:     353.834365ms
├─ Completed: 3.163118385s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      59.829121ms
├─ Worst:     293.232644ms
├─ Completed: 2.557753254s
├─ Workers:   0=99 1=1
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.092035ms
├─ Worst:     15.023689ms
├─ Completed: 42.107681ms
├─ Workers:   0=27 1=73
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      242.622106ms
├─ Worst:     2.324781751s
├─ Completed: 13.994817108s
├─ Workers:   0=31 1=69
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.538237ms
├─ Worst:     14.326287ms
├─ Completed: 61.258556ms
├─ Workers:   0=31 1=69
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      95.037551ms
├─ Worst:     934.759193ms
├─ Completed: 5.00792938s
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.273398ms
├─ Worst:     12.336991ms
├─ Completed: 54.668239ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      131.944118ms
├─ Worst:     1.012964321s
├─ Completed: 6.887205671s
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.217224ms
├─ Worst:     9.709664ms
├─ Completed: 51.028968ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      113.931709ms
├─ Worst:     863.270389ms
├─ Completed: 6.006095382s
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.983263ms
├─ Worst:     20.607589ms
├─ Completed: 97.946212ms
├─ Workers:   0=47 1=53
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      130.786555ms
├─ Worst:     1.254751691s
├─ Completed: 7.450326369s
├─ Workers:   0=39 1=61
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.299427ms
├─ Worst:     25.828142ms
├─ Completed: 92.098154ms
├─ Workers:   0=64 1=36
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      61.670654ms
├─ Worst:     4.763868797s
├─ Completed: 4.764945387s
├─ Workers:   0=287 1=213
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      54.291281ms
├─ Worst:     4.715095086s
├─ Completed: 4.716202124s
├─ Workers:   0=222 1=278
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      18.136546ms
├─ Worst:     906.190464ms
├─ Completed: 4.603440386s
├─ Workers:   0=254 1=246
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      17.100176ms
├─ Worst:     911.254741ms
├─ Completed: 4.726740114s
├─ Workers:   0=281 1=219
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      11.009151ms
├─ Worst:     30.901483ms
├─ Completed: 6.333194855s
├─ Workers:   0=224 1=276
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      10.961009ms
├─ Worst:     31.214464ms
├─ Completed: 6.332350284s
├─ Workers:   0=253 1=247
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      691.862µs
├─ Worst:     14.216542ms
├─ Completed: 60.595656ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.033957ms
├─ Worst:     10.704143ms
├─ Completed: 45.250785ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.867973ms
├─ Worst:     21.316967ms
├─ Completed: 74.279356ms
├─ Workers:   0=74 1=26
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.051955ms
├─ Worst:     17.300507ms
├─ Completed: 60.520994ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      862.038µs
├─ Worst:     10.551543ms
├─ Completed: 51.552146ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      959.846µs
├─ Worst:     8.08659ms
├─ Completed: 52.13882ms
├─ Workers:   0=26 1=74
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.046837ms
├─ Worst:     11.391297ms
├─ Completed: 51.529942ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      962.781µs
├─ Worst:     14.034077ms
├─ Completed: 53.012986ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      977.893µs
├─ Worst:     7.830555ms
├─ Completed: 42.874115ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      832.444µs
├─ Worst:     13.042764ms
├─ Completed: 56.610775ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      64.371553ms
├─ Worst:     1.492358073s
├─ Completed: 7.308184321s
├─ Workers:   0=52 1=48
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      89.360209ms
├─ Worst:     4.465205514s
├─ Completed: 16.93738272s
├─ Workers:   0=49 1=51
└─ Errors:    0
```

---------------------------------------------------
Completed!
