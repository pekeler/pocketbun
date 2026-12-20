# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-4vcpu-pocketbun-aot-3
- timestamp: 2026-12-20T17:54:53.401Z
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
┌─ Best:      982.389µs
├─ Worst:     5.322173ms
├─ Completed: 11.03204ms
├─ Workers:   0=16 1=15 2=19
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.010331ms
├─ Worst:     6.432325ms
├─ Completed: 14.037225ms
├─ Workers:   0=16 1=16 2=18
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      727.155µs
├─ Worst:     3.132426ms
├─ Completed: 8.144331ms
├─ Workers:   0=11 1=3 2=11
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      843.861µs
├─ Worst:     3.444095ms
├─ Completed: 9.320543ms
├─ Workers:   0=10 1=6 2=9
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      116.832354ms
├─ Worst:     3.236741129s
├─ Completed: 4.038894573s
├─ Workers:   0=113 1=64 2=73
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      158.370235ms
├─ Worst:     3.035787589s
├─ Completed: 4.138750678s
├─ Workers:   0=79 1=75 2=96
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      2.571482ms
├─ Worst:     326.023487ms
├─ Completed: 470.942278ms
├─ Workers:   0=1574 1=2153 2=1273
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      13.156579ms
├─ Worst:     297.329804ms
├─ Completed: 651.507981ms
├─ Workers:   0=1598 1=1654 2=1748
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      14.91002ms
├─ Worst:     295.690567ms
├─ Completed: 1.139368511s
├─ Workers:   0=3631 1=4304 2=4565
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      12.990749ms
├─ Worst:     325.492096ms
├─ Completed: 1.594789951s
├─ Workers:   0=4211 1=3823 2=4466
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      16.427393ms
├─ Worst:     303.082215ms
├─ Completed: 2.276372052s
├─ Workers:   0=8585 1=7348 2=9067
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      8.309319ms
├─ Worst:     422.552221ms
├─ Completed: 3.192917417s
├─ Workers:   0=8420 1=7612 2=8968
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      15.563262ms
├─ Worst:     327.793601ms
├─ Completed: 4.538283101s
├─ Workers:   0=17159 1=14819 2=18022
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      7.551079ms
├─ Worst:     719.760993ms
├─ Completed: 6.191499039s
├─ Workers:   0=15093 1=23299 2=11608
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      177.160467ms
├─ Worst:     4.004541391s
├─ Completed: 4.004824888s
├─ Workers:   0=80 1=121 2=49
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      63.611905ms
├─ Worst:     369.16539ms
├─ Completed: 4.038072157s
├─ Workers:   0=66 1=112 2=72
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      50.657631ms
├─ Worst:     115.820791ms
├─ Completed: 117.863367ms
├─ Workers:   0=355 1=286 2=359
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      663.249µs
├─ Worst:     34.368055ms
├─ Completed: 104.063409ms
├─ Workers:   0=318 1=442 2=240
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/gpjsg72ksw5f16e`]
```
┌─ Best:      405.931µs
├─ Worst:     30.071166ms
├─ Completed: 106.777786ms
├─ Workers:   0=328 1=331 2=341
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/gpjsg72ksw5f16e`]
```
┌─ Best:      50.056294ms
├─ Worst:     94.594262ms
├─ Completed: 96.812972ms
├─ Workers:   0=347 1=276 2=377
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      580.324µs
├─ Worst:     4.073103ms
├─ Completed: 1.067845925s
├─ Workers:   0=421 1=303 2=276
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      30.905652ms
├─ Worst:     152.776563ms
├─ Completed: 155.07938ms
├─ Workers:   0=295 1=364 2=341
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      28.922206ms
├─ Worst:     149.359098ms
├─ Completed: 152.598465ms
├─ Workers:   0=329 1=315 2=356
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      37.567132ms
├─ Worst:     149.267899ms
├─ Completed: 152.122287ms
├─ Workers:   0=329 1=316 2=355
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.620861ms
├─ Worst:     8.022999ms
├─ Completed: 46.124705ms
├─ Workers:   0=38 1=26 2=36
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.151834ms
├─ Worst:     10.594531ms
├─ Completed: 57.41211ms
├─ Workers:   0=32 1=29 2=39
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.008318ms
├─ Worst:     14.248733ms
├─ Completed: 61.374445ms
├─ Workers:   0=36 1=37 2=27
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.098964ms
├─ Worst:     15.636833ms
├─ Completed: 84.131399ms
├─ Workers:   0=35 1=33 2=32
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.40823ms
├─ Worst:     7.33301ms
├─ Completed: 41.610989ms
├─ Workers:   0=35 1=31 2=34
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.711377ms
├─ Worst:     42.380207ms
├─ Completed: 124.599168ms
├─ Workers:   0=41 1=26 2=33
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      949.511µs
├─ Worst:     8.030261ms
├─ Completed: 40.284913ms
├─ Workers:   0=35 1=30 2=35
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      985.645µs
├─ Worst:     8.576773ms
├─ Completed: 38.001826ms
├─ Workers:   0=35 1=34 2=31
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.751086ms
├─ Worst:     40.699547ms
├─ Completed: 96.577679ms
├─ Workers:   0=37 1=28 2=35
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      962.93µs
├─ Worst:     7.652443ms
├─ Completed: 36.33086ms
├─ Workers:   0=35 1=30 2=35
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      914.987µs
├─ Worst:     8.028017ms
├─ Completed: 36.923051ms
├─ Workers:   0=36 1=30 2=34
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.881403ms
├─ Worst:     35.844938ms
├─ Completed: 107.785373ms
├─ Workers:   0=26 1=35 2=39
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      2.363078ms
├─ Worst:     30.690457ms
├─ Completed: 132.301235ms
├─ Workers:   0=2 1=75 2=23
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      960.756µs
├─ Worst:     9.779463ms
├─ Completed: 41.535176ms
├─ Workers:   0=38 1=26 2=36
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      11.361015ms
├─ Worst:     128.063113ms
├─ Completed: 599.661829ms
├─ Workers:   0=32 1=29 2=39
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.478146ms
├─ Worst:     8.068728ms
├─ Completed: 40.079384ms
├─ Workers:   0=36 1=38 2=26
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      4.220425ms
├─ Worst:     59.352332ms
├─ Completed: 251.76379ms
├─ Workers:   0=35 1=32 2=33
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.181228ms
├─ Worst:     6.969153ms
├─ Completed: 36.420495ms
├─ Workers:   0=35 1=31 2=34
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      7.275515ms
├─ Worst:     88.899058ms
├─ Completed: 383.227744ms
├─ Workers:   0=42 1=25 2=33
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.119155ms
├─ Worst:     7.668557ms
├─ Completed: 37.612019ms
├─ Workers:   0=35 1=30 2=35
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      5.317086ms
├─ Worst:     67.892299ms
├─ Completed: 275.337532ms
├─ Workers:   0=38 1=33 2=29
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.073231ms
├─ Worst:     13.317961ms
├─ Completed: 73.93677ms
├─ Workers:   0=33 1=30 2=37
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      6.557654ms
├─ Worst:     71.698931ms
├─ Completed: 329.752381ms
├─ Workers:   0=35 1=30 2=35
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.099936ms
├─ Worst:     15.248418ms
├─ Completed: 70.233363ms
├─ Workers:   0=37 1=30 2=33
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      785.622µs
├─ Worst:     3.963196ms
├─ Completed: 1.048883465s
├─ Workers:   0=318 1=354 2=328
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      34.90198ms
├─ Worst:     138.59461ms
├─ Completed: 140.641592ms
├─ Workers:   0=309 1=355 2=336
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.934192ms
├─ Worst:     170.552956ms
├─ Completed: 173.11224ms
├─ Workers:   0=339 1=328 2=333
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      45.363258ms
├─ Worst:     166.949722ms
├─ Completed: 167.966934ms
├─ Workers:   0=339 1=328 2=333
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.057012ms
├─ Worst:     11.79543ms
├─ Completed: 55.228363ms
├─ Workers:   0=25 1=36 2=39
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.20911ms
├─ Worst:     11.248616ms
├─ Completed: 55.502675ms
├─ Workers:   0=21 1=40 2=39
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.276631ms
├─ Worst:     15.080975ms
├─ Completed: 63.785046ms
├─ Workers:   0=24 1=36 2=40
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.284545ms
├─ Worst:     22.498644ms
├─ Completed: 86.047454ms
├─ Workers:   0=31 1=51 2=18
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.668783ms
├─ Worst:     12.002852ms
├─ Completed: 58.325094ms
├─ Workers:   0=28 1=51 2=21
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      4.233405ms
├─ Worst:     70.776301ms
├─ Completed: 238.370794ms
├─ Workers:   0=26 1=52 2=22
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.039154ms
├─ Worst:     7.94399ms
├─ Completed: 44.473901ms
├─ Workers:   0=29 1=53 2=18
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.165425ms
├─ Worst:     7.079529ms
├─ Completed: 41.792254ms
├─ Workers:   0=31 1=53 2=16
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      4.448618ms
├─ Worst:     83.279327ms
├─ Completed: 238.64588ms
├─ Workers:   0=26 1=53 2=21
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.26838ms
├─ Worst:     11.074023ms
├─ Completed: 41.05311ms
├─ Workers:   0=47 1=17 2=36
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.051093ms
├─ Worst:     8.797426ms
├─ Completed: 48.622837ms
├─ Workers:   0=44 2=56
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.209078ms
├─ Worst:     83.807932ms
├─ Completed: 359.562763ms
├─ Workers:   0=43 2=57
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      3.648914ms
├─ Worst:     63.507808ms
├─ Completed: 298.278863ms
├─ Workers:   0=48 1=1 2=51
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.001969ms
├─ Worst:     10.296082ms
├─ Completed: 42.39502ms
├─ Workers:   0=25 1=37 2=38
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      33.787801ms
├─ Worst:     268.168819ms
├─ Completed: 1.644943262s
├─ Workers:   0=20 1=41 2=39
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      628.997µs
├─ Worst:     8.272865ms
├─ Completed: 34.087453ms
├─ Workers:   0=25 1=35 2=40
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      11.934549ms
├─ Worst:     161.950455ms
├─ Completed: 602.274133ms
├─ Workers:   0=31 1=51 2=18
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      981.798µs
├─ Worst:     8.893219ms
├─ Completed: 42.064162ms
├─ Workers:   0=28 1=51 2=21
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      15.825628ms
├─ Worst:     156.137393ms
├─ Completed: 978.268778ms
├─ Workers:   0=26 1=53 2=21
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.117953ms
├─ Worst:     7.862657ms
├─ Completed: 48.35264ms
├─ Workers:   0=30 1=52 2=18
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      10.769395ms
├─ Worst:     134.164469ms
├─ Completed: 658.593729ms
├─ Workers:   0=30 1=53 2=17
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.104718ms
├─ Worst:     16.566913ms
├─ Completed: 78.828013ms
├─ Workers:   0=25 1=55 2=20
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      14.873995ms
├─ Worst:     183.049041ms
├─ Completed: 804.537684ms
├─ Workers:   0=49 1=13 2=38
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.70696ms
├─ Worst:     11.461425ms
├─ Completed: 69.194059ms
├─ Workers:   0=43 2=57
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      634.065µs
├─ Worst:     6.972207ms
├─ Completed: 1.114657456s
├─ Workers:   0=306 1=376 2=318
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.290647ms
├─ Worst:     151.224165ms
├─ Completed: 153.656238ms
├─ Workers:   0=336 1=285 2=379
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      43.485393ms
├─ Worst:     140.349783ms
├─ Completed: 142.604928ms
├─ Workers:   0=300 1=294 2=406
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.785855ms
├─ Worst:     178.574715ms
├─ Completed: 181.251585ms
├─ Workers:   0=301 1=296 2=403
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.015038ms
├─ Worst:     14.479752ms
├─ Completed: 58.896364ms
├─ Workers:   0=50 1=32 2=18
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      2.000542ms
├─ Worst:     17.673329ms
├─ Completed: 71.399029ms
├─ Workers:   0=52 1=37 2=11
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.792359ms
├─ Worst:     16.176927ms
├─ Completed: 74.053355ms
├─ Workers:   0=36 1=50 2=14
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.477735ms
├─ Worst:     23.915569ms
├─ Completed: 102.771886ms
├─ Workers:   0=37 1=43 2=20
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.48155ms
├─ Worst:     21.939743ms
├─ Completed: 99.492668ms
├─ Workers:   0=50 1=27 2=23
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      15.974632ms
├─ Worst:     197.463214ms
├─ Completed: 1.004992963s
├─ Workers:   0=51 1=30 2=19
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      978.052µs
├─ Worst:     8.915333ms
├─ Completed: 45.863413ms
├─ Workers:   0=49 1=29 2=22
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      985.343µs
├─ Worst:     8.621711ms
├─ Completed: 38.039693ms
├─ Workers:   0=52 1=25 2=23
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      16.745032ms
├─ Worst:     160.463395ms
├─ Completed: 780.456267ms
├─ Workers:   0=44 1=33 2=23
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      910.411µs
├─ Worst:     8.954903ms
├─ Completed: 43.737382ms
├─ Workers:   1=49 2=51
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      896.951µs
├─ Worst:     6.32365ms
├─ Completed: 37.293419ms
├─ Workers:   1=45 2=55
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      16.043324ms
├─ Worst:     156.616705ms
├─ Completed: 955.066913ms
├─ Workers:   1=42 2=58
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      48.401033ms
├─ Worst:     162.85808ms
├─ Completed: 1.036271595s
├─ Workers:   0=1 1=5 2=94
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.28828ms
├─ Worst:     7.547534ms
├─ Completed: 38.051341ms
├─ Workers:   0=51 1=30 2=19
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      74.244715ms
├─ Worst:     760.126478ms
├─ Completed: 4.022503745s
├─ Workers:   0=52 1=36 2=12
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.346487ms
├─ Worst:     10.515793ms
├─ Completed: 54.496981ms
├─ Workers:   0=36 1=50 2=14
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      31.758276ms
├─ Worst:     334.00948ms
├─ Completed: 1.775071276s
├─ Workers:   0=37 1=43 2=20
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      989.76µs
├─ Worst:     8.490874ms
├─ Completed: 46.525059ms
├─ Workers:   0=50 1=27 2=23
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      46.397246ms
├─ Worst:     444.685757ms
├─ Completed: 2.387132734s
├─ Workers:   0=51 1=30 2=19
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.250643ms
├─ Worst:     7.656327ms
├─ Completed: 40.990396ms
├─ Workers:   0=48 1=30 2=22
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      41.675118ms
├─ Worst:     426.732055ms
├─ Completed: 2.404916831s
├─ Workers:   0=54 1=23 2=23
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.843286ms
├─ Worst:     19.250882ms
├─ Completed: 82.00027ms
├─ Workers:   0=41 1=35 2=24
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      48.377315ms
├─ Worst:     445.579134ms
├─ Completed: 2.573078805s
├─ Workers:   1=48 2=52
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.519549ms
├─ Worst:     14.687198ms
├─ Completed: 73.26146ms
├─ Workers:   1=46 2=54
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      500.263µs
├─ Worst:     7.556239ms
├─ Completed: 1.127731581s
├─ Workers:   0=381 1=315 2=304
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      39.444853ms
├─ Worst:     162.887174ms
├─ Completed: 165.045214ms
├─ Workers:   0=271 1=360 2=369
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      43.656216ms
├─ Worst:     157.241381ms
├─ Completed: 159.5578ms
├─ Workers:   0=403 1=310 2=287
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      35.234062ms
├─ Worst:     169.017306ms
├─ Completed: 172.099588ms
├─ Workers:   0=405 1=314 2=281
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      854.928µs
├─ Worst:     17.650682ms
├─ Completed: 71.978278ms
├─ Workers:   0=16 1=48 2=36
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      905.504µs
├─ Worst:     17.618763ms
├─ Completed: 73.78558ms
├─ Workers:   0=7 1=43 2=50
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.496854ms
├─ Worst:     19.402419ms
├─ Completed: 71.493317ms
├─ Workers:   0=11 1=36 2=53
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.747132ms
├─ Worst:     30.533212ms
├─ Completed: 82.950232ms
├─ Workers:   0=31 1=31 2=38
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.836195ms
├─ Worst:     28.528905ms
├─ Completed: 98.223132ms
├─ Workers:   0=36 1=34 2=30
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      30.732271ms
├─ Worst:     193.418825ms
├─ Completed: 1.311071958s
├─ Workers:   0=35 1=34 2=31
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.004613ms
├─ Worst:     7.83485ms
├─ Completed: 37.361896ms
├─ Workers:   0=37 1=32 2=31
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      928.889µs
├─ Worst:     9.480638ms
├─ Completed: 40.072278ms
├─ Workers:   0=33 1=36 2=31
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      30.294003ms
├─ Worst:     232.542715ms
├─ Completed: 1.43197715s
├─ Workers:   0=35 1=33 2=32
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.02267ms
├─ Worst:     10.163997ms
├─ Completed: 38.929867ms
├─ Workers:   0=34 1=35 2=31
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.425207ms
├─ Worst:     5.260982ms
├─ Completed: 29.158452ms
├─ Workers:   0=35 1=34 2=31
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      32.154205ms
├─ Worst:     247.49311ms
├─ Completed: 1.461299739s
├─ Workers:   0=34 1=34 2=32
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      25.927636ms
├─ Worst:     272.03497ms
├─ Completed: 2.05215901s
├─ Workers:   0=80 1=15 2=5
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.007458ms
├─ Worst:     8.027568ms
├─ Completed: 40.057387ms
├─ Workers:   0=13 1=48 2=39
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      151.567447ms
├─ Worst:     1.601477102s
├─ Completed: 8.606288891s
├─ Workers:   0=8 1=43 2=49
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.08868ms
├─ Worst:     10.761397ms
├─ Completed: 53.341651ms
├─ Workers:   0=11 1=35 2=54
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      62.817613ms
├─ Worst:     579.375928ms
├─ Completed: 2.757618188s
├─ Workers:   0=31 1=32 2=37
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.032985ms
├─ Worst:     8.601923ms
├─ Completed: 38.485759ms
├─ Workers:   0=37 1=33 2=30
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      87.638171ms
├─ Worst:     865.647308ms
├─ Completed: 3.901461774s
├─ Workers:   0=35 1=33 2=32
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.110113ms
├─ Worst:     6.02959ms
├─ Completed: 32.941419ms
├─ Workers:   0=35 1=36 2=29
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      104.174734ms
├─ Worst:     678.130821ms
├─ Completed: 3.689082987s
├─ Workers:   0=35 1=33 2=32
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.090914ms
├─ Worst:     16.278345ms
├─ Completed: 57.052009ms
├─ Workers:   0=36 1=32 2=32
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      96.670132ms
├─ Worst:     824.291857ms
├─ Completed: 4.410360746s
├─ Workers:   0=33 1=36 2=31
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.271004ms
├─ Worst:     10.527424ms
├─ Completed: 58.444336ms
├─ Workers:   0=35 1=34 2=31
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      32.415046ms
├─ Worst:     612.888758ms
├─ Completed: 614.451362ms
├─ Workers:   0=145 1=175 2=180
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      20.409986ms
├─ Worst:     594.469879ms
├─ Completed: 595.757028ms
├─ Workers:   0=175 1=168 2=157
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.953508ms
├─ Worst:     111.637123ms
├─ Completed: 640.662825ms
├─ Workers:   0=196 1=156 2=148
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      4.069289ms
├─ Worst:     149.612153ms
├─ Completed: 616.835892ms
├─ Workers:   0=110 1=205 2=185
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.82765ms
├─ Worst:     12.94204ms
├─ Completed: 3.484459487s
├─ Workers:   0=176 1=167 2=157
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.642359ms
├─ Worst:     9.690263ms
├─ Completed: 3.321910181s
├─ Workers:   0=185 1=160 2=155
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.083823ms
├─ Worst:     8.467763ms
├─ Completed: 35.419031ms
├─ Workers:   0=17 1=45 2=38
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      985.755µs
├─ Worst:     13.833944ms
├─ Completed: 41.304063ms
├─ Workers:   0=29 1=43 2=28
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      889.981µs
├─ Worst:     10.220733ms
├─ Completed: 44.113064ms
├─ Workers:   0=16 1=30 2=54
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      730.981µs
├─ Worst:     6.285816ms
├─ Completed: 33.567272ms
├─ Workers:   0=29 1=42 2=29
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      838.773µs
├─ Worst:     9.053074ms
├─ Completed: 36.019734ms
├─ Workers:   0=33 1=36 2=31
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      944.964µs
├─ Worst:     19.526286ms
├─ Completed: 60.479351ms
├─ Workers:   0=55 1=5 2=40
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      622.437µs
├─ Worst:     10.082443ms
├─ Completed: 42.927748ms
├─ Workers:   0=29 1=42 2=29
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      880.676µs
├─ Worst:     6.700721ms
├─ Completed: 33.6785ms
├─ Workers:   0=30 1=41 2=29
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      826.665µs
├─ Worst:     8.155401ms
├─ Completed: 35.170927ms
├─ Workers:   0=36 1=29 2=35
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      879.124µs
├─ Worst:     8.066438ms
├─ Completed: 36.307228ms
├─ Workers:   0=43 1=27 2=30
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      59.891536ms
├─ Worst:     2.445338652s
├─ Completed: 7.193686059s
├─ Workers:   0=58 1=17 2=25
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      43.961885ms
├─ Worst:     5.31329626s
├─ Completed: 17.314176259s
├─ Workers:   0=29 1=42 2=29
└─ Errors:    0
```

---------------------------------------------------
Completed!
