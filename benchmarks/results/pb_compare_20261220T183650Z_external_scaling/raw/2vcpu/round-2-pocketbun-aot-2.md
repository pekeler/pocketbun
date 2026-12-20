# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-2vcpu-pocketbun-aot-2
- timestamp: 2026-12-20T18:35:24.432Z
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
┌─ Best:      900.496µs
├─ Worst:     7.953769ms
├─ Completed: 15.736269ms
├─ Workers:   0=25 1=25
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.624707ms
├─ Worst:     5.818333ms
├─ Completed: 23.983039ms
├─ Workers:   0=6 1=44
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      1.616484ms
├─ Worst:     3.206309ms
├─ Completed: 10.987277ms
├─ Workers:   0=1 1=24
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      924.021µs
├─ Worst:     5.31148ms
├─ Completed: 11.867843ms
├─ Workers:   0=12 1=13
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      153.190038ms
├─ Worst:     4.719987658s
├─ Completed: 8.062369784s
├─ Workers:   0=103 1=147
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      158.579224ms
├─ Worst:     4.552669514s
├─ Completed: 8.067030023s
├─ Workers:   0=141 1=109
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      20.938854ms
├─ Worst:     392.324189ms
├─ Completed: 785.196421ms
├─ Workers:   0=2764 1=2236
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      16.875606ms
├─ Worst:     468.988185ms
├─ Completed: 1.078894037s
├─ Workers:   0=2633 1=2367
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      13.563708ms
├─ Worst:     487.440576ms
├─ Completed: 1.929891406s
├─ Workers:   0=5375 1=7125
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      13.02812ms
├─ Worst:     455.88956ms
├─ Completed: 2.592926159s
├─ Workers:   0=6733 1=5767
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      8.705801ms
├─ Worst:     492.930093ms
├─ Completed: 3.848945301s
├─ Workers:   0=14040 1=10960
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      9.546308ms
├─ Worst:     668.836411ms
├─ Completed: 5.221662171s
├─ Workers:   0=10960 1=14040
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      11.547841ms
├─ Worst:     613.32525ms
├─ Completed: 7.813334162s
├─ Workers:   0=21513 1=28487
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      11.38772ms
├─ Worst:     639.839542ms
├─ Completed: 10.68766387s
├─ Workers:   0=26121 1=23879
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      168.37757ms
├─ Worst:     7.985041546s
├─ Completed: 7.985101096s
├─ Workers:   0=141 1=109
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      64.222841ms
├─ Worst:     1.152180928s
├─ Completed: 7.993339143s
├─ Workers:   0=150 1=100
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      49.958598ms
├─ Worst:     124.959652ms
├─ Completed: 127.061807ms
├─ Workers:   0=464 1=536
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      381.175µs
├─ Worst:     25.905664ms
├─ Completed: 122.257783ms
├─ Workers:   0=478 1=522
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/czkzdtp2eiu9268`]
```
┌─ Best:      564.841µs
├─ Worst:     26.230775ms
├─ Completed: 109.768643ms
├─ Workers:   0=556 1=444
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/czkzdtp2eiu9268`]
```
┌─ Best:      33.282695ms
├─ Worst:     111.497387ms
├─ Completed: 113.605743ms
├─ Workers:   0=469 1=531
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      812.754µs
├─ Worst:     3.661454ms
├─ Completed: 1.049305876s
├─ Workers:   0=486 1=514
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      31.362713ms
├─ Worst:     229.84429ms
├─ Completed: 231.793776ms
├─ Workers:   0=513 1=487
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.198107ms
├─ Worst:     211.900206ms
├─ Completed: 214.438028ms
├─ Workers:   0=432 1=568
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      39.299526ms
├─ Worst:     257.428722ms
├─ Completed: 259.838482ms
├─ Workers:   0=432 1=568
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.662233ms
├─ Worst:     13.808416ms
├─ Completed: 64.269882ms
├─ Workers:   0=37 1=63
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.18898ms
├─ Worst:     14.591535ms
├─ Completed: 72.875282ms
├─ Workers:   0=53 1=47
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.644187ms
├─ Worst:     19.757525ms
├─ Completed: 90.169197ms
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.579138ms
├─ Worst:     20.528236ms
├─ Completed: 95.457431ms
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      931.062µs
├─ Worst:     9.952789ms
├─ Completed: 59.517914ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.726387ms
├─ Worst:     46.788135ms
├─ Completed: 159.009151ms
├─ Workers:   0=38 1=62
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.231474ms
├─ Worst:     9.689261ms
├─ Completed: 49.83304ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.2084ms
├─ Worst:     9.359195ms
├─ Completed: 52.333365ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.68859ms
├─ Worst:     51.222843ms
├─ Completed: 161.814947ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.058894ms
├─ Worst:     9.615081ms
├─ Completed: 52.540847ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.042439ms
├─ Worst:     9.354299ms
├─ Completed: 51.689305ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      5.365241ms
├─ Worst:     51.351978ms
├─ Completed: 168.256729ms
├─ Workers:   0=71 1=29
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      7.454837ms
├─ Worst:     44.64663ms
├─ Completed: 161.252039ms
├─ Workers:   0=96 1=4
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.030863ms
├─ Worst:     8.906664ms
├─ Completed: 53.060029ms
├─ Workers:   0=37 1=63
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      19.725468ms
├─ Worst:     178.608277ms
├─ Completed: 1.031187219s
├─ Workers:   0=53 1=47
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.251224ms
├─ Worst:     10.129886ms
├─ Completed: 61.919032ms
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      14.28259ms
├─ Worst:     81.156724ms
├─ Completed: 415.699231ms
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.139164ms
├─ Worst:     10.718532ms
├─ Completed: 53.815547ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      11.898179ms
├─ Worst:     95.873347ms
├─ Completed: 654.841094ms
├─ Workers:   0=39 1=61
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.418896ms
├─ Worst:     7.772946ms
├─ Completed: 51.300089ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      10.466914ms
├─ Worst:     83.603779ms
├─ Completed: 461.724486ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.903136ms
├─ Worst:     21.538307ms
├─ Completed: 105.217891ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      10.249606ms
├─ Worst:     97.252885ms
├─ Completed: 559.100286ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.331805ms
├─ Worst:     14.612087ms
├─ Completed: 79.129391ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      855.508µs
├─ Worst:     4.281878ms
├─ Completed: 1.08183735s
├─ Workers:   0=528 1=472
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      49.870356ms
├─ Worst:     227.857879ms
├─ Completed: 229.880695ms
├─ Workers:   0=532 1=468
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      37.285203ms
├─ Worst:     210.336932ms
├─ Completed: 212.784979ms
├─ Workers:   0=534 1=466
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      52.103619ms
├─ Worst:     253.133865ms
├─ Completed: 255.231104ms
├─ Workers:   0=534 1=466
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.161469ms
├─ Worst:     12.555359ms
├─ Completed: 65.051189ms
├─ Workers:   0=64 1=36
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.457415ms
├─ Worst:     18.46555ms
├─ Completed: 70.972767ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.04866ms
├─ Worst:     21.608733ms
├─ Completed: 94.907343ms
├─ Workers:   0=32 1=68
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      2.029746ms
├─ Worst:     25.847007ms
├─ Completed: 96.895006ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.089861ms
├─ Worst:     18.077295ms
├─ Completed: 72.671085ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      5.729329ms
├─ Worst:     77.769753ms
├─ Completed: 336.669672ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.14153ms
├─ Worst:     8.729236ms
├─ Completed: 49.360417ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.200774ms
├─ Worst:     6.903077ms
├─ Completed: 46.825901ms
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      6.203794ms
├─ Worst:     77.640768ms
├─ Completed: 346.467487ms
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.014093ms
├─ Worst:     8.78493ms
├─ Completed: 49.246215ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.82586ms
├─ Worst:     8.025005ms
├─ Completed: 48.344368ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      8.457747ms
├─ Worst:     86.434312ms
├─ Completed: 484.226374ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      7.19728ms
├─ Worst:     71.211946ms
├─ Completed: 496.536164ms
├─ Workers:   0=13 1=87
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.105174ms
├─ Worst:     8.923328ms
├─ Completed: 54.06299ms
├─ Workers:   0=64 1=36
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      97.7416ms
├─ Worst:     360.820172ms
├─ Completed: 2.619597087s
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      893.797µs
├─ Worst:     11.831449ms
├─ Completed: 62.101006ms
├─ Workers:   0=32 1=68
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      33.40575ms
├─ Worst:     159.988046ms
├─ Completed: 1.005760747s
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.112074ms
├─ Worst:     9.838236ms
├─ Completed: 55.454626ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      28.200161ms
├─ Worst:     242.933322ms
├─ Completed: 1.529901183s
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.038965ms
├─ Worst:     10.02582ms
├─ Completed: 53.813574ms
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      19.301699ms
├─ Worst:     183.973396ms
├─ Completed: 1.04389015s
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.636626ms
├─ Worst:     18.410948ms
├─ Completed: 92.846068ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      25.422947ms
├─ Worst:     225.543403ms
├─ Completed: 1.372168835s
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.316262ms
├─ Worst:     16.48107ms
├─ Completed: 79.930488ms
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      574.465µs
├─ Worst:     7.733997ms
├─ Completed: 998.574634ms
├─ Workers:   0=488 1=512
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      35.897071ms
├─ Worst:     232.369904ms
├─ Completed: 234.470018ms
├─ Workers:   0=487 1=513
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      50.786245ms
├─ Worst:     216.341685ms
├─ Completed: 218.887259ms
├─ Workers:   0=473 1=527
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.607614ms
├─ Worst:     266.726536ms
├─ Completed: 269.147543ms
├─ Workers:   0=473 1=527
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      922.91µs
├─ Worst:     17.235668ms
├─ Completed: 68.931662ms
├─ Workers:   0=37 1=63
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.099085ms
├─ Worst:     23.065497ms
├─ Completed: 80.301987ms
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.321871ms
├─ Worst:     21.07541ms
├─ Completed: 92.144432ms
├─ Workers:   0=75 1=25
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.652739ms
├─ Worst:     33.57907ms
├─ Completed: 97.718827ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.517635ms
├─ Worst:     22.15141ms
├─ Completed: 89.916587ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      21.059367ms
├─ Worst:     355.453812ms
├─ Completed: 1.43227786s
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.11557ms
├─ Worst:     9.538285ms
├─ Completed: 50.000872ms
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.126817ms
├─ Worst:     9.800449ms
├─ Completed: 52.327456ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      20.957923ms
├─ Worst:     196.024818ms
├─ Completed: 1.158042395s
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.216688ms
├─ Worst:     8.717368ms
├─ Completed: 49.330774ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.971539ms
├─ Worst:     9.098723ms
├─ Completed: 47.421868ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      22.5296ms
├─ Worst:     220.201979ms
├─ Completed: 1.330412489s
├─ Workers:   0=52 1=48
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      14.288498ms
├─ Worst:     156.629907ms
├─ Completed: 1.131359179s
├─ Workers:   0=96 1=4
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.210754ms
├─ Worst:     7.4763ms
├─ Completed: 49.933992ms
├─ Workers:   0=37 1=63
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      113.31876ms
├─ Worst:     1.10761454s
├─ Completed: 6.039063624s
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      951.323µs
├─ Worst:     10.5181ms
├─ Completed: 62.540317ms
├─ Workers:   0=75 1=25
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      47.766817ms
├─ Worst:     378.979431ms
├─ Completed: 2.554583666s
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.255167ms
├─ Worst:     8.29958ms
├─ Completed: 51.657448ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      62.445524ms
├─ Worst:     517.118761ms
├─ Completed: 3.400417518s
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.42418ms
├─ Worst:     7.288346ms
├─ Completed: 39.876696ms
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      55.384411ms
├─ Worst:     503.787885ms
├─ Completed: 3.043693255s
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.059772ms
├─ Worst:     24.194258ms
├─ Completed: 112.324674ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      66.066637ms
├─ Worst:     634.277715ms
├─ Completed: 3.673140615s
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.336032ms
├─ Worst:     15.499373ms
├─ Completed: 78.195074ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      787.936µs
├─ Worst:     7.678384ms
├─ Completed: 1.084723066s
├─ Workers:   0=526 1=474
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.27776ms
├─ Worst:     239.920395ms
├─ Completed: 242.495774ms
├─ Workers:   0=523 1=477
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.58868ms
├─ Worst:     226.23872ms
├─ Completed: 228.895701ms
├─ Workers:   0=525 1=475
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      62.18348ms
├─ Worst:     276.938064ms
├─ Completed: 279.489526ms
├─ Workers:   0=524 1=476
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      988.018µs
├─ Worst:     17.641248ms
├─ Completed: 67.977565ms
├─ Workers:   0=34 1=66
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.12846ms
├─ Worst:     21.104654ms
├─ Completed: 79.006084ms
├─ Workers:   0=39 1=61
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.607431ms
├─ Worst:     23.613623ms
├─ Completed: 85.386504ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.585397ms
├─ Worst:     25.795859ms
├─ Completed: 103.851864ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      2.27719ms
├─ Worst:     37.742821ms
├─ Completed: 132.05011ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      39.603694ms
├─ Worst:     405.841155ms
├─ Completed: 2.289956871s
├─ Workers:   0=39 1=61
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.58305ms
├─ Worst:     7.201334ms
├─ Completed: 50.834208ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.477836ms
├─ Worst:     6.975334ms
├─ Completed: 48.281974ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      40.165059ms
├─ Worst:     372.129015ms
├─ Completed: 2.235927132s
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.122361ms
├─ Worst:     10.224788ms
├─ Completed: 54.689343ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.099482ms
├─ Worst:     7.024899ms
├─ Completed: 47.395328ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      66.810087ms
├─ Worst:     315.41437ms
├─ Completed: 2.928960595s
├─ Workers:   0=89 1=11
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      37.909743ms
├─ Worst:     311.142017ms
├─ Completed: 2.583829631s
├─ Workers:   0=96 1=4
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.466268ms
├─ Worst:     7.75534ms
├─ Completed: 49.631376ms
├─ Workers:   0=34 1=66
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      242.206257ms
├─ Worst:     2.358541342s
├─ Completed: 13.252219644s
├─ Workers:   0=39 1=61
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.223853ms
├─ Worst:     19.716825ms
├─ Completed: 66.945461ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      95.37052ms
├─ Worst:     758.107366ms
├─ Completed: 5.098305742s
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.303724ms
├─ Worst:     9.097591ms
├─ Completed: 51.910849ms
├─ Workers:   0=40 1=60
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      125.368787ms
├─ Worst:     1.051036563s
├─ Completed: 6.799586247s
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.890758ms
├─ Worst:     7.77524ms
├─ Completed: 51.755734ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      107.231922ms
├─ Worst:     1.026577547s
├─ Completed: 5.909028839s
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.2779ms
├─ Worst:     21.051003ms
├─ Completed: 99.110001ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      131.353752ms
├─ Worst:     1.104384285s
├─ Completed: 7.028164419s
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.662395ms
├─ Worst:     15.475766ms
├─ Completed: 76.276984ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      41.326267ms
├─ Worst:     1.251940198s
├─ Completed: 1.253168989s
├─ Workers:   0=316 1=184
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      28.619281ms
├─ Worst:     1.176634025s
├─ Completed: 1.177848694s
├─ Workers:   0=208 1=292
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      13.33908ms
├─ Worst:     203.519705ms
├─ Completed: 1.222689524s
├─ Workers:   0=226 1=274
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      5.546303ms
├─ Worst:     223.738595ms
├─ Completed: 1.227205777s
├─ Workers:   0=319 1=181
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      3.009743ms
├─ Worst:     9.029048ms
├─ Completed: 2.189394533s
├─ Workers:   0=209 1=291
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.839195ms
├─ Worst:     8.747183ms
├─ Completed: 2.059607562s
├─ Workers:   0=256 1=244
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      688.908µs
├─ Worst:     5.73718ms
├─ Completed: 25.64294ms
├─ Workers:   0=68 1=32
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.298536ms
├─ Worst:     15.677551ms
├─ Completed: 43.561384ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.479579ms
├─ Worst:     7.144099ms
├─ Completed: 45.489568ms
├─ Workers:   0=72 1=28
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.144524ms
├─ Worst:     6.704877ms
├─ Completed: 41.697037ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      943.85µs
├─ Worst:     9.03646ms
├─ Completed: 44.625878ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      942.559µs
├─ Worst:     9.235589ms
├─ Completed: 56.159857ms
├─ Workers:   0=11 1=89
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      879.595µs
├─ Worst:     9.184973ms
├─ Completed: 46.732219ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      995.87µs
├─ Worst:     8.928316ms
├─ Completed: 46.949537ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      865.624µs
├─ Worst:     8.496135ms
├─ Completed: 46.249253ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      2.189988ms
├─ Worst:     8.136644ms
├─ Completed: 43.738561ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      64.766681ms
├─ Worst:     4.117115961s
├─ Completed: 6.827644233s
├─ Workers:   0=29 1=71
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      26.943038ms
├─ Worst:     5.009637695s
├─ Completed: 16.581200361s
├─ Workers:   0=49 1=51
└─ Errors:    0
```

---------------------------------------------------
Completed!
