# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-2vcpu-pocketbun-jit-1
- timestamp: 2026-12-20T14:33:23.533Z
- tests: create,auth,search,custom,delete
- benchmark source: 76f31672094d015f272fbbcf6b5fe3551299f92b
- server mode: jit
- server workers: 1
- load generator: http://load-generator:19101
- benchmark target host: application-host
- warmup request target/cap: 1000
## Creating organizations (100)
#### Creating 50 organizations [reqs:50, conc:10, rule:`""`]
```
┌─ Best:      2.953419ms
├─ Worst:     7.632876ms
├─ Completed: 27.24876ms
├─ Workers:   0=50
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      2.760938ms
├─ Worst:     7.223008ms
├─ Completed: 25.47616ms
├─ Workers:   0=50
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      1.683236ms
├─ Worst:     3.518419ms
├─ Completed: 12.084852ms
├─ Workers:   0=25
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.828054ms
├─ Worst:     3.769307ms
├─ Completed: 13.182214ms
├─ Workers:   0=25
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      96.363696ms
├─ Worst:     4.18503274s
├─ Completed: 8.122932457s
├─ Workers:   0=250
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      96.855888ms
├─ Worst:     4.500004778s
├─ Completed: 8.189426666s
├─ Workers:   0=250
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      13.837211ms
├─ Worst:     131.141046ms
├─ Completed: 1.032699028s
├─ Workers:   0=5000
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      21.392841ms
├─ Worst:     178.593244ms
├─ Completed: 1.434201823s
├─ Workers:   0=5000
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      26.448626ms
├─ Worst:     307.744603ms
├─ Completed: 2.384606515s
├─ Workers:   0=12500
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      9.419927ms
├─ Worst:     162.972257ms
├─ Completed: 3.353511532s
├─ Workers:   0=12500
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      8.785301ms
├─ Worst:     114.944692ms
├─ Completed: 4.355760258s
├─ Workers:   0=25000
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      7.979679ms
├─ Worst:     159.27562ms
├─ Completed: 6.746499591s
├─ Workers:   0=25000
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      8.295344ms
├─ Worst:     121.372894ms
├─ Completed: 9.574624571s
├─ Workers:   0=50000
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      13.755658ms
├─ Worst:     173.910811ms
├─ Completed: 13.001576844s
├─ Workers:   0=50000
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      112.269082ms
├─ Worst:     8.019113461s
├─ Completed: 8.019451028s
├─ Workers:   0=250
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      64.683021ms
├─ Worst:     755.271727ms
├─ Completed: 7.990685645s
├─ Workers:   0=250
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      35.123231ms
├─ Worst:     154.330552ms
├─ Completed: 156.785909ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      4.723545ms
├─ Worst:     33.188207ms
├─ Completed: 151.954744ms
├─ Workers:   0=1000
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/wu6ta2w3m3n3049`]
```
┌─ Best:      4.537044ms
├─ Worst:     33.177971ms
├─ Completed: 136.853809ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/wu6ta2w3m3n3049`]
```
┌─ Best:      35.876375ms
├─ Worst:     121.050859ms
├─ Completed: 123.579116ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      680.796µs
├─ Worst:     3.209866ms
├─ Completed: 915.455023ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      34.746673ms
├─ Worst:     274.338089ms
├─ Completed: 276.769901ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      27.151103ms
├─ Worst:     269.097036ms
├─ Completed: 271.762569ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      81.570946ms
├─ Worst:     297.570249ms
├─ Completed: 299.769392ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      3.984822ms
├─ Worst:     15.340476ms
├─ Completed: 75.231119ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      4.2688ms
├─ Worst:     19.009081ms
├─ Completed: 88.157376ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      4.100806ms
├─ Worst:     17.305674ms
├─ Completed: 89.170713ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      5.155115ms
├─ Worst:     25.330532ms
├─ Completed: 125.323773ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      3.154982ms
├─ Worst:     11.174572ms
├─ Completed: 67.433153ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      9.694161ms
├─ Worst:     45.995586ms
├─ Completed: 179.02902ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.603972ms
├─ Worst:     8.415775ms
├─ Completed: 58.376212ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.469049ms
├─ Worst:     7.640858ms
├─ Completed: 53.913932ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      11.595805ms
├─ Worst:     44.913385ms
├─ Completed: 156.672089ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.508278ms
├─ Worst:     8.399259ms
├─ Completed: 62.56444ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.738485ms
├─ Worst:     8.255174ms
├─ Completed: 57.540193ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.215015ms
├─ Worst:     52.022613ms
├─ Completed: 186.30471ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      12.062777ms
├─ Worst:     42.84531ms
├─ Completed: 158.932393ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.440546ms
├─ Worst:     8.338669ms
├─ Completed: 54.375538ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      46.571994ms
├─ Worst:     175.522429ms
├─ Completed: 1.330517772s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.523951ms
├─ Worst:     9.391645ms
├─ Completed: 64.369898ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      27.07008ms
├─ Worst:     79.281819ms
├─ Completed: 451.058322ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.510602ms
├─ Worst:     8.358931ms
├─ Completed: 57.545852ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      35.064922ms
├─ Worst:     107.980333ms
├─ Completed: 742.145087ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.495249ms
├─ Worst:     10.452874ms
├─ Completed: 70.220932ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      30.368049ms
├─ Worst:     88.778802ms
├─ Completed: 553.070196ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      5.436929ms
├─ Worst:     24.043583ms
├─ Completed: 121.195796ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      33.923933ms
├─ Worst:     100.243529ms
├─ Completed: 712.956424ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      3.17394ms
├─ Worst:     15.380334ms
├─ Completed: 86.619479ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      677.1µs
├─ Worst:     3.192428ms
├─ Completed: 900.861284ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.166412ms
├─ Worst:     252.777706ms
├─ Completed: 254.626942ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      41.984094ms
├─ Worst:     277.401953ms
├─ Completed: 279.648887ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      87.231272ms
├─ Worst:     311.602895ms
├─ Completed: 314.034356ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      3.774605ms
├─ Worst:     12.679356ms
├─ Completed: 71.230462ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      4.775562ms
├─ Worst:     16.108422ms
├─ Completed: 101.779162ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      4.684476ms
├─ Worst:     17.30293ms
├─ Completed: 87.741811ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      5.555988ms
├─ Worst:     23.894428ms
├─ Completed: 140.018986ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      4.190691ms
├─ Worst:     14.590375ms
├─ Completed: 78.375072ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      24.766111ms
├─ Worst:     73.799041ms
├─ Completed: 368.928905ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.462038ms
├─ Worst:     8.114783ms
├─ Completed: 59.966807ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.800399ms
├─ Worst:     8.621976ms
├─ Completed: 60.294722ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      21.970931ms
├─ Worst:     75.514435ms
├─ Completed: 340.62854ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.541869ms
├─ Worst:     7.575248ms
├─ Completed: 54.728138ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.41055ms
├─ Worst:     7.547456ms
├─ Completed: 54.395658ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      42.379068ms
├─ Worst:     103.35758ms
├─ Completed: 677.761707ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      20.258342ms
├─ Worst:     88.677741ms
├─ Completed: 598.094559ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.295637ms
├─ Worst:     7.306845ms
├─ Completed: 55.843838ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      75.090607ms
├─ Worst:     375.587975ms
├─ Completed: 3.395955838s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.955251ms
├─ Worst:     9.442031ms
├─ Completed: 75.181533ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      53.927722ms
├─ Worst:     163.469066ms
├─ Completed: 1.25265488s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.521186ms
├─ Worst:     8.812162ms
├─ Completed: 58.700591ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      62.005938ms
├─ Worst:     230.112169ms
├─ Completed: 1.90010272s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.751754ms
├─ Worst:     8.897772ms
├─ Completed: 59.999307ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      58.101738ms
├─ Worst:     172.490704ms
├─ Completed: 1.478839794s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      5.450309ms
├─ Worst:     24.134841ms
├─ Completed: 116.595118ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      61.443582ms
├─ Worst:     228.348393ms
├─ Completed: 1.932929722s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      3.33305ms
├─ Worst:     16.309625ms
├─ Completed: 88.811291ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      516.407µs
├─ Worst:     4.748732ms
├─ Completed: 922.361917ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      42.144315ms
├─ Worst:     290.432388ms
├─ Completed: 292.848057ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      27.907002ms
├─ Worst:     255.271203ms
├─ Completed: 257.443724ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      82.851043ms
├─ Worst:     319.975625ms
├─ Completed: 322.458914ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      4.031372ms
├─ Worst:     14.661163ms
├─ Completed: 73.045356ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      5.529387ms
├─ Worst:     20.995883ms
├─ Completed: 113.597032ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      4.008478ms
├─ Worst:     20.268497ms
├─ Completed: 95.403559ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      6.770928ms
├─ Worst:     26.352149ms
├─ Completed: 122.285698ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      6.279648ms
├─ Worst:     21.550738ms
├─ Completed: 101.329797ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      63.489482ms
├─ Worst:     190.258064ms
├─ Completed: 1.473646s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.641008ms
├─ Worst:     8.502335ms
├─ Completed: 58.530846ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.805325ms
├─ Worst:     10.055275ms
├─ Completed: 60.046959ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      62.935489ms
├─ Worst:     189.166651ms
├─ Completed: 1.497846501s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.360499ms
├─ Worst:     9.240197ms
├─ Completed: 53.375952ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.33651ms
├─ Worst:     7.607278ms
├─ Completed: 51.16395ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      64.169015ms
├─ Worst:     202.073297ms
├─ Completed: 1.589898302s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      55.742085ms
├─ Worst:     157.650933ms
├─ Completed: 1.169401482s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.10535ms
├─ Worst:     8.503106ms
├─ Completed: 56.566107ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      125.49986ms
├─ Worst:     785.946747ms
├─ Completed: 7.485387681s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.795281ms
├─ Worst:     10.67546ms
├─ Completed: 68.402433ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      79.891427ms
├─ Worst:     352.442453ms
├─ Completed: 3.111892914s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.633155ms
├─ Worst:     9.114257ms
├─ Completed: 65.356636ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      91.902207ms
├─ Worst:     479.832861ms
├─ Completed: 4.389547235s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.902291ms
├─ Worst:     21.187241ms
├─ Completed: 65.132098ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      89.930627ms
├─ Worst:     449.84094ms
├─ Completed: 4.146553315s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      6.353769ms
├─ Worst:     28.236618ms
├─ Completed: 127.690188ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      96.381314ms
├─ Worst:     536.134046ms
├─ Completed: 4.891589797s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      3.164046ms
├─ Worst:     15.327134ms
├─ Completed: 84.720209ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      809.77µs
├─ Worst:     7.251943ms
├─ Completed: 1.062390297s
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      45.565687ms
├─ Worst:     284.290519ms
├─ Completed: 286.862352ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      39.523007ms
├─ Worst:     270.798817ms
├─ Completed: 273.47573ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      70.630708ms
├─ Worst:     305.248624ms
├─ Completed: 308.086678ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      3.042432ms
├─ Worst:     18.532472ms
├─ Completed: 75.995409ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      4.947352ms
├─ Worst:     21.298518ms
├─ Completed: 103.867578ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      5.226181ms
├─ Worst:     22.770065ms
├─ Completed: 94.732739ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      7.936954ms
├─ Worst:     28.468688ms
├─ Completed: 120.842423ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      10.939097ms
├─ Worst:     36.293353ms
├─ Completed: 148.378246ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      97.671775ms
├─ Worst:     345.60167ms
├─ Completed: 2.919337789s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.567691ms
├─ Worst:     8.250818ms
├─ Completed: 56.390201ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.298391ms
├─ Worst:     8.33951ms
├─ Completed: 59.997564ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      77.328736ms
├─ Worst:     323.957933ms
├─ Completed: 2.877843754s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.40115ms
├─ Worst:     8.610539ms
├─ Completed: 57.015913ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.515008ms
├─ Worst:     7.557534ms
├─ Completed: 54.755609ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      78.088903ms
├─ Worst:     347.983999ms
├─ Completed: 3.127947394s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      71.506358ms
├─ Worst:     292.584421ms
├─ Completed: 2.554471824s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.06549ms
├─ Worst:     7.256319ms
├─ Completed: 54.303408ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      207.915437ms
├─ Worst:     1.653078089s
├─ Completed: 16.103384307s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.800067ms
├─ Worst:     10.890944ms
├─ Completed: 60.835776ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      114.640293ms
├─ Worst:     785.681628ms
├─ Completed: 6.331807331s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.491162ms
├─ Worst:     8.436276ms
├─ Completed: 58.837146ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      136.598685ms
├─ Worst:     905.663377ms
├─ Completed: 8.680462338s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.632134ms
├─ Worst:     8.890601ms
├─ Completed: 59.15126ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      145.08718ms
├─ Worst:     831.900148ms
├─ Completed: 7.976236723s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      4.879329ms
├─ Worst:     21.617729ms
├─ Completed: 109.466951ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      156.969095ms
├─ Worst:     993.149271ms
├─ Completed: 9.544135782s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      3.333169ms
├─ Worst:     14.539298ms
├─ Completed: 82.114284ms
├─ Workers:   0=100
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      54.910693ms
├─ Worst:     6.523909721s
├─ Completed: 6.525249029s
├─ Workers:   0=500
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      50.736815ms
├─ Worst:     6.507902922s
├─ Completed: 6.509434549s
├─ Workers:   0=500
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      32.808894ms
├─ Worst:     827.84477ms
├─ Completed: 6.747511373s
├─ Workers:   0=500
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      32.00912ms
├─ Worst:     666.041324ms
├─ Completed: 6.484745605s
├─ Workers:   0=500
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      12.039803ms
├─ Worst:     30.155888ms
├─ Completed: 6.863896615s
├─ Workers:   0=500
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      12.259545ms
├─ Worst:     30.384743ms
├─ Completed: 6.788873912s
├─ Workers:   0=500
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      2.572334ms
├─ Worst:     13.136535ms
├─ Completed: 61.780079ms
├─ Workers:   0=100
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      2.008826ms
├─ Worst:     8.145388ms
├─ Completed: 52.913174ms
├─ Workers:   0=100
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      2.139012ms
├─ Worst:     9.406458ms
├─ Completed: 54.999517ms
├─ Workers:   0=100
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      2.512384ms
├─ Worst:     7.423ms
├─ Completed: 52.438429ms
├─ Workers:   0=100
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.917477ms
├─ Worst:     6.783838ms
├─ Completed: 49.296205ms
├─ Workers:   0=100
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      2.35673ms
├─ Worst:     8.443067ms
├─ Completed: 55.516855ms
├─ Workers:   0=100
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.83972ms
├─ Worst:     7.520065ms
├─ Completed: 45.374719ms
├─ Workers:   0=100
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.828624ms
├─ Worst:     6.676807ms
├─ Completed: 49.978214ms
├─ Workers:   0=100
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.921695ms
├─ Worst:     6.687212ms
├─ Completed: 47.676267ms
├─ Workers:   0=100
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      2.300184ms
├─ Worst:     7.633117ms
├─ Completed: 51.432825ms
├─ Workers:   0=100
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      117.062151ms
├─ Worst:     711.242242ms
├─ Completed: 6.66553124s
├─ Workers:   0=100
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      343.975741ms
├─ Worst:     3.137635635s
├─ Completed: 16.599077125s
├─ Workers:   0=100
└─ Errors:    0
```

---------------------------------------------------
Completed!
