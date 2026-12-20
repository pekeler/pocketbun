# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-4vcpu-pocketbun-jit-3
- timestamp: 2026-12-20T16:48:51.982Z
- tests: create,auth,search,custom,delete
- benchmark source: 76f31672094d015f272fbbcf6b5fe3551299f92b
- server mode: jit
- server workers: 3
- load generator: http://load-generator:19102
- benchmark target host: application-host
- warmup request target/cap: 1000
## Creating organizations (100)
#### Creating 50 organizations [reqs:50, conc:10, rule:`""`]
```
┌─ Best:      913.802µs
├─ Worst:     8.090561ms
├─ Completed: 20.050582ms
├─ Workers:   0=18 1=14 2=18
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      2.371024ms
├─ Worst:     9.337466ms
├─ Completed: 24.485006ms
├─ Workers:   0=23 2=27
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      937.357µs
├─ Worst:     4.830723ms
├─ Completed: 9.968429ms
├─ Workers:   0=14 2=11
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.149788ms
├─ Worst:     4.43224ms
├─ Completed: 13.409734ms
├─ Workers:   0=7 1=6 2=12
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      194.289912ms
├─ Worst:     2.936041246s
├─ Completed: 4.730325528s
├─ Workers:   0=70 1=89 2=91
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      119.047703ms
├─ Worst:     4.155978029s
├─ Completed: 4.838169835s
├─ Workers:   0=72 1=117 2=61
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      9.503427ms
├─ Worst:     489.510977ms
├─ Completed: 588.530852ms
├─ Workers:   0=1253 1=1625 2=2122
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      9.81014ms
├─ Worst:     501.128741ms
├─ Completed: 802.753298ms
├─ Workers:   0=1385 1=1657 2=1958
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      3.496356ms
├─ Worst:     486.170217ms
├─ Completed: 1.411180097s
├─ Workers:   0=3891 1=3569 2=5040
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      7.575503ms
├─ Worst:     502.819517ms
├─ Completed: 1.968439025s
├─ Workers:   0=4080 1=4147 2=4273
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      452.133µs
├─ Worst:     525.053196ms
├─ Completed: 2.543329009s
├─ Workers:   0=8609 1=9513 2=6878
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      786.714µs
├─ Worst:     602.959914ms
├─ Completed: 3.478671629s
├─ Workers:   0=8255 1=8979 2=7766
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      530.298µs
├─ Worst:     881.876846ms
├─ Completed: 4.730000811s
├─ Workers:   0=12999 1=15764 2=21237
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      2.874339ms
├─ Worst:     786.228392ms
├─ Completed: 6.290422286s
├─ Workers:   0=18034 1=16147 2=15819
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      98.889266ms
├─ Worst:     4.296485004s
├─ Completed: 4.296812988s
├─ Workers:   0=96 1=68 2=86
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      73.030076ms
├─ Worst:     380.912488ms
├─ Completed: 4.419422201s
├─ Workers:   0=94 1=73 2=83
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      36.398913ms
├─ Worst:     94.732004ms
├─ Completed: 97.057017ms
├─ Workers:   0=307 1=328 2=365
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      2.135837ms
├─ Worst:     36.200355ms
├─ Completed: 108.547784ms
├─ Workers:   0=314 1=318 2=368
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/c1libe76o1zpx7s`]
```
┌─ Best:      815.579µs
├─ Worst:     35.103282ms
├─ Completed: 99.238743ms
├─ Workers:   0=330 1=304 2=366
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/c1libe76o1zpx7s`]
```
┌─ Best:      36.946919ms
├─ Worst:     92.467804ms
├─ Completed: 94.926899ms
├─ Workers:   0=343 1=306 2=351
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      667.085µs
├─ Worst:     4.664967ms
├─ Completed: 1.04494665s
├─ Workers:   0=302 1=237 2=461
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      42.662758ms
├─ Worst:     176.011668ms
├─ Completed: 180.443784ms
├─ Workers:   0=331 1=322 2=347
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      35.325968ms
├─ Worst:     176.740755ms
├─ Completed: 179.861175ms
├─ Workers:   0=270 1=296 2=434
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      34.373704ms
├─ Worst:     162.201857ms
├─ Completed: 163.55168ms
├─ Workers:   0=274 1=295 2=431
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      935.139µs
├─ Worst:     11.849978ms
├─ Completed: 68.125041ms
├─ Workers:   0=70 1=21 2=9
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.385497ms
├─ Worst:     9.813951ms
├─ Completed: 50.689057ms
├─ Workers:   0=56 1=24 2=20
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.549745ms
├─ Worst:     15.073074ms
├─ Completed: 74.00758ms
├─ Workers:   0=43 1=28 2=29
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.478206ms
├─ Worst:     21.104999ms
├─ Completed: 80.96622ms
├─ Workers:   0=32 1=40 2=28
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.026666ms
├─ Worst:     7.74112ms
├─ Completed: 46.002898ms
├─ Workers:   0=25 1=38 2=37
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.719226ms
├─ Worst:     42.29832ms
├─ Completed: 130.723835ms
├─ Workers:   0=43 1=22 2=35
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.059676ms
├─ Worst:     6.369344ms
├─ Completed: 32.083874ms
├─ Workers:   0=38 1=26 2=36
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      996.792µs
├─ Worst:     9.64012ms
├─ Completed: 46.34839ms
├─ Workers:   0=32 1=29 2=39
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.298622ms
├─ Worst:     42.782798ms
├─ Completed: 138.010068ms
├─ Workers:   0=39 1=29 2=32
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      936.551µs
├─ Worst:     9.856755ms
├─ Completed: 40.190724ms
├─ Workers:   0=35 1=32 2=33
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.230025ms
├─ Worst:     6.059504ms
├─ Completed: 34.952934ms
├─ Workers:   0=14 1=33 2=53
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      2.035015ms
├─ Worst:     38.454472ms
├─ Completed: 130.554159ms
├─ Workers:   1=36 2=64
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      2.977772ms
├─ Worst:     31.531529ms
├─ Completed: 119.107801ms
├─ Workers:   0=6 1=48 2=46
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.144555ms
├─ Worst:     6.729049ms
├─ Completed: 43.569574ms
├─ Workers:   0=71 1=20 2=9
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      13.373821ms
├─ Worst:     154.67606ms
├─ Completed: 754.936121ms
├─ Workers:   0=53 1=23 2=24
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.218066ms
├─ Worst:     9.232212ms
├─ Completed: 44.612125ms
├─ Workers:   0=41 1=30 2=29
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      4.541474ms
├─ Worst:     64.790818ms
├─ Completed: 252.575597ms
├─ Workers:   0=34 1=38 2=28
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.087268ms
├─ Worst:     8.421464ms
├─ Completed: 40.199085ms
├─ Workers:   0=24 1=40 2=36
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      10.476068ms
├─ Worst:     115.946119ms
├─ Completed: 578.205484ms
├─ Workers:   0=44 1=19 2=37
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.086987ms
├─ Worst:     9.142056ms
├─ Completed: 36.939535ms
├─ Workers:   0=39 1=26 2=35
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      5.91838ms
├─ Worst:     80.926403ms
├─ Completed: 329.189143ms
├─ Workers:   0=31 1=31 2=38
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.153153ms
├─ Worst:     23.220342ms
├─ Completed: 80.988207ms
├─ Workers:   0=41 1=27 2=32
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      7.56136ms
├─ Worst:     76.443047ms
├─ Completed: 384.90197ms
├─ Workers:   0=35 1=30 2=35
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.101789ms
├─ Worst:     15.480483ms
├─ Completed: 87.495169ms
├─ Workers:   0=8 1=38 2=54
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      677.416µs
├─ Worst:     5.889387ms
├─ Completed: 1.134014115s
├─ Workers:   0=348 1=309 2=343
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.444257ms
├─ Worst:     179.281721ms
├─ Completed: 181.612444ms
├─ Workers:   0=314 1=332 2=354
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      22.752844ms
├─ Worst:     157.419276ms
├─ Completed: 158.562039ms
├─ Workers:   0=354 1=226 2=420
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      34.690937ms
├─ Worst:     187.93118ms
├─ Completed: 190.799538ms
├─ Workers:   0=359 1=220 2=421
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.365991ms
├─ Worst:     16.285462ms
├─ Completed: 68.855518ms
├─ Workers:   0=44 1=21 2=35
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.732826ms
├─ Worst:     18.707113ms
├─ Completed: 70.32945ms
├─ Workers:   0=47 1=23 2=30
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.302694ms
├─ Worst:     14.290248ms
├─ Completed: 61.70429ms
├─ Workers:   0=40 1=36 2=24
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.763713ms
├─ Worst:     21.782133ms
├─ Completed: 85.33905ms
├─ Workers:   0=34 1=40 2=26
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.321734ms
├─ Worst:     15.979268ms
├─ Completed: 58.496198ms
├─ Workers:   0=37 1=41 2=22
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      4.045933ms
├─ Worst:     68.514841ms
├─ Completed: 227.200798ms
├─ Workers:   0=43 1=30 2=27
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      911.812µs
├─ Worst:     7.862345ms
├─ Completed: 36.560542ms
├─ Workers:   0=41 1=25 2=34
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      763.628µs
├─ Worst:     7.70675ms
├─ Completed: 42.486263ms
├─ Workers:   0=52 1=13 2=35
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.51094ms
├─ Worst:     85.078976ms
├─ Completed: 270.872137ms
├─ Workers:   0=53 1=18 2=29
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.235693ms
├─ Worst:     7.457784ms
├─ Completed: 36.438637ms
├─ Workers:   0=36 1=25 2=39
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.184294ms
├─ Worst:     8.238808ms
├─ Completed: 41.847764ms
├─ Workers:   1=53 2=47
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      4.417064ms
├─ Worst:     89.456541ms
├─ Completed: 349.640129ms
├─ Workers:   1=55 2=45
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.102589ms
├─ Worst:     71.496861ms
├─ Completed: 326.461489ms
├─ Workers:   0=5 1=21 2=74
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      954.337µs
├─ Worst:     8.590991ms
├─ Completed: 36.436303ms
├─ Workers:   0=42 1=26 2=32
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      36.643478ms
├─ Worst:     283.224308ms
├─ Completed: 1.589991971s
├─ Workers:   0=48 1=21 2=31
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.184746ms
├─ Worst:     12.109523ms
├─ Completed: 45.398948ms
├─ Workers:   0=40 1=37 2=23
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      9.957212ms
├─ Worst:     141.504847ms
├─ Completed: 595.173372ms
├─ Workers:   0=33 1=41 2=26
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.018293ms
├─ Worst:     6.785134ms
├─ Completed: 34.952153ms
├─ Workers:   0=38 1=40 2=22
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      17.505452ms
├─ Worst:     171.75945ms
├─ Completed: 929.26189ms
├─ Workers:   0=43 1=30 2=27
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      909.709µs
├─ Worst:     9.258562ms
├─ Completed: 40.117292ms
├─ Workers:   0=40 1=24 2=36
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      13.304765ms
├─ Worst:     116.020692ms
├─ Completed: 641.342777ms
├─ Workers:   0=52 1=13 2=35
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.438086ms
├─ Worst:     16.142566ms
├─ Completed: 76.245308ms
├─ Workers:   0=54 1=18 2=28
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      15.448814ms
├─ Worst:     150.56689ms
├─ Completed: 781.387471ms
├─ Workers:   0=32 1=28 2=40
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.109572ms
├─ Worst:     11.023988ms
├─ Completed: 59.802218ms
├─ Workers:   1=53 2=47
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      568.492µs
├─ Worst:     4.855409ms
├─ Completed: 1.086230113s
├─ Workers:   0=346 1=305 2=349
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      34.097058ms
├─ Worst:     158.844386ms
├─ Completed: 161.073495ms
├─ Workers:   0=293 1=341 2=366
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      32.322748ms
├─ Worst:     137.513978ms
├─ Completed: 139.925652ms
├─ Workers:   0=427 1=300 2=273
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      44.402728ms
├─ Worst:     180.730027ms
├─ Completed: 182.807065ms
├─ Workers:   0=423 1=306 2=271
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.335093ms
├─ Worst:     12.214492ms
├─ Completed: 57.602231ms
├─ Workers:   0=9 1=53 2=38
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.120659ms
├─ Worst:     12.189974ms
├─ Completed: 47.670239ms
├─ Workers:   0=10 1=48 2=42
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.118464ms
├─ Worst:     14.543582ms
├─ Completed: 75.074263ms
├─ Workers:   0=14 1=22 2=64
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.716311ms
├─ Worst:     18.51494ms
├─ Completed: 93.054182ms
├─ Workers:   0=32 1=20 2=48
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.411148ms
├─ Worst:     16.720761ms
├─ Completed: 71.175144ms
├─ Workers:   0=44 1=33 2=23
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      17.712845ms
├─ Worst:     190.72749ms
├─ Completed: 986.810962ms
├─ Workers:   0=50 1=30 2=20
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.175381ms
├─ Worst:     5.263508ms
├─ Completed: 33.111734ms
├─ Workers:   0=47 1=32 2=21
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      912.753µs
├─ Worst:     10.287972ms
├─ Completed: 34.857801ms
├─ Workers:   0=43 1=35 2=22
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      17.522608ms
├─ Worst:     238.277766ms
├─ Completed: 960.274853ms
├─ Workers:   0=51 1=26 2=23
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.037181ms
├─ Worst:     32.759241ms
├─ Completed: 92.24641ms
├─ Workers:   0=53 1=29 2=18
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.217655ms
├─ Worst:     7.523663ms
├─ Completed: 36.110339ms
├─ Workers:   0=48 1=35 2=17
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      16.303519ms
├─ Worst:     161.051792ms
├─ Completed: 818.274535ms
├─ Workers:   0=26 1=38 2=36
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      15.905867ms
├─ Worst:     135.674209ms
├─ Completed: 878.207392ms
├─ Workers:   0=2 1=4 2=94
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.143964ms
├─ Worst:     7.593399ms
├─ Completed: 39.546066ms
├─ Workers:   0=8 1=52 2=40
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      74.60988ms
├─ Worst:     765.045992ms
├─ Completed: 3.990411266s
├─ Workers:   0=10 1=48 2=42
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.39861ms
├─ Worst:     10.165698ms
├─ Completed: 54.30884ms
├─ Workers:   0=16 1=21 2=63
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      31.168649ms
├─ Worst:     415.487688ms
├─ Completed: 1.870497799s
├─ Workers:   0=32 1=21 2=47
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      905.353µs
├─ Worst:     8.086346ms
├─ Completed: 38.899966ms
├─ Workers:   0=44 1=33 2=23
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      44.215412ms
├─ Worst:     442.153653ms
├─ Completed: 2.45694283s
├─ Workers:   0=50 1=30 2=20
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      956.73µs
├─ Worst:     6.818785ms
├─ Completed: 38.593903ms
├─ Workers:   0=48 1=32 2=20
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      41.92396ms
├─ Worst:     403.610466ms
├─ Completed: 1.968663259s
├─ Workers:   0=42 1=35 2=23
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.809163ms
├─ Worst:     21.024114ms
├─ Completed: 86.114546ms
├─ Workers:   0=52 1=25 2=23
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      48.352664ms
├─ Worst:     508.286286ms
├─ Completed: 2.670519072s
├─ Workers:   0=52 1=30 2=18
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.190655ms
├─ Worst:     13.0773ms
├─ Completed: 64.972662ms
├─ Workers:   0=48 1=34 2=18
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      535.892µs
├─ Worst:     9.075025ms
├─ Completed: 1.041383904s
├─ Workers:   0=278 1=315 2=407
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      31.232045ms
├─ Worst:     161.635606ms
├─ Completed: 163.795921ms
├─ Workers:   0=289 1=309 2=402
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      38.556476ms
├─ Worst:     134.50055ms
├─ Completed: 136.765283ms
├─ Workers:   0=427 1=345 2=228
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.211502ms
├─ Worst:     191.749227ms
├─ Completed: 193.96744ms
├─ Workers:   0=425 1=343 2=232
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.382416ms
├─ Worst:     16.56783ms
├─ Completed: 65.832266ms
├─ Workers:   0=11 1=27 2=62
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      966.345µs
├─ Worst:     20.480931ms
├─ Completed: 82.703587ms
├─ Workers:   0=15 1=18 2=67
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      2.033802ms
├─ Worst:     15.570258ms
├─ Completed: 73.286262ms
├─ Workers:   0=15 1=17 2=68
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.306841ms
├─ Worst:     27.176889ms
├─ Completed: 125.056928ms
├─ Workers:   0=26 1=26 2=48
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      2.522452ms
├─ Worst:     25.558677ms
├─ Completed: 99.226468ms
├─ Workers:   0=41 1=31 2=28
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      31.541175ms
├─ Worst:     333.299333ms
├─ Completed: 1.534382579s
├─ Workers:   0=31 1=29 2=40
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.099997ms
├─ Worst:     8.4257ms
├─ Completed: 38.441943ms
├─ Workers:   0=35 1=34 2=31
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.173458ms
├─ Worst:     8.779547ms
├─ Completed: 30.688231ms
├─ Workers:   0=35 1=31 2=34
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      31.137283ms
├─ Worst:     300.49922ms
├─ Completed: 1.522985205s
├─ Workers:   0=31 1=30 2=39
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.013005ms
├─ Worst:     7.576853ms
├─ Completed: 38.201309ms
├─ Workers:   0=37 1=31 2=32
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.469387ms
├─ Worst:     8.55134ms
├─ Completed: 39.424231ms
├─ Workers:   0=49 1=35 2=16
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      31.078533ms
├─ Worst:     316.053295ms
├─ Completed: 1.98423493s
├─ Workers:   0=62 1=38
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      25.863419ms
├─ Worst:     280.613171ms
├─ Completed: 1.637517712s
├─ Workers:   0=43 1=56 2=1
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      993.637µs
├─ Worst:     8.692555ms
├─ Completed: 49.111724ms
├─ Workers:   0=12 1=27 2=61
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      157.144801ms
├─ Worst:     1.630497902s
├─ Completed: 10.980122996s
├─ Workers:   0=14 1=18 2=68
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      971.262µs
├─ Worst:     10.516879ms
├─ Completed: 54.456215ms
├─ Workers:   0=15 1=17 2=68
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      62.47011ms
├─ Worst:     632.123904ms
├─ Completed: 3.444472023s
├─ Workers:   0=26 1=27 2=47
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      900.585µs
├─ Worst:     5.333933ms
├─ Completed: 30.150446ms
├─ Workers:   0=41 1=30 2=29
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      86.142038ms
├─ Worst:     899.913919ms
├─ Completed: 4.4584301s
├─ Workers:   0=31 1=29 2=40
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.218657ms
├─ Worst:     7.738099ms
├─ Completed: 36.336903ms
├─ Workers:   0=35 1=34 2=31
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      81.071693ms
├─ Worst:     776.414322ms
├─ Completed: 3.471681813s
├─ Workers:   0=35 1=31 2=34
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.076657ms
├─ Worst:     17.389657ms
├─ Completed: 84.849981ms
├─ Workers:   0=31 1=30 2=39
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      133.577532ms
├─ Worst:     657.011283ms
├─ Completed: 4.170443634s
├─ Workers:   0=37 1=31 2=32
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.737003ms
├─ Worst:     13.42138ms
├─ Completed: 70.672421ms
├─ Workers:   0=49 1=36 2=15
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      39.398183ms
├─ Worst:     698.175804ms
├─ Completed: 699.293718ms
├─ Workers:   0=146 1=155 2=199
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      25.550976ms
├─ Worst:     600.354224ms
├─ Completed: 602.046328ms
├─ Workers:   0=168 1=151 2=181
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.831652ms
├─ Worst:     156.971027ms
├─ Completed: 666.111746ms
├─ Workers:   0=176 1=183 2=141
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.746613ms
├─ Worst:     161.367091ms
├─ Completed: 722.655525ms
├─ Workers:   0=142 1=124 2=234
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.766243ms
├─ Worst:     10.481936ms
├─ Completed: 3.450356071s
├─ Workers:   0=174 1=173 2=153
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.778792ms
├─ Worst:     9.863088ms
├─ Completed: 3.320867075s
├─ Workers:   0=183 1=173 2=144
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.176933ms
├─ Worst:     12.645936ms
├─ Completed: 52.838653ms
├─ Workers:   0=30 1=12 2=58
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.004632ms
├─ Worst:     9.432365ms
├─ Completed: 39.295106ms
├─ Workers:   0=29 1=30 2=41
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      1.019985ms
├─ Worst:     18.673231ms
├─ Completed: 62.415857ms
├─ Workers:   0=15 1=15 2=70
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      768.175µs
├─ Worst:     11.318154ms
├─ Completed: 40.323325ms
├─ Workers:   0=29 1=29 2=42
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      926.985µs
├─ Worst:     11.387689ms
├─ Completed: 41.595823ms
├─ Workers:   0=29 1=29 2=42
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      867.925µs
├─ Worst:     8.587195ms
├─ Completed: 43.820424ms
├─ Workers:   0=54 1=39 2=7
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      789.286µs
├─ Worst:     7.348988ms
├─ Completed: 34.960836ms
├─ Workers:   0=29 1=43 2=28
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      928.006µs
├─ Worst:     11.633081ms
├─ Completed: 40.074667ms
├─ Workers:   0=33 1=33 2=34
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      839.302µs
├─ Worst:     9.711489ms
├─ Completed: 43.852423ms
├─ Workers:   0=33 1=32 2=35
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      865.092µs
├─ Worst:     9.528481ms
├─ Completed: 42.785356ms
├─ Workers:   0=29 1=44 2=27
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      67.773288ms
├─ Worst:     1.927078622s
├─ Completed: 7.379847524s
├─ Workers:   0=53 1=31 2=16
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      73.228125ms
├─ Worst:     4.433220713s
├─ Completed: 17.210201626s
├─ Workers:   0=28 1=45 2=27
└─ Errors:    0
```

---------------------------------------------------
Completed!
