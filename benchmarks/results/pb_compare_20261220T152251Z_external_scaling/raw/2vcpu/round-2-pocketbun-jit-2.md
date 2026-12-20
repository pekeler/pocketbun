# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-2vcpu-pocketbun-jit-2
- timestamp: 2026-12-20T15:04:26.481Z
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
┌─ Best:      1.01661ms
├─ Worst:     9.437509ms
├─ Completed: 26.714601ms
├─ Workers:   0=26 1=24
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.745858ms
├─ Worst:     13.311822ms
├─ Completed: 27.025269ms
├─ Workers:   0=12 1=38
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      1.9397ms
├─ Worst:     3.644076ms
├─ Completed: 13.439775ms
├─ Workers:   1=25
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.167047ms
├─ Worst:     5.249273ms
├─ Completed: 13.522439ms
├─ Workers:   0=9 1=16
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      108.415169ms
├─ Worst:     3.891909584s
├─ Completed: 8.122274989s
├─ Workers:   0=104 1=146
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      129.756092ms
├─ Worst:     3.77119887s
├─ Completed: 8.103697968s
├─ Workers:   0=122 1=128
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      12.496385ms
├─ Worst:     331.836636ms
├─ Completed: 887.545324ms
├─ Workers:   0=2387 1=2613
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      17.316082ms
├─ Worst:     402.167036ms
├─ Completed: 1.162494499s
├─ Workers:   0=2146 1=2854
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      1.062719ms
├─ Worst:     512.293422ms
├─ Completed: 2.09224728s
├─ Workers:   0=7022 1=5478
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      10.686891ms
├─ Worst:     645.889155ms
├─ Completed: 2.852467614s
├─ Workers:   0=6737 1=5763
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      2.619654ms
├─ Worst:     511.331474ms
├─ Completed: 3.477050188s
├─ Workers:   0=14151 1=10849
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      9.868477ms
├─ Worst:     517.739312ms
├─ Completed: 4.832250958s
├─ Workers:   0=11433 1=13567
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      6.252823ms
├─ Worst:     568.951577ms
├─ Completed: 6.951289655s
├─ Workers:   0=21847 1=28153
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      14.868487ms
├─ Worst:     527.480928ms
├─ Completed: 9.349606225s
├─ Workers:   0=22662 1=27338
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      145.479435ms
├─ Worst:     8.030758901s
├─ Completed: 8.031025321s
├─ Workers:   0=104 1=146
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      80.668254ms
├─ Worst:     1.032515602s
├─ Completed: 7.992417985s
├─ Workers:   0=123 1=127
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      26.943877ms
├─ Worst:     118.415848ms
├─ Completed: 120.35679ms
├─ Workers:   0=514 1=486
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      425.4µs
├─ Worst:     41.113219ms
├─ Completed: 116.529367ms
├─ Workers:   0=509 1=491
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/8pc94vwwio8ybwi`]
```
┌─ Best:      1.093396ms
├─ Worst:     37.652169ms
├─ Completed: 115.405405ms
├─ Workers:   0=541 1=459
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/8pc94vwwio8ybwi`]
```
┌─ Best:      32.441504ms
├─ Worst:     114.114842ms
├─ Completed: 116.359161ms
├─ Workers:   0=462 1=538
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      471.66µs
├─ Worst:     5.522445ms
├─ Completed: 884.435791ms
├─ Workers:   0=596 1=404
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.719623ms
├─ Worst:     230.437568ms
├─ Completed: 232.913506ms
├─ Workers:   0=473 1=527
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.011628ms
├─ Worst:     204.026012ms
├─ Completed: 206.217852ms
├─ Workers:   0=555 1=445
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      44.090392ms
├─ Worst:     251.877658ms
├─ Completed: 254.037831ms
├─ Workers:   0=556 1=444
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      945.623µs
├─ Worst:     16.652622ms
├─ Completed: 74.281138ms
├─ Workers:   0=78 1=22
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.913841ms
├─ Worst:     20.423961ms
├─ Completed: 79.389299ms
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.069681ms
├─ Worst:     21.311006ms
├─ Completed: 87.781425ms
├─ Workers:   0=34 1=66
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.560119ms
├─ Worst:     30.003112ms
├─ Completed: 111.471432ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.910265ms
├─ Worst:     10.051183ms
├─ Completed: 57.617028ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.707025ms
├─ Worst:     48.499121ms
├─ Completed: 153.719942ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.312907ms
├─ Worst:     14.011726ms
├─ Completed: 52.333412ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.22157ms
├─ Worst:     10.317545ms
├─ Completed: 47.876834ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.501416ms
├─ Worst:     49.633798ms
├─ Completed: 155.475454ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.271594ms
├─ Worst:     8.544414ms
├─ Completed: 49.712106ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.131664ms
├─ Worst:     9.296557ms
├─ Completed: 53.070543ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.451303ms
├─ Worst:     50.363678ms
├─ Completed: 177.263999ms
├─ Workers:   0=33 1=67
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      8.652067ms
├─ Worst:     44.390474ms
├─ Completed: 162.324796ms
├─ Workers:   0=5 1=95
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      805.823µs
├─ Worst:     7.550198ms
├─ Completed: 51.098183ms
├─ Workers:   0=77 1=23
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      20.005491ms
├─ Worst:     174.347458ms
├─ Completed: 1.048887672s
├─ Workers:   0=47 1=53
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.289242ms
├─ Worst:     12.647351ms
├─ Completed: 59.061553ms
├─ Workers:   0=33 1=67
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      8.500429ms
├─ Worst:     85.061359ms
├─ Completed: 436.779447ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.799379ms
├─ Worst:     9.384079ms
├─ Completed: 51.126826ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      11.804362ms
├─ Worst:     103.040367ms
├─ Completed: 627.56216ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.124222ms
├─ Worst:     7.691451ms
├─ Completed: 51.108699ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      7.818883ms
├─ Worst:     71.703238ms
├─ Completed: 412.917299ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.551476ms
├─ Worst:     18.253863ms
├─ Completed: 91.377458ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      11.203628ms
├─ Worst:     86.455379ms
├─ Completed: 549.568665ms
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.325806ms
├─ Worst:     14.274321ms
├─ Completed: 77.746926ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      823.319µs
├─ Worst:     8.041357ms
├─ Completed: 1.0679553s
├─ Workers:   0=469 1=531
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      46.041471ms
├─ Worst:     212.743488ms
├─ Completed: 215.044782ms
├─ Workers:   0=468 1=532
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      48.513972ms
├─ Worst:     238.957836ms
├─ Completed: 241.672833ms
├─ Workers:   0=478 1=522
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      59.745623ms
├─ Worst:     239.120321ms
├─ Completed: 241.964102ms
├─ Workers:   0=479 1=521
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      961.558µs
├─ Worst:     16.064608ms
├─ Completed: 64.834054ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.184884ms
├─ Worst:     16.141232ms
├─ Completed: 76.951798ms
├─ Workers:   0=67 1=33
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.376353ms
├─ Worst:     20.542529ms
├─ Completed: 80.908386ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      2.548989ms
├─ Worst:     24.172525ms
├─ Completed: 110.40741ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.340638ms
├─ Worst:     14.703097ms
├─ Completed: 69.870897ms
├─ Workers:   0=62 1=38
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      6.145783ms
├─ Worst:     79.217309ms
├─ Completed: 368.894991ms
├─ Workers:   0=60 1=40
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.207017ms
├─ Worst:     8.934703ms
├─ Completed: 53.015419ms
├─ Workers:   0=62 1=38
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.081779ms
├─ Worst:     10.297995ms
├─ Completed: 48.590959ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      6.187316ms
├─ Worst:     80.192859ms
├─ Completed: 359.206162ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.087137ms
├─ Worst:     11.933537ms
├─ Completed: 51.868274ms
├─ Workers:   0=61 1=39
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      933.105µs
├─ Worst:     12.841414ms
├─ Completed: 50.999445ms
├─ Workers:   0=52 1=48
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      30.61244ms
├─ Worst:     84.440534ms
├─ Completed: 608.633033ms
├─ Workers:   0=13 1=87
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      9.512953ms
├─ Worst:     86.774538ms
├─ Completed: 507.245632ms
├─ Workers:   0=5 1=95
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.298945ms
├─ Worst:     8.420257ms
├─ Completed: 46.083334ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      51.363352ms
├─ Worst:     423.963072ms
├─ Completed: 2.891602096s
├─ Workers:   0=69 1=31
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      879.434µs
├─ Worst:     9.025839ms
├─ Completed: 50.125148ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      19.363463ms
├─ Worst:     173.160592ms
├─ Completed: 1.014034856s
├─ Workers:   0=53 1=47
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.586149ms
├─ Worst:     7.759964ms
├─ Completed: 48.509346ms
├─ Workers:   0=62 1=38
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      28.156954ms
├─ Worst:     247.258324ms
├─ Completed: 1.519734483s
├─ Workers:   0=60 1=40
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.053756ms
├─ Worst:     15.055898ms
├─ Completed: 60.294008ms
├─ Workers:   0=63 1=37
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      19.171045ms
├─ Worst:     182.542468ms
├─ Completed: 1.045621135s
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.727982ms
├─ Worst:     19.715584ms
├─ Completed: 99.009459ms
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      24.790115ms
├─ Worst:     242.913201ms
├─ Completed: 1.420035033s
├─ Workers:   0=61 1=39
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.346397ms
├─ Worst:     20.192251ms
├─ Completed: 80.650848ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      735.958µs
├─ Worst:     8.285876ms
├─ Completed: 1.044072152s
├─ Workers:   0=474 1=526
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.403958ms
├─ Worst:     228.363646ms
├─ Completed: 230.513794ms
├─ Workers:   0=463 1=537
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      31.039644ms
├─ Worst:     212.458859ms
├─ Completed: 214.800925ms
├─ Workers:   0=569 1=431
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      45.929191ms
├─ Worst:     244.989918ms
├─ Completed: 247.221668ms
├─ Workers:   0=568 1=432
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.158574ms
├─ Worst:     14.694315ms
├─ Completed: 67.38116ms
├─ Workers:   0=35 1=65
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.220337ms
├─ Worst:     18.749568ms
├─ Completed: 80.430657ms
├─ Workers:   0=38 1=62
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.174648ms
├─ Worst:     19.779731ms
├─ Completed: 87.086798ms
├─ Workers:   0=24 1=76
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.644566ms
├─ Worst:     20.923843ms
├─ Completed: 102.681458ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.387609ms
├─ Worst:     22.44345ms
├─ Completed: 102.082545ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      41.977252ms
├─ Worst:     178.885551ms
├─ Completed: 1.146782423s
├─ Workers:   0=47 1=53
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.217873ms
├─ Worst:     12.390466ms
├─ Completed: 55.054429ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      875.798µs
├─ Worst:     9.647336ms
├─ Completed: 47.052693ms
├─ Workers:   0=52 1=48
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      20.917654ms
├─ Worst:     203.017268ms
├─ Completed: 1.203785815s
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.629602ms
├─ Worst:     8.461973ms
├─ Completed: 47.694102ms
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.531063ms
├─ Worst:     7.214675ms
├─ Completed: 46.245143ms
├─ Workers:   0=67 1=33
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      22.870822ms
├─ Worst:     226.089112ms
├─ Completed: 1.23799657s
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.427764ms
├─ Worst:     157.897329ms
├─ Completed: 975.590604ms
├─ Workers:   0=79 1=21
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.174517ms
├─ Worst:     9.790822ms
├─ Completed: 56.475906ms
├─ Workers:   0=35 1=65
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      115.474107ms
├─ Worst:     939.844566ms
├─ Completed: 6.072517684s
├─ Workers:   0=36 1=64
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      945.002µs
├─ Worst:     8.894433ms
├─ Completed: 55.45508ms
├─ Workers:   0=26 1=74
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      69.389226ms
├─ Worst:     337.696361ms
├─ Completed: 2.42020659s
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.391714ms
├─ Worst:     8.641352ms
├─ Completed: 49.631888ms
├─ Workers:   0=41 1=59
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      110.42459ms
├─ Worst:     484.267318ms
├─ Completed: 3.259577604s
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.252819ms
├─ Worst:     7.987368ms
├─ Completed: 48.852205ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      103.97834ms
├─ Worst:     526.562627ms
├─ Completed: 3.142652591s
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.653868ms
├─ Worst:     18.474457ms
├─ Completed: 93.61047ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      66.551887ms
├─ Worst:     676.18046ms
├─ Completed: 3.596451286s
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.387717ms
├─ Worst:     16.076789ms
├─ Completed: 75.922637ms
├─ Workers:   0=66 1=34
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      843.78µs
├─ Worst:     214.380224ms
├─ Completed: 1.324467668s
├─ Workers:   0=461 1=539
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      46.508519ms
├─ Worst:     256.078817ms
├─ Completed: 258.646349ms
├─ Workers:   0=497 1=503
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      32.945751ms
├─ Worst:     237.554995ms
├─ Completed: 240.167736ms
├─ Workers:   0=589 1=411
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.563748ms
├─ Worst:     291.021994ms
├─ Completed: 293.222876ms
├─ Workers:   0=592 1=408
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.209029ms
├─ Worst:     21.153929ms
├─ Completed: 72.553307ms
├─ Workers:   0=64 1=36
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.115518ms
├─ Worst:     22.921739ms
├─ Completed: 89.787167ms
├─ Workers:   0=22 1=78
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.351613ms
├─ Worst:     28.112218ms
├─ Completed: 95.166061ms
├─ Workers:   0=19 1=81
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.672657ms
├─ Worst:     32.517808ms
├─ Completed: 122.994713ms
├─ Workers:   0=35 1=65
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      2.190656ms
├─ Worst:     36.794062ms
├─ Completed: 130.632374ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      40.31547ms
├─ Worst:     394.844609ms
├─ Completed: 2.173885315s
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.050942ms
├─ Worst:     9.495367ms
├─ Completed: 49.185256ms
├─ Workers:   0=52 1=48
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.994901ms
├─ Worst:     8.449504ms
├─ Completed: 45.601384ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      40.786729ms
├─ Worst:     329.395651ms
├─ Completed: 2.190693525s
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      954.798µs
├─ Worst:     11.992724ms
├─ Completed: 51.403254ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.006845ms
├─ Worst:     8.75945ms
├─ Completed: 47.553822ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      44.564775ms
├─ Worst:     425.044428ms
├─ Completed: 2.412881899s
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      53.863586ms
├─ Worst:     302.09904ms
├─ Completed: 2.514297794s
├─ Workers:   0=96 1=4
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.243742ms
├─ Worst:     7.306584ms
├─ Completed: 49.04196ms
├─ Workers:   0=63 1=37
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      240.269288ms
├─ Worst:     2.169990795s
├─ Completed: 14.346514413s
├─ Workers:   0=22 1=78
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.002549ms
├─ Worst:     10.315212ms
├─ Completed: 68.828732ms
├─ Workers:   0=19 1=81
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      93.475387ms
├─ Worst:     907.956398ms
├─ Completed: 5.125265641s
├─ Workers:   0=36 1=64
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.097642ms
├─ Worst:     14.022568ms
├─ Completed: 54.817109ms
├─ Workers:   0=60 1=40
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      177.634916ms
├─ Worst:     944.59758ms
├─ Completed: 6.594762155s
├─ Workers:   0=53 1=47
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.076971ms
├─ Worst:     9.687546ms
├─ Completed: 50.887396ms
├─ Workers:   0=52 1=48
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      108.249546ms
├─ Worst:     1.008277995s
├─ Completed: 5.780541064s
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.730174ms
├─ Worst:     25.879219ms
├─ Completed: 101.810829ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      130.292804ms
├─ Worst:     1.276730019s
├─ Completed: 7.042203513s
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.363786ms
├─ Worst:     15.144166ms
├─ Completed: 72.433217ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      60.580263ms
├─ Worst:     4.494466385s
├─ Completed: 4.495503886s
├─ Workers:   0=244 1=256
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      50.68957ms
├─ Worst:     4.698594143s
├─ Completed: 4.699958236s
├─ Workers:   0=246 1=254
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      43.00012ms
├─ Worst:     614.670719ms
├─ Completed: 4.626635893s
├─ Workers:   0=252 1=248
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      43.084818ms
├─ Worst:     537.380855ms
├─ Completed: 4.456323414s
├─ Workers:   0=244 1=256
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      11.831883ms
├─ Worst:     28.882097ms
├─ Completed: 6.398061931s
├─ Workers:   0=243 1=257
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      11.785924ms
├─ Worst:     28.543086ms
├─ Completed: 6.306462547s
├─ Workers:   0=254 1=246
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      701.736µs
├─ Worst:     29.47595ms
├─ Completed: 64.839922ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.039554ms
├─ Worst:     9.770071ms
├─ Completed: 47.228593ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      605.07µs
├─ Worst:     14.631585ms
├─ Completed: 64.28782ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      957.72µs
├─ Worst:     15.493662ms
├─ Completed: 62.630006ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.034567ms
├─ Worst:     13.655727ms
├─ Completed: 51.354952ms
├─ Workers:   0=52 1=48
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      931.812µs
├─ Worst:     14.66811ms
├─ Completed: 56.989979ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.02299ms
├─ Worst:     8.74601ms
├─ Completed: 46.713617ms
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      994.155µs
├─ Worst:     9.159071ms
├─ Completed: 48.619284ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      844.53µs
├─ Worst:     13.133871ms
├─ Completed: 46.756602ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.286766ms
├─ Worst:     8.698228ms
├─ Completed: 45.631549ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      64.178827ms
├─ Worst:     2.211665922s
├─ Completed: 7.050114387s
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      74.886487ms
├─ Worst:     4.054132852s
├─ Completed: 17.024902604s
├─ Workers:   0=49 1=51
└─ Errors:    0
```

---------------------------------------------------
Completed!
