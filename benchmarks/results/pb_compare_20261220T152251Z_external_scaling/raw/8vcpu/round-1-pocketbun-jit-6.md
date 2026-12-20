# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-8vcpu-pocketbun-jit-6
- timestamp: 2026-12-20T13:49:52.188Z
- tests: create,auth,search,custom,delete
- benchmark source: 76f31672094d015f272fbbcf6b5fe3551299f92b
- server mode: jit
- server workers: 6
- load generator: http://load-generator:19100
- benchmark target host: application-host
- warmup request target/cap: 1000
## Creating organizations (100)
#### Creating 50 organizations [reqs:50, conc:10, rule:`""`]
```
┌─ Best:      604.339µs
├─ Worst:     4.322022ms
├─ Completed: 11.585881ms
├─ Workers:   0=12 1=3 2=7 3=12 4=9 5=7
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      714.615µs
├─ Worst:     4.675014ms
├─ Completed: 12.983825ms
├─ Workers:   0=8 1=6 2=10 3=12 4=7 5=7
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      637.679µs
├─ Worst:     3.356861ms
├─ Completed: 7.03247ms
├─ Workers:   0=2 1=6 2=4 3=3 4=7 5=3
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      594.505µs
├─ Worst:     2.646551ms
├─ Completed: 6.490214ms
├─ Workers:   0=4 1=4 2=4 3=5 4=4 5=4
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      139.853313ms
├─ Worst:     1.270183957s
├─ Completed: 1.971637664s
├─ Workers:   0=33 1=31 2=51 3=55 4=59 5=21
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      110.205577ms
├─ Worst:     1.397591135s
├─ Completed: 1.984043028s
├─ Workers:   0=65 1=49 2=9 3=20 4=29 5=78
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      9.088553ms
├─ Worst:     142.220695ms
├─ Completed: 451.393575ms
├─ Workers:   0=932 1=749 2=842 3=798 4=802 5=877
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      7.691942ms
├─ Worst:     102.971192ms
├─ Completed: 437.193039ms
├─ Workers:   0=925 1=750 2=841 3=798 4=807 5=879
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      11.095383ms
├─ Worst:     226.006343ms
├─ Completed: 1.025418742s
├─ Workers:   0=2336 1=1866 2=2105 3=2001 4=2001 5=2191
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      600.854µs
├─ Worst:     627.78483ms
├─ Completed: 812.480219ms
├─ Workers:   0=2009 1=1827 2=2091 3=2144 4=2186 5=2243
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      308.504µs
├─ Worst:     899.224229ms
├─ Completed: 1.279154535s
├─ Workers:   0=4410 1=3916 2=4008 3=4258 4=4135 5=4273
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      461.964µs
├─ Worst:     462.980858ms
├─ Completed: 1.604425333s
├─ Workers:   0=4818 1=3717 2=4156 3=3891 4=3943 5=4475
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      5.963833ms
├─ Worst:     868.264519ms
├─ Completed: 2.591106182s
├─ Workers:   0=9261 1=7581 2=8245 3=7962 4=7968 5=8983
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      4.582505ms
├─ Worst:     397.702244ms
├─ Completed: 3.936109629s
├─ Workers:   0=9228 1=7515 2=8436 3=7888 4=8071 5=8862
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      294.09892ms
├─ Worst:     1.983428274s
├─ Completed: 1.983880525s
├─ Workers:   0=43 1=38 2=38 3=40 4=34 5=57
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      60.350028ms
├─ Worst:     130.930569ms
├─ Completed: 2.044532667s
├─ Workers:   0=57 1=33 2=47 3=52 4=25 5=36
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      35.839541ms
├─ Worst:     62.620975ms
├─ Completed: 64.653332ms
├─ Workers:   0=177 1=155 2=164 3=148 4=177 5=179
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.64814ms
├─ Worst:     20.47865ms
├─ Completed: 96.628541ms
├─ Workers:   0=196 1=154 2=175 3=160 4=138 5=177
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/xzgqka17tmlenv7`]
```
┌─ Best:      1.523301ms
├─ Worst:     22.117517ms
├─ Completed: 85.099514ms
├─ Workers:   0=188 1=159 2=156 3=173 4=151 5=173
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/xzgqka17tmlenv7`]
```
┌─ Best:      35.899492ms
├─ Worst:     227.317435ms
├─ Completed: 227.887503ms
├─ Workers:   0=184 1=138 2=161 3=160 4=178 5=179
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      406.521µs
├─ Worst:     6.946611ms
├─ Completed: 680.836468ms
├─ Workers:   0=189 1=142 2=180 3=146 4=162 5=181
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.009604ms
├─ Worst:     253.418052ms
├─ Completed: 255.206865ms
├─ Workers:   0=178 1=159 2=173 3=158 4=156 5=176
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      31.958541ms
├─ Worst:     96.124762ms
├─ Completed: 97.885772ms
├─ Workers:   0=182 1=147 2=170 3=147 4=177 5=177
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      35.382544ms
├─ Worst:     272.101615ms
├─ Completed: 274.43784ms
├─ Workers:   0=178 1=149 2=170 3=146 4=177 5=180
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      927.296µs
├─ Worst:     5.45609ms
├─ Completed: 21.927721ms
├─ Workers:   0=15 1=11 2=15 3=24 4=17 5=18
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      856.338µs
├─ Worst:     4.097855ms
├─ Completed: 19.235039ms
├─ Workers:   0=21 1=10 2=22 3=19 4=7 5=21
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      835.868µs
├─ Worst:     8.642182ms
├─ Completed: 28.158796ms
├─ Workers:   0=29 1=23 2=7 3=20 4=8 5=13
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.158503ms
├─ Worst:     8.008269ms
├─ Completed: 29.230438ms
├─ Workers:   0=9 1=11 2=20 3=18 4=20 5=22
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.383532ms
├─ Worst:     6.172887ms
├─ Completed: 36.140845ms
├─ Workers:   0=9 1=8 2=24 3=20 4=18 5=21
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.855782ms
├─ Worst:     14.531793ms
├─ Completed: 45.740549ms
├─ Workers:   0=7 1=14 2=22 3=22 4=17 5=18
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      768.887µs
├─ Worst:     3.654607ms
├─ Completed: 17.34118ms
├─ Workers:   0=2 1=14 2=23 3=17 4=21 5=23
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      699.472µs
├─ Worst:     3.301388ms
├─ Completed: 14.932797ms
├─ Workers:   0=5 1=13 2=21 3=19 4=19 5=23
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.496191ms
├─ Worst:     15.210936ms
├─ Completed: 50.777215ms
├─ Workers:   0=3 1=9 2=20 3=23 4=22 5=23
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      769.107µs
├─ Worst:     3.734298ms
├─ Completed: 17.806491ms
├─ Workers:   1=16 2=27 3=8 4=25 5=24
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      576.938µs
├─ Worst:     3.964646ms
├─ Completed: 18.508707ms
├─ Workers:   0=28 1=27 2=5 3=7 4=22 5=11
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.393557ms
├─ Worst:     16.624422ms
├─ Completed: 78.433735ms
├─ Workers:   0=71 1=26 4=2 5=1
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.307658ms
├─ Worst:     13.637668ms
├─ Completed: 67.063079ms
├─ Workers:   0=42 1=9 2=14 3=14 4=10 5=11
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      726.512µs
├─ Worst:     3.229339ms
├─ Completed: 14.909552ms
├─ Workers:   0=17 1=13 2=13 3=20 4=17 5=20
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      10.401159ms
├─ Worst:     85.255999ms
├─ Completed: 359.988531ms
├─ Workers:   0=29 1=14 2=17 3=22 4=2 5=16
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      742.217µs
├─ Worst:     3.949422ms
├─ Completed: 17.843016ms
├─ Workers:   0=20 1=19 2=14 3=15 4=15 5=17
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      3.497051ms
├─ Worst:     22.388986ms
├─ Completed: 101.538667ms
├─ Workers:   0=2 1=10 2=21 3=23 4=20 5=24
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      846.533µs
├─ Worst:     3.563011ms
├─ Completed: 15.39376ms
├─ Workers:   0=15 1=10 2=22 3=19 4=15 5=19
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      6.12796ms
├─ Worst:     48.325858ms
├─ Completed: 179.318488ms
├─ Workers:   0=1 1=15 2=24 3=20 4=20 5=20
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      812.212µs
├─ Worst:     3.689652ms
├─ Completed: 16.628237ms
├─ Workers:   0=7 1=13 2=20 3=16 4=21 5=23
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      4.866682ms
├─ Worst:     30.035701ms
├─ Completed: 150.994196ms
├─ Workers:   0=2 1=12 2=22 3=23 4=18 5=23
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.335419ms
├─ Worst:     7.269918ms
├─ Completed: 38.364981ms
├─ Workers:   0=1 1=11 2=24 3=17 4=22 5=25
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      6.231044ms
├─ Worst:     51.319271ms
├─ Completed: 230.661535ms
├─ Workers:   1=17 2=20 3=9 4=32 5=22
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.599145ms
├─ Worst:     6.244475ms
├─ Completed: 36.513415ms
├─ Workers:   0=54 1=32 3=2 4=10 5=2
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      388.925µs
├─ Worst:     4.150664ms
├─ Completed: 701.295669ms
├─ Workers:   0=181 1=128 2=176 3=182 4=147 5=186
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      35.34692ms
├─ Worst:     87.70854ms
├─ Completed: 88.828545ms
├─ Workers:   0=225 1=160 2=156 3=145 4=152 5=162
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      35.136032ms
├─ Worst:     90.507521ms
├─ Completed: 92.359337ms
├─ Workers:   0=174 1=156 2=171 3=147 4=161 5=191
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      40.583458ms
├─ Worst:     265.537789ms
├─ Completed: 269.459609ms
├─ Workers:   0=181 1=159 2=167 3=144 4=157 5=192
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.536381ms
├─ Worst:     5.671513ms
├─ Completed: 30.27588ms
├─ Workers:   0=16 1=16 2=8 3=23 4=17 5=20
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      928.897µs
├─ Worst:     6.209572ms
├─ Completed: 22.621956ms
├─ Workers:   0=16 1=13 2=12 3=22 4=27 5=10
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      879.643µs
├─ Worst:     9.016515ms
├─ Completed: 36.326995ms
├─ Workers:   0=29 1=10 2=25 3=21 4=11 5=4
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.207457ms
├─ Worst:     8.274619ms
├─ Completed: 30.625807ms
├─ Workers:   0=8 1=17 2=19 3=19 4=17 5=20
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.110961ms
├─ Worst:     6.735214ms
├─ Completed: 27.707587ms
├─ Workers:   0=15 1=17 2=17 3=16 4=17 5=18
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.615685ms
├─ Worst:     27.711282ms
├─ Completed: 97.869637ms
├─ Workers:   0=11 1=18 2=19 3=17 4=18 5=17
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.043982ms
├─ Worst:     4.257355ms
├─ Completed: 24.783848ms
├─ Workers:   0=17 1=18 2=17 3=13 4=17 5=18
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      881.577µs
├─ Worst:     3.353646ms
├─ Completed: 16.471903ms
├─ Workers:   0=12 1=19 2=23 3=9 4=16 5=21
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.732211ms
├─ Worst:     32.307808ms
├─ Completed: 109.335798ms
├─ Workers:   0=18 1=15 2=15 3=15 4=13 5=24
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.18317ms
├─ Worst:     4.306319ms
├─ Completed: 25.668589ms
├─ Workers:   0=21 1=10 2=19 3=13 4=12 5=25
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.168418ms
├─ Worst:     4.428743ms
├─ Completed: 25.849622ms
├─ Workers:   0=44 1=11 2=10 3=9 4=8 5=18
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.291044ms
├─ Worst:     41.929804ms
├─ Completed: 174.366809ms
├─ Workers:   0=21 1=14 2=19 3=8 4=16 5=22
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      2.737389ms
├─ Worst:     34.613948ms
├─ Completed: 143.894734ms
├─ Workers:   0=17 1=15 2=10 3=24 4=20 5=14
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      565.571µs
├─ Worst:     3.902071ms
├─ Completed: 18.378941ms
├─ Workers:   0=14 1=11 2=12 3=22 4=20 5=21
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      27.339392ms
├─ Worst:     196.989556ms
├─ Completed: 997.658405ms
├─ Workers:   0=27 1=13 2=16 3=25 4=18 5=1
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      695.796µs
├─ Worst:     7.85641ms
├─ Completed: 26.31404ms
├─ Workers:   0=11 1=18 2=22 3=18 4=19 5=12
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      8.199426ms
├─ Worst:     56.101777ms
├─ Completed: 279.150079ms
├─ Workers:   0=13 1=16 2=19 3=17 4=15 5=20
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.166105ms
├─ Worst:     5.107384ms
├─ Completed: 26.460741ms
├─ Workers:   0=16 1=16 2=17 3=16 4=16 5=19
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      15.171686ms
├─ Worst:     110.119597ms
├─ Completed: 482.165662ms
├─ Workers:   0=8 1=20 2=17 3=20 4=19 5=16
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      974.806µs
├─ Worst:     3.276739ms
├─ Completed: 15.204615ms
├─ Workers:   0=16 1=18 2=21 3=9 4=16 5=20
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      8.698207ms
├─ Worst:     70.78651ms
├─ Completed: 313.552088ms
├─ Workers:   0=14 1=18 2=23 3=9 4=17 5=19
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.173966ms
├─ Worst:     5.734198ms
├─ Completed: 29.902369ms
├─ Workers:   0=20 1=12 2=15 3=18 4=12 5=23
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      12.419756ms
├─ Worst:     134.281711ms
├─ Completed: 555.100856ms
├─ Workers:   0=35 1=7 2=14 3=6 4=7 5=31
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      817.29µs
├─ Worst:     4.503766ms
├─ Completed: 20.145178ms
├─ Workers:   0=31 1=16 2=15 3=8 4=13 5=17
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      432.971µs
├─ Worst:     6.804567ms
├─ Completed: 667.234794ms
├─ Workers:   0=158 1=159 2=172 3=176 4=175 5=160
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.608053ms
├─ Worst:     262.067598ms
├─ Completed: 263.74447ms
├─ Workers:   0=194 1=144 2=160 3=170 4=159 5=173
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.991531ms
├─ Worst:     85.213025ms
├─ Completed: 87.088127ms
├─ Workers:   0=187 1=167 2=174 3=158 4=149 5=165
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      42.199119ms
├─ Worst:     272.987948ms
├─ Completed: 275.476943ms
├─ Workers:   0=191 1=167 2=174 3=156 4=149 5=163
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      907.365µs
├─ Worst:     4.765189ms
├─ Completed: 21.008678ms
├─ Workers:   0=23 1=19 2=17 3=13 4=10 5=18
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      798.441µs
├─ Worst:     4.99769ms
├─ Completed: 21.151542ms
├─ Workers:   0=21 1=1 2=20 3=20 4=20 5=18
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      718.872µs
├─ Worst:     8.412286ms
├─ Completed: 34.679477ms
├─ Workers:   0=12 1=2 2=12 3=13 4=33 5=28
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.178142ms
├─ Worst:     6.253989ms
├─ Completed: 26.151376ms
├─ Workers:   0=19 1=13 2=13 3=18 4=20 5=17
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      826.704µs
├─ Worst:     7.631783ms
├─ Completed: 26.811468ms
├─ Workers:   0=15 1=9 2=21 3=18 4=22 5=15
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      13.574433ms
├─ Worst:     93.745833ms
├─ Completed: 395.089533ms
├─ Workers:   0=22 1=11 2=20 3=23 4=14 5=10
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      721.225µs
├─ Worst:     3.587267ms
├─ Completed: 15.249313ms
├─ Workers:   0=24 1=12 2=14 3=22 4=10 5=18
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      622.357µs
├─ Worst:     5.254555ms
├─ Completed: 15.849938ms
├─ Workers:   0=15 1=47 2=4 3=5 4=4 5=25
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      12.895741ms
├─ Worst:     125.376341ms
├─ Completed: 563.119359ms
├─ Workers:   0=12 1=5 2=29 3=14 4=34 5=6
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      577.649µs
├─ Worst:     3.526385ms
├─ Completed: 17.26145ms
├─ Workers:   0=22 1=29 2=11 3=10 5=28
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      550.518µs
├─ Worst:     4.667782ms
├─ Completed: 18.560805ms
├─ Workers:   0=22 1=13 2=20 3=20 4=9 5=16
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.138908ms
├─ Worst:     81.489222ms
├─ Completed: 379.36792ms
├─ Workers:   0=21 1=14 2=20 3=14 4=15 5=16
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      9.188876ms
├─ Worst:     80.978745ms
├─ Completed: 271.179167ms
├─ Workers:   0=14 1=19 2=20 3=15 4=17 5=15
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      744.049µs
├─ Worst:     3.719697ms
├─ Completed: 15.864099ms
├─ Workers:   0=24 1=14 2=19 3=14 4=10 5=19
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      63.621901ms
├─ Worst:     376.10446ms
├─ Completed: 1.94122003s
├─ Workers:   0=13 1=1 2=8 3=25 4=29 5=24
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      699.493µs
├─ Worst:     5.494597ms
├─ Completed: 18.745814ms
├─ Workers:   0=20 1=7 2=17 3=8 4=28 5=20
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      25.774058ms
├─ Worst:     136.119455ms
├─ Completed: 661.949852ms
├─ Workers:   0=17 1=11 2=14 3=21 4=19 5=18
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      802.918µs
├─ Worst:     3.454968ms
├─ Completed: 16.571933ms
├─ Workers:   0=17 1=10 2=24 3=17 4=18 5=14
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      37.858289ms
├─ Worst:     199.857642ms
├─ Completed: 1.00085235s
├─ Workers:   0=24 1=13 2=20 3=21 4=13 5=9
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      684.45µs
├─ Worst:     3.563822ms
├─ Completed: 17.651788ms
├─ Workers:   0=20 1=21 2=9 3=21 4=10 5=19
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      33.257227ms
├─ Worst:     338.369156ms
├─ Completed: 1.431489286s
├─ Workers:   0=11 1=36 2=8 3=9 4=12 5=24
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.117631ms
├─ Worst:     12.685225ms
├─ Completed: 53.861105ms
├─ Workers:   0=26 2=31 3=15 4=22 5=6
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      41.16894ms
├─ Worst:     379.324915ms
├─ Completed: 1.645355454s
├─ Workers:   0=19 1=30 2=13 3=12 4=2 5=24
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      956.509µs
├─ Worst:     6.758468ms
├─ Completed: 31.348494ms
├─ Workers:   0=17 1=16 2=18 3=15 4=12 5=22
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      404.238µs
├─ Worst:     4.300279ms
├─ Completed: 687.683477ms
├─ Workers:   0=181 1=142 2=164 3=161 4=180 5=172
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      31.215475ms
├─ Worst:     262.513348ms
├─ Completed: 263.85663ms
├─ Workers:   0=190 1=128 2=176 3=165 4=165 5=176
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      47.569761ms
├─ Worst:     98.759626ms
├─ Completed: 101.222011ms
├─ Workers:   0=163 1=166 2=157 3=170 4=173 5=171
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      27.808349ms
├─ Worst:     82.950782ms
├─ Completed: 84.276838ms
├─ Workers:   0=153 1=162 2=159 3=175 4=177 5=174
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.360267ms
├─ Worst:     10.028809ms
├─ Completed: 49.090949ms
├─ Workers:   0=12 1=13 2=19 3=17 4=21 5=18
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.09618ms
├─ Worst:     7.000743ms
├─ Completed: 26.406259ms
├─ Workers:   0=18 1=13 2=31 3=8 4=3 5=27
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.890064ms
├─ Worst:     10.798387ms
├─ Completed: 49.445171ms
├─ Workers:   0=48 1=9 2=12 3=9 4=9 5=13
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.314548ms
├─ Worst:     7.555998ms
├─ Completed: 30.124021ms
├─ Workers:   0=12 1=19 2=19 3=13 4=18 5=19
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.549391ms
├─ Worst:     8.950657ms
├─ Completed: 37.554011ms
├─ Workers:   0=14 1=20 2=18 3=10 4=19 5=19
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      26.032687ms
├─ Worst:     114.452586ms
├─ Completed: 692.764343ms
├─ Workers:   0=11 1=20 2=19 3=22 4=13 5=15
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      705.472µs
├─ Worst:     3.275047ms
├─ Completed: 16.020072ms
├─ Workers:   0=10 1=29 2=14 3=19 4=7 5=21
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      807.315µs
├─ Worst:     3.747199ms
├─ Completed: 19.429943ms
├─ Workers:   0=10 1=23 2=21 3=15 4=13 5=18
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      25.013884ms
├─ Worst:     139.457917ms
├─ Completed: 704.993153ms
├─ Workers:   0=7 1=21 2=19 3=20 4=15 5=18
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      671.67µs
├─ Worst:     3.74896ms
├─ Completed: 16.441386ms
├─ Workers:   0=5 1=18 2=19 3=19 4=20 5=19
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      717.379µs
├─ Worst:     4.844258ms
├─ Completed: 15.803397ms
├─ Workers:   0=10 1=1 2=12 3=27 4=25 5=25
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      27.050288ms
├─ Worst:     228.499363ms
├─ Completed: 1.017151202s
├─ Workers:   0=27 1=2 2=8 3=21 4=31 5=11
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      21.353167ms
├─ Worst:     236.959143ms
├─ Completed: 1.176211414s
├─ Workers:   0=56 1=3 2=7 3=7 4=17 5=10
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.181647ms
├─ Worst:     4.460962ms
├─ Completed: 26.538788ms
├─ Workers:   0=13 1=21 2=19 3=17 4=15 5=15
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      138.563903ms
├─ Worst:     1.438439102s
├─ Completed: 6.366973268s
├─ Workers:   0=39 1=3 2=28 3=3 4=2 5=25
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      688.266µs
├─ Worst:     3.500927ms
├─ Completed: 17.630004ms
├─ Workers:   0=26 1=16 2=16 3=12 4=14 5=16
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      53.453302ms
├─ Worst:     285.889349ms
├─ Completed: 1.352572173s
├─ Workers:   0=13 1=21 2=19 3=9 4=19 5=19
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      966.464µs
├─ Worst:     3.573066ms
├─ Completed: 16.579294ms
├─ Workers:   0=13 1=17 2=17 3=17 4=18 5=18
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      74.302722ms
├─ Worst:     414.372053ms
├─ Completed: 1.95557021s
├─ Workers:   0=12 1=25 2=17 3=22 4=8 5=16
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.310752ms
├─ Worst:     5.895571ms
├─ Completed: 35.304797ms
├─ Workers:   0=9 1=28 2=17 3=17 4=10 5=19
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      67.061997ms
├─ Worst:     344.092618ms
├─ Completed: 1.652076796s
├─ Workers:   0=8 1=19 2=20 3=19 4=14 5=20
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.154808ms
├─ Worst:     6.916185ms
├─ Completed: 32.114418ms
├─ Workers:   0=7 1=25 2=18 3=17 4=16 5=17
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      80.860667ms
├─ Worst:     352.425775ms
├─ Completed: 2.121468708s
├─ Workers:   0=4 1=7 2=23 3=21 4=22 5=23
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      779.774µs
├─ Worst:     5.60242ms
├─ Completed: 23.501539ms
├─ Workers:   0=17 1=3 2=9 3=28 4=24 5=19
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      27.368867ms
├─ Worst:     1.44471833s
├─ Completed: 1.445902151s
├─ Workers:   0=156 1=51 2=78 3=58 4=79 5=78
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      27.310269ms
├─ Worst:     1.205284364s
├─ Completed: 1.20699006s
├─ Workers:   0=55 1=110 2=89 3=84 4=67 5=95
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      8.346568ms
├─ Worst:     256.6584ms
├─ Completed: 1.149455918s
├─ Workers:   0=56 1=78 2=76 3=93 4=115 5=82
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      8.162361ms
├─ Worst:     425.992478ms
├─ Completed: 1.280473488s
├─ Workers:   0=156 1=32 2=102 3=56 4=53 5=101
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      8.30785ms
├─ Worst:     17.323243ms
├─ Completed: 5.217593616s
├─ Workers:   0=48 1=109 2=80 3=93 4=89 5=81
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      8.076581ms
├─ Worst:     13.205898ms
├─ Completed: 5.002659412s
├─ Workers:   0=116 1=51 2=81 3=77 4=83 5=92
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      801.466µs
├─ Worst:     5.658943ms
├─ Completed: 23.060504ms
├─ Workers:   0=23 1=13 2=23 3=13 4=13 5=15
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      790.21µs
├─ Worst:     4.171746ms
├─ Completed: 22.514224ms
├─ Workers:   0=23 1=13 2=20 3=15 4=14 5=15
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      671.95µs
├─ Worst:     11.21261ms
├─ Completed: 27.046683ms
├─ Workers:   0=30 1=8 2=17 3=8 4=8 5=29
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      695.276µs
├─ Worst:     5.305873ms
├─ Completed: 21.285154ms
├─ Workers:   0=13 1=13 2=23 3=14 4=14 5=23
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      692.953µs
├─ Worst:     5.878704ms
├─ Completed: 20.196797ms
├─ Workers:   0=5 1=41 3=31 4=15 5=8
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      585.871µs
├─ Worst:     3.819346ms
├─ Completed: 20.138328ms
├─ Workers:   0=7 1=32 2=19 3=12 4=18 5=12
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      549.958µs
├─ Worst:     5.773997ms
├─ Completed: 20.41172ms
├─ Workers:   0=8 1=11 2=20 3=17 4=26 5=18
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      709.748µs
├─ Worst:     5.653987ms
├─ Completed: 19.779649ms
├─ Workers:   0=19 1=12 2=13 3=22 4=17 5=17
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      578.751µs
├─ Worst:     5.59675ms
├─ Completed: 19.344285ms
├─ Workers:   0=12 1=17 2=14 3=21 4=14 5=22
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      416.677µs
├─ Worst:     5.207575ms
├─ Completed: 18.859815ms
├─ Workers:   0=10 1=24 2=10 3=21 4=22 5=13
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      48.140969ms
├─ Worst:     2.625246377s
├─ Completed: 6.251539416s
├─ Workers:   0=20 2=11 3=19 4=29 5=21
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      19.253948ms
├─ Worst:     7.051879893s
├─ Completed: 14.010580033s
├─ Workers:   0=32 2=30 3=4 4=9 5=25
└─ Errors:    0
```

---------------------------------------------------
Completed!
