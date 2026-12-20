# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-2vcpu-pocketbun-jit-1
- timestamp: 2026-12-20T13:31:20.063Z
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
┌─ Best:      2.818717ms
├─ Worst:     6.616028ms
├─ Completed: 22.512337ms
├─ Workers:   0=50
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      2.474699ms
├─ Worst:     7.046105ms
├─ Completed: 26.217639ms
├─ Workers:   0=50
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      896.49µs
├─ Worst:     7.253479ms
├─ Completed: 17.694718ms
├─ Workers:   0=25
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.031774ms
├─ Worst:     4.734964ms
├─ Completed: 13.755925ms
├─ Workers:   0=25
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      96.138712ms
├─ Worst:     3.397202622s
├─ Completed: 8.335549994s
├─ Workers:   0=250
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      94.922179ms
├─ Worst:     4.3498302s
├─ Completed: 8.043341987s
├─ Workers:   0=250
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      20.436289ms
├─ Worst:     148.889706ms
├─ Completed: 1.028501357s
├─ Workers:   0=5000
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      25.923666ms
├─ Worst:     194.89081ms
├─ Completed: 1.451594564s
├─ Workers:   0=5000
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      13.675364ms
├─ Worst:     116.382461ms
├─ Completed: 2.280178989s
├─ Workers:   0=12500
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      13.508433ms
├─ Worst:     162.582715ms
├─ Completed: 3.415969787s
├─ Workers:   0=12500
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      9.151908ms
├─ Worst:     108.940759ms
├─ Completed: 4.401404932s
├─ Workers:   0=25000
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      8.650432ms
├─ Worst:     334.738413ms
├─ Completed: 6.568115729s
├─ Workers:   0=25000
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      8.934039ms
├─ Worst:     117.03301ms
├─ Completed: 9.330127733s
├─ Workers:   0=50000
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      18.774976ms
├─ Worst:     181.86209ms
├─ Completed: 13.517435879s
├─ Workers:   0=50000
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      117.101223ms
├─ Worst:     7.955689702s
├─ Completed: 7.955932688s
├─ Workers:   0=250
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      69.223611ms
├─ Worst:     754.647372ms
├─ Completed: 7.966405827s
├─ Workers:   0=250
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      34.00398ms
├─ Worst:     156.009773ms
├─ Completed: 158.754568ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      3.870622ms
├─ Worst:     27.349975ms
├─ Completed: 136.689224ms
├─ Workers:   0=1000
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/fax4xi2vvv1wx7p`]
```
┌─ Best:      6.362004ms
├─ Worst:     35.923372ms
├─ Completed: 142.614001ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/fax4xi2vvv1wx7p`]
```
┌─ Best:      36.542935ms
├─ Worst:     129.69056ms
├─ Completed: 132.257286ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      782.018µs
├─ Worst:     4.177414ms
├─ Completed: 1.011241994s
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      31.105373ms
├─ Worst:     280.312426ms
├─ Completed: 282.448914ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      49.810273ms
├─ Worst:     249.337849ms
├─ Completed: 251.766157ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      91.312911ms
├─ Worst:     329.924981ms
├─ Completed: 332.368983ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      4.068088ms
├─ Worst:     14.935513ms
├─ Completed: 78.575471ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      4.516274ms
├─ Worst:     19.496884ms
├─ Completed: 92.868514ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      4.881494ms
├─ Worst:     20.906237ms
├─ Completed: 99.897955ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      4.625688ms
├─ Worst:     24.805382ms
├─ Completed: 131.146855ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      3.166061ms
├─ Worst:     10.898459ms
├─ Completed: 57.955556ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      13.690666ms
├─ Worst:     47.993116ms
├─ Completed: 177.609314ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.277241ms
├─ Worst:     8.143188ms
├─ Completed: 54.842115ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.428289ms
├─ Worst:     8.908ms
├─ Completed: 56.872593ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      13.904189ms
├─ Worst:     53.427543ms
├─ Completed: 181.394337ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.468652ms
├─ Worst:     5.368979ms
├─ Completed: 34.106314ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.146955ms
├─ Worst:     7.597257ms
├─ Completed: 52.958477ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.10936ms
├─ Worst:     48.773302ms
├─ Completed: 177.530645ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      11.910975ms
├─ Worst:     43.267586ms
├─ Completed: 165.749686ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.343434ms
├─ Worst:     8.01778ms
├─ Completed: 53.570418ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      45.231746ms
├─ Worst:     159.422364ms
├─ Completed: 1.289885936s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.610423ms
├─ Worst:     10.055228ms
├─ Completed: 65.48635ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      28.111052ms
├─ Worst:     97.209584ms
├─ Completed: 450.398154ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.501318ms
├─ Worst:     8.339314ms
├─ Completed: 57.1418ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      33.601214ms
├─ Worst:     112.688896ms
├─ Completed: 767.213574ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.636803ms
├─ Worst:     8.505845ms
├─ Completed: 58.3641ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      32.087863ms
├─ Worst:     88.57673ms
├─ Completed: 544.825737ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      5.347115ms
├─ Worst:     24.397556ms
├─ Completed: 118.212277ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      33.958822ms
├─ Worst:     100.756959ms
├─ Completed: 713.970549ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      3.267642ms
├─ Worst:     15.522846ms
├─ Completed: 86.442462ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      784.752µs
├─ Worst:     3.241264ms
├─ Completed: 986.083551ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      49.072833ms
├─ Worst:     264.006749ms
├─ Completed: 266.545795ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      39.077033ms
├─ Worst:     291.820813ms
├─ Completed: 294.77807ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      93.645114ms
├─ Worst:     332.135121ms
├─ Completed: 334.339352ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      4.153017ms
├─ Worst:     13.701972ms
├─ Completed: 76.154794ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      4.667602ms
├─ Worst:     17.156727ms
├─ Completed: 92.041878ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      4.970578ms
├─ Worst:     18.424258ms
├─ Completed: 100.736718ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      6.357599ms
├─ Worst:     26.590676ms
├─ Completed: 130.961226ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      4.191827ms
├─ Worst:     14.539757ms
├─ Completed: 78.272737ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      29.425437ms
├─ Worst:     73.976133ms
├─ Completed: 393.037424ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.738529ms
├─ Worst:     8.308108ms
├─ Completed: 57.727981ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.291777ms
├─ Worst:     8.503231ms
├─ Completed: 56.906143ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      30.912067ms
├─ Worst:     76.958196ms
├─ Completed: 390.548775ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.530477ms
├─ Worst:     7.890479ms
├─ Completed: 54.257503ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.291602ms
├─ Worst:     7.973303ms
├─ Completed: 54.26988ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      43.512592ms
├─ Worst:     106.138623ms
├─ Completed: 689.019312ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      35.22175ms
├─ Worst:     84.106035ms
├─ Completed: 512.580003ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.166915ms
├─ Worst:     8.404824ms
├─ Completed: 58.993579ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      75.684587ms
├─ Worst:     373.218632ms
├─ Completed: 3.358415552s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.74725ms
├─ Worst:     9.285852ms
├─ Completed: 61.449139ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      55.512193ms
├─ Worst:     160.117905ms
├─ Completed: 1.241884795s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.711118ms
├─ Worst:     8.012653ms
├─ Completed: 56.71112ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      62.02144ms
├─ Worst:     227.041222ms
├─ Completed: 1.890647109s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.567839ms
├─ Worst:     9.133613ms
├─ Completed: 55.900117ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      58.367033ms
├─ Worst:     178.787836ms
├─ Completed: 1.39577028s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      4.972362ms
├─ Worst:     22.206299ms
├─ Completed: 115.375631ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      62.250956ms
├─ Worst:     216.185856ms
├─ Completed: 1.7698028s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      3.280413ms
├─ Worst:     15.257269ms
├─ Completed: 85.756623ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      586.765µs
├─ Worst:     4.657798ms
├─ Completed: 945.617988ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      38.926913ms
├─ Worst:     283.677257ms
├─ Completed: 285.992026ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      43.170147ms
├─ Worst:     264.40507ms
├─ Completed: 267.130406ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      78.589384ms
├─ Worst:     303.364682ms
├─ Completed: 306.229267ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      4.086067ms
├─ Worst:     14.954844ms
├─ Completed: 75.139966ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      2.68797ms
├─ Worst:     17.996196ms
├─ Completed: 88.630713ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      4.151156ms
├─ Worst:     19.171276ms
├─ Completed: 95.703841ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      6.690241ms
├─ Worst:     24.527507ms
├─ Completed: 127.735644ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      5.974892ms
├─ Worst:     20.785758ms
├─ Completed: 99.379609ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      60.832919ms
├─ Worst:     192.089088ms
├─ Completed: 1.532274485s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.212704ms
├─ Worst:     7.765801ms
├─ Completed: 54.98609ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.511865ms
├─ Worst:     7.939703ms
├─ Completed: 56.41966ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      65.54616ms
├─ Worst:     194.828604ms
├─ Completed: 1.584862051s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.425184ms
├─ Worst:     8.613639ms
├─ Completed: 57.601209ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.494188ms
├─ Worst:     7.96421ms
├─ Completed: 54.428469ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      62.774625ms
├─ Worst:     204.192966ms
├─ Completed: 1.597267784s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      56.423075ms
├─ Worst:     154.565539ms
├─ Completed: 1.136027736s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.877419ms
├─ Worst:     8.277542ms
├─ Completed: 60.545647ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      123.297548ms
├─ Worst:     788.581747ms
├─ Completed: 7.472548924s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.781741ms
├─ Worst:     9.662348ms
├─ Completed: 66.106845ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      79.842131ms
├─ Worst:     350.888387ms
├─ Completed: 3.080605906s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.39557ms
├─ Worst:     8.325113ms
├─ Completed: 56.655976ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      92.691082ms
├─ Worst:     478.495808ms
├─ Completed: 4.346821731s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.439495ms
├─ Worst:     8.319615ms
├─ Completed: 45.565636ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      88.035326ms
├─ Worst:     441.718404ms
├─ Completed: 4.115664979s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      5.413296ms
├─ Worst:     24.845617ms
├─ Completed: 117.286199ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      96.376885ms
├─ Worst:     522.915246ms
├─ Completed: 4.863741084s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      3.280243ms
├─ Worst:     16.56544ms
├─ Completed: 90.764188ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      469.436µs
├─ Worst:     7.655765ms
├─ Completed: 805.585056ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.120942ms
├─ Worst:     277.650487ms
├─ Completed: 280.577076ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      47.858951ms
├─ Worst:     262.828523ms
├─ Completed: 265.039505ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      80.037665ms
├─ Worst:     340.493374ms
├─ Completed: 342.900031ms
├─ Workers:   0=1000
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      3.901409ms
├─ Worst:     18.344831ms
├─ Completed: 94.374037ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      5.344714ms
├─ Worst:     20.40788ms
├─ Completed: 98.302286ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      5.95372ms
├─ Worst:     25.051566ms
├─ Completed: 107.318511ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      8.274527ms
├─ Worst:     30.110449ms
├─ Completed: 130.237795ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      10.034648ms
├─ Worst:     34.687134ms
├─ Completed: 144.587736ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      94.759538ms
├─ Worst:     348.368541ms
├─ Completed: 2.9889596s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.610072ms
├─ Worst:     8.511065ms
├─ Completed: 57.796795ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.550112ms
├─ Worst:     8.424503ms
├─ Completed: 56.847034ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      77.63108ms
├─ Worst:     330.171091ms
├─ Completed: 2.9282997s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.301067ms
├─ Worst:     7.916338ms
├─ Completed: 55.697332ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.678957ms
├─ Worst:     9.216718ms
├─ Completed: 62.214381ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      75.216311ms
├─ Worst:     347.375684ms
├─ Completed: 3.106942479s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      69.857567ms
├─ Worst:     292.052737ms
├─ Completed: 2.551581786s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.084261ms
├─ Worst:     7.847874ms
├─ Completed: 63.996928ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      224.543559ms
├─ Worst:     1.641661063s
├─ Completed: 15.875897659s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.82628ms
├─ Worst:     5.647208ms
├─ Completed: 35.369081ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      109.418045ms
├─ Worst:     673.160437ms
├─ Completed: 6.215897679s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.798987ms
├─ Worst:     9.644862ms
├─ Completed: 60.930125ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      134.573557ms
├─ Worst:     896.299017ms
├─ Completed: 8.590912434s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.735942ms
├─ Worst:     9.156937ms
├─ Completed: 61.255114ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      125.009917ms
├─ Worst:     818.618634ms
├─ Completed: 7.984556175s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      6.088734ms
├─ Worst:     25.435906ms
├─ Completed: 121.423964ms
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      143.060685ms
├─ Worst:     982.959573ms
├─ Completed: 9.529827623s
├─ Workers:   0=100
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      3.207643ms
├─ Worst:     16.84461ms
├─ Completed: 83.404098ms
├─ Workers:   0=100
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      52.722409ms
├─ Worst:     6.412556734s
├─ Completed: 6.413753377s
├─ Workers:   0=500
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      42.011802ms
├─ Worst:     6.569940388s
├─ Completed: 6.571051062s
├─ Workers:   0=500
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      31.984944ms
├─ Worst:     726.189357ms
├─ Completed: 6.659065757s
├─ Workers:   0=500
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      32.658647ms
├─ Worst:     679.833391ms
├─ Completed: 6.571142459s
├─ Workers:   0=500
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      12.702921ms
├─ Worst:     30.261417ms
├─ Completed: 6.891430841s
├─ Workers:   0=500
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      12.482158ms
├─ Worst:     246.911281ms
├─ Completed: 7.145956574s
├─ Workers:   0=500
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      2.335799ms
├─ Worst:     11.097531ms
├─ Completed: 58.350349ms
├─ Workers:   0=100
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      2.290201ms
├─ Worst:     8.171472ms
├─ Completed: 54.032894ms
├─ Workers:   0=100
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      2.043929ms
├─ Worst:     9.866336ms
├─ Completed: 55.739045ms
├─ Workers:   0=100
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      2.10453ms
├─ Worst:     6.639393ms
├─ Completed: 51.62198ms
├─ Workers:   0=100
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.825241ms
├─ Worst:     7.650448ms
├─ Completed: 47.864499ms
├─ Workers:   0=100
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.900824ms
├─ Worst:     8.533268ms
├─ Completed: 50.666451ms
├─ Workers:   0=100
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.771429ms
├─ Worst:     8.717304ms
├─ Completed: 50.421101ms
├─ Workers:   0=100
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      2.289931ms
├─ Worst:     6.87548ms
├─ Completed: 46.823892ms
├─ Workers:   0=100
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.793032ms
├─ Worst:     6.528768ms
├─ Completed: 47.575143ms
├─ Workers:   0=100
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.899411ms
├─ Worst:     7.807233ms
├─ Completed: 51.180655ms
├─ Workers:   0=100
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      117.575666ms
├─ Worst:     712.910258ms
├─ Completed: 6.697041317s
├─ Workers:   0=100
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      349.528208ms
├─ Worst:     2.976922854s
├─ Completed: 16.628877783s
├─ Workers:   0=100
└─ Errors:    0
```

---------------------------------------------------
Completed!
