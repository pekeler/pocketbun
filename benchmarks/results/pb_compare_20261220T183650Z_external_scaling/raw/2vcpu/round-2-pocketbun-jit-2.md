# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-2vcpu-pocketbun-jit-2
- timestamp: 2026-12-20T18:20:45.302Z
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
┌─ Best:      1.914654ms
├─ Worst:     10.891358ms
├─ Completed: 24.556704ms
├─ Workers:   0=26 1=24
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.977038ms
├─ Worst:     9.626183ms
├─ Completed: 29.998652ms
├─ Workers:   0=26 1=24
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      950.071µs
├─ Worst:     4.671067ms
├─ Completed: 12.006769ms
├─ Workers:   0=16 1=9
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.083402ms
├─ Worst:     5.923022ms
├─ Completed: 13.030661ms
├─ Workers:   0=14 1=11
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      111.027262ms
├─ Worst:     5.096513928s
├─ Completed: 8.151472729s
├─ Workers:   0=156 1=94
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      96.078843ms
├─ Worst:     4.20743228s
├─ Completed: 8.115559436s
├─ Workers:   0=114 1=136
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      8.06488ms
├─ Worst:     544.291562ms
├─ Completed: 865.226269ms
├─ Workers:   0=2071 1=2929
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      29.496957ms
├─ Worst:     475.642453ms
├─ Completed: 1.222654184s
├─ Workers:   0=2587 1=2413
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      14.254144ms
├─ Worst:     558.610235ms
├─ Completed: 2.149103225s
├─ Workers:   0=6918 1=5582
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      12.272268ms
├─ Worst:     477.364487ms
├─ Completed: 2.581749085s
├─ Workers:   0=5734 1=6766
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      1.708524ms
├─ Worst:     456.222066ms
├─ Completed: 3.527782298s
├─ Workers:   0=13296 1=11704
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      8.740167ms
├─ Worst:     473.785887ms
├─ Completed: 4.865459904s
├─ Workers:   0=13602 1=11398
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      10.752869ms
├─ Worst:     449.778689ms
├─ Completed: 7.018597467s
├─ Workers:   0=28207 1=21793
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      10.404734ms
├─ Worst:     573.334215ms
├─ Completed: 9.448020884s
├─ Workers:   0=27308 1=22692
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      125.122887ms
├─ Worst:     8.051482775s
├─ Completed: 8.051804169s
├─ Workers:   0=153 1=97
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      100.388184ms
├─ Worst:     1.038638235s
├─ Completed: 8.01998984s
├─ Workers:   0=131 1=119
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      40.756349ms
├─ Worst:     124.92541ms
├─ Completed: 127.448781ms
├─ Workers:   0=480 1=520
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      366.302µs
├─ Worst:     38.352618ms
├─ Completed: 119.848572ms
├─ Workers:   0=438 1=562
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/k7cimioxw3dkruz`]
```
┌─ Best:      812.204µs
├─ Worst:     36.553788ms
├─ Completed: 108.546695ms
├─ Workers:   0=559 1=441
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/k7cimioxw3dkruz`]
```
┌─ Best:      48.542219ms
├─ Worst:     111.213323ms
├─ Completed: 113.282631ms
├─ Workers:   0=529 1=471
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      647.807µs
├─ Worst:     4.349913ms
├─ Completed: 1.103698907s
├─ Workers:   0=575 1=425
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      49.059818ms
├─ Worst:     221.630845ms
├─ Completed: 223.630988ms
├─ Workers:   0=489 1=511
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.074557ms
├─ Worst:     214.744582ms
├─ Completed: 217.461866ms
├─ Workers:   0=543 1=457
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      64.519197ms
├─ Worst:     249.947055ms
├─ Completed: 252.723937ms
├─ Workers:   0=543 1=457
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.063572ms
├─ Worst:     19.888512ms
├─ Completed: 80.713143ms
├─ Workers:   0=15 1=85
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.194009ms
├─ Worst:     19.193885ms
├─ Completed: 83.088082ms
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.180729ms
├─ Worst:     14.654587ms
├─ Completed: 76.386596ms
├─ Workers:   0=37 1=63
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.502894ms
├─ Worst:     25.000694ms
├─ Completed: 103.858312ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.196603ms
├─ Worst:     9.852934ms
├─ Completed: 55.355702ms
├─ Workers:   0=39 1=61
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      5.440616ms
├─ Worst:     51.409819ms
├─ Completed: 148.944444ms
├─ Workers:   0=47 1=53
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.091604ms
├─ Worst:     8.487907ms
├─ Completed: 48.888681ms
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      819.385µs
├─ Worst:     11.00559ms
├─ Completed: 45.824224ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.647259ms
├─ Worst:     48.62953ms
├─ Completed: 148.760387ms
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.472789ms
├─ Worst:     9.528044ms
├─ Completed: 47.498315ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      904.864µs
├─ Worst:     8.148926ms
├─ Completed: 46.912213ms
├─ Workers:   0=53 1=47
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      12.548075ms
├─ Worst:     57.169236ms
├─ Completed: 175.616997ms
├─ Workers:   0=92 1=8
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      8.578684ms
├─ Worst:     44.120206ms
├─ Completed: 174.369507ms
├─ Workers:   0=99 1=1
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.169251ms
├─ Worst:     9.11379ms
├─ Completed: 64.578116ms
├─ Workers:   0=15 1=85
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      19.669191ms
├─ Worst:     178.787372ms
├─ Completed: 1.05195857s
├─ Workers:   0=42 1=58
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      932.545µs
├─ Worst:     9.245819ms
├─ Completed: 56.228549ms
├─ Workers:   0=38 1=62
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      7.238435ms
├─ Worst:     73.034297ms
├─ Completed: 422.554657ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      950.722µs
├─ Worst:     10.804928ms
├─ Completed: 53.086644ms
├─ Workers:   0=39 1=61
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      33.253146ms
├─ Worst:     92.081309ms
├─ Completed: 615.42196ms
├─ Workers:   0=48 1=52
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.020206ms
├─ Worst:     9.330617ms
├─ Completed: 52.257104ms
├─ Workers:   0=45 1=55
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      9.154782ms
├─ Worst:     83.981017ms
├─ Completed: 466.783208ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.68575ms
├─ Worst:     20.612272ms
├─ Completed: 91.82305ms
├─ Workers:   0=46 1=54
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      10.598417ms
├─ Worst:     97.765663ms
├─ Completed: 574.386992ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.46942ms
├─ Worst:     16.921822ms
├─ Completed: 76.887862ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      835.468µs
├─ Worst:     6.480802ms
├─ Completed: 1.064420465s
├─ Workers:   0=518 1=482
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      35.368132ms
├─ Worst:     212.862377ms
├─ Completed: 215.266508ms
├─ Workers:   0=523 1=477
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      36.660138ms
├─ Worst:     243.621946ms
├─ Completed: 246.090795ms
├─ Workers:   0=511 1=489
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      71.622018ms
├─ Worst:     268.187394ms
├─ Completed: 270.252565ms
├─ Workers:   0=511 1=489
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      892.604µs
├─ Worst:     14.799384ms
├─ Completed: 64.098253ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.337775ms
├─ Worst:     13.377803ms
├─ Completed: 55.210163ms
├─ Workers:   0=65 1=35
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.339709ms
├─ Worst:     16.99342ms
├─ Completed: 80.217347ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.332326ms
├─ Worst:     23.410178ms
├─ Completed: 121.526659ms
├─ Workers:   0=36 1=64
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      845.633µs
├─ Worst:     20.038098ms
├─ Completed: 70.965159ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      6.985204ms
├─ Worst:     79.443261ms
├─ Completed: 387.229059ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.44759ms
├─ Worst:     7.91241ms
├─ Completed: 50.703695ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.113597ms
├─ Worst:     8.568358ms
├─ Completed: 48.156186ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      6.542346ms
├─ Worst:     85.240585ms
├─ Completed: 393.082397ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.095971ms
├─ Worst:     9.198487ms
├─ Completed: 49.004655ms
├─ Workers:   0=52 1=48
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      980.466µs
├─ Worst:     8.693017ms
├─ Completed: 51.913196ms
├─ Workers:   0=63 1=37
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      8.273795ms
├─ Worst:     86.427433ms
├─ Completed: 516.136588ms
├─ Workers:   0=62 1=38
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      7.230323ms
├─ Worst:     84.038534ms
├─ Completed: 420.895198ms
├─ Workers:   0=53 1=47
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.18775ms
├─ Worst:     11.544883ms
├─ Completed: 47.980171ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      51.455327ms
├─ Worst:     462.665894ms
├─ Completed: 2.866657627s
├─ Workers:   0=65 1=35
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      840.095µs
├─ Worst:     6.732722ms
├─ Completed: 32.243064ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      19.438324ms
├─ Worst:     180.296966ms
├─ Completed: 1.072623985s
├─ Workers:   0=36 1=64
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.285346ms
├─ Worst:     8.867168ms
├─ Completed: 47.984627ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      73.094426ms
├─ Worst:     184.587682ms
├─ Completed: 1.491871268s
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.054018ms
├─ Worst:     11.422979ms
├─ Completed: 56.692077ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      19.687428ms
├─ Worst:     186.286379ms
├─ Completed: 1.076828757s
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      3.828016ms
├─ Worst:     17.966066ms
├─ Completed: 93.799849ms
├─ Workers:   0=43 1=57
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      25.307306ms
├─ Worst:     237.102684ms
├─ Completed: 1.325298827s
├─ Workers:   0=52 1=48
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.108431ms
├─ Worst:     15.956869ms
├─ Completed: 78.211035ms
├─ Workers:   0=63 1=37
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      843.601µs
├─ Worst:     4.644837ms
├─ Completed: 1.050134363s
├─ Workers:   0=502 1=498
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      30.601971ms
├─ Worst:     222.18421ms
├─ Completed: 224.347168ms
├─ Workers:   0=529 1=471
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      36.015327ms
├─ Worst:     198.090973ms
├─ Completed: 200.782028ms
├─ Workers:   0=432 1=568
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      59.095537ms
├─ Worst:     261.366979ms
├─ Completed: 263.447193ms
├─ Workers:   0=432 1=568
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.790758ms
├─ Worst:     17.926655ms
├─ Completed: 84.702023ms
├─ Workers:   0=73 1=27
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      998.024µs
├─ Worst:     18.92436ms
├─ Completed: 70.257223ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.102932ms
├─ Worst:     22.281977ms
├─ Completed: 92.201091ms
├─ Workers:   0=78 1=22
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.707222ms
├─ Worst:     27.22209ms
├─ Completed: 106.768997ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.480841ms
├─ Worst:     24.896458ms
├─ Completed: 96.700629ms
├─ Workers:   0=61 1=39
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      21.557927ms
├─ Worst:     213.402911ms
├─ Completed: 1.183214628s
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.130352ms
├─ Worst:     10.601501ms
├─ Completed: 49.274221ms
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.130923ms
├─ Worst:     8.492543ms
├─ Completed: 49.999604ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      21.753873ms
├─ Worst:     197.981218ms
├─ Completed: 1.198774039s
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      996.331µs
├─ Worst:     8.607076ms
├─ Completed: 49.959584ms
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.153647ms
├─ Worst:     9.746804ms
├─ Completed: 48.491272ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      64.469933ms
├─ Worst:     206.84378ms
├─ Completed: 1.645971028s
├─ Workers:   1=100
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      56.013254ms
├─ Worst:     154.574166ms
├─ Completed: 1.135757313s
├─ Workers:   1=100
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.06846ms
├─ Worst:     9.780294ms
├─ Completed: 56.936094ms
├─ Workers:   0=73 1=27
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      165.83571ms
├─ Worst:     921.682962ms
├─ Completed: 5.928296334s
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      915.67µs
├─ Worst:     9.979995ms
├─ Completed: 59.675421ms
├─ Workers:   0=78 1=22
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      47.648362ms
├─ Worst:     465.500845ms
├─ Completed: 2.590005603s
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.129542ms
├─ Worst:     12.334101ms
├─ Completed: 51.884214ms
├─ Workers:   0=61 1=39
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      114.54416ms
├─ Worst:     443.833784ms
├─ Completed: 3.359442637s
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.137033ms
├─ Worst:     9.046379ms
├─ Completed: 51.109817ms
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      55.781054ms
├─ Worst:     449.827012ms
├─ Completed: 3.028451921s
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.808334ms
├─ Worst:     21.102211ms
├─ Completed: 99.538194ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      66.242205ms
├─ Worst:     581.359065ms
├─ Completed: 3.591811088s
├─ Workers:   0=57 1=43
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.504938ms
├─ Worst:     13.748172ms
├─ Completed: 73.117722ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      777.492µs
├─ Worst:     7.286617ms
├─ Completed: 1.043743615s
├─ Workers:   0=493 1=507
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      39.060595ms
├─ Worst:     228.441175ms
├─ Completed: 231.032339ms
├─ Workers:   0=492 1=508
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.486467ms
├─ Worst:     198.460641ms
├─ Completed: 200.958803ms
├─ Workers:   0=481 1=519
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      55.74534ms
├─ Worst:     262.867067ms
├─ Completed: 265.187393ms
├─ Workers:   0=481 1=519
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.351375ms
├─ Worst:     17.240304ms
├─ Completed: 69.907193ms
├─ Workers:   0=71 1=29
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.436143ms
├─ Worst:     24.119355ms
├─ Completed: 88.193381ms
├─ Workers:   0=85 1=15
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.369864ms
├─ Worst:     24.510863ms
├─ Completed: 96.773103ms
├─ Workers:   0=36 1=64
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.722835ms
├─ Worst:     35.229246ms
├─ Completed: 109.156792ms
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      2.220283ms
├─ Worst:     37.300416ms
├─ Completed: 132.87248ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      40.100853ms
├─ Worst:     391.441481ms
├─ Completed: 2.216564391s
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.260659ms
├─ Worst:     10.747205ms
├─ Completed: 54.399908ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      962.079µs
├─ Worst:     11.239747ms
├─ Completed: 51.410044ms
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      40.211169ms
├─ Worst:     356.046795ms
├─ Completed: 2.157392947s
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.215311ms
├─ Worst:     8.273009ms
├─ Completed: 48.600933ms
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.99808ms
├─ Worst:     7.282377ms
├─ Completed: 45.90163ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      45.548889ms
├─ Worst:     437.764735ms
├─ Completed: 2.713038913s
├─ Workers:   0=29 1=71
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      71.642455ms
├─ Worst:     297.230286ms
├─ Completed: 2.566726904s
├─ Workers:   1=100
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.241039ms
├─ Worst:     7.853367ms
├─ Completed: 50.427414ms
├─ Workers:   0=71 1=29
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      232.766321ms
├─ Worst:     2.029700809s
├─ Completed: 14.878591154s
├─ Workers:   0=85 1=15
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.379879ms
├─ Worst:     9.80126ms
├─ Completed: 65.833947ms
├─ Workers:   0=36 1=64
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      140.277192ms
├─ Worst:     752.978824ms
├─ Completed: 4.805381563s
├─ Workers:   0=44 1=56
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.227108ms
├─ Worst:     6.804428ms
├─ Completed: 33.479471ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      174.953053ms
├─ Worst:     879.037293ms
├─ Completed: 6.578122653s
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.350855ms
├─ Worst:     10.470318ms
├─ Completed: 55.213023ms
├─ Workers:   0=58 1=42
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      107.578817ms
├─ Worst:     1.070771438s
├─ Completed: 5.812006685s
├─ Workers:   0=56 1=44
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      4.66173ms
├─ Worst:     19.335389ms
├─ Completed: 97.512336ms
├─ Workers:   0=55 1=45
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      129.655405ms
├─ Worst:     1.275243369s
├─ Completed: 7.122749665s
├─ Workers:   0=59 1=41
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.123859ms
├─ Worst:     14.429431ms
├─ Completed: 72.553578ms
├─ Workers:   0=54 1=46
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      43.064627ms
├─ Worst:     1.234333205s
├─ Completed: 1.235422226s
├─ Workers:   0=221 1=279
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      30.587215ms
├─ Worst:     1.15629549s
├─ Completed: 1.157508105s
├─ Workers:   0=271 1=229
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      4.623192ms
├─ Worst:     230.749764ms
├─ Completed: 1.242630643s
├─ Workers:   0=273 1=227
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      5.435606ms
├─ Worst:     217.775766ms
├─ Completed: 1.172847148s
├─ Workers:   0=219 1=281
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.998867ms
├─ Worst:     9.537243ms
├─ Completed: 2.154414551s
├─ Workers:   0=266 1=234
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.864253ms
├─ Worst:     8.673943ms
├─ Completed: 2.220235539s
├─ Workers:   0=276 1=224
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.060657ms
├─ Worst:     12.34377ms
├─ Completed: 56.641083ms
├─ Workers:   0=39 1=61
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.587141ms
├─ Worst:     11.664036ms
├─ Completed: 44.468681ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      948.609µs
├─ Worst:     17.336689ms
├─ Completed: 63.643018ms
├─ Workers:   0=29 1=71
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      839.945µs
├─ Worst:     15.206932ms
├─ Completed: 58.072239ms
├─ Workers:   0=50 1=50
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      991.433µs
├─ Worst:     12.424751ms
├─ Completed: 56.2078ms
├─ Workers:   0=51 1=49
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.004833ms
├─ Worst:     11.153918ms
├─ Completed: 52.816703ms
├─ Workers:   0=67 1=33
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.102921ms
├─ Worst:     8.88403ms
├─ Completed: 47.75507ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      901.307µs
├─ Worst:     9.587939ms
├─ Completed: 46.868445ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.01587ms
├─ Worst:     7.133453ms
├─ Completed: 42.115738ms
├─ Workers:   0=49 1=51
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      1.045334ms
├─ Worst:     11.329432ms
├─ Completed: 57.907069ms
├─ Workers:   0=52 1=48
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      63.616658ms
├─ Worst:     1.540067739s
├─ Completed: 7.19642344s
├─ Workers:   0=74 1=26
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      56.733402ms
├─ Worst:     5.067930127s
├─ Completed: 16.763790451s
├─ Workers:   0=51 1=49
└─ Errors:    0
```

---------------------------------------------------
Completed!
