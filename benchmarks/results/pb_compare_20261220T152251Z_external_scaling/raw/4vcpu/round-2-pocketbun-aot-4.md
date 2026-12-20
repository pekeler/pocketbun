# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-4vcpu-pocketbun-aot-4
- timestamp: 2026-12-20T14:14:04.649Z
- tests: create,auth,search,custom,delete
- benchmark source: 76f31672094d015f272fbbcf6b5fe3551299f92b
- server mode: aot
- server workers: 4
- load generator: http://load-generator:19102
- benchmark target host: application-host
- warmup request target/cap: 1000
## Creating organizations (100)
#### Creating 50 organizations [reqs:50, conc:10, rule:`""`]
```
┌─ Best:      886.095µs
├─ Worst:     8.662326ms
├─ Completed: 13.870331ms
├─ Workers:   0=13 1=10 2=18 3=9
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      1.979111ms
├─ Worst:     5.553585ms
├─ Completed: 20.599887ms
├─ Workers:   2=50
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      808.599µs
├─ Worst:     4.313077ms
├─ Completed: 8.220512ms
├─ Workers:   0=3 1=7 2=11 3=4
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      981.629µs
├─ Worst:     3.798151ms
├─ Completed: 8.477838ms
├─ Workers:   0=6 1=6 2=7 3=6
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      105.922786ms
├─ Worst:     2.828105005s
├─ Completed: 4.297908068s
├─ Workers:   0=50 1=53 2=100 3=47
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      204.298855ms
├─ Worst:     1.898261497s
├─ Completed: 4.078745243s
├─ Workers:   0=78 1=68 2=23 3=81
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      6.420731ms
├─ Worst:     333.966336ms
├─ Completed: 463.071096ms
├─ Workers:   0=1420 1=902 2=1308 3=1370
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      5.860897ms
├─ Worst:     469.423744ms
├─ Completed: 578.874595ms
├─ Workers:   0=1385 1=979 2=1277 3=1359
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      7.127695ms
├─ Worst:     457.284181ms
├─ Completed: 1.123918295s
├─ Workers:   0=3570 1=3228 2=2488 3=3214
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      604.351µs
├─ Worst:     652.617263ms
├─ Completed: 1.337167111s
├─ Workers:   0=3512 1=3563 2=2304 3=3121
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      7.050619ms
├─ Worst:     513.729025ms
├─ Completed: 1.979156897s
├─ Workers:   0=6999 1=6346 2=5382 3=6273
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.453259ms
├─ Worst:     744.679964ms
├─ Completed: 3.04874235s
├─ Workers:   0=6886 1=4666 2=7057 3=6391
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      1.528962ms
├─ Worst:     599.295223ms
├─ Completed: 4.083411782s
├─ Workers:   0=9049 1=14186 2=14392 3=12373
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.755255ms
├─ Worst:     815.696606ms
├─ Completed: 5.466652468s
├─ Workers:   0=9173 1=14188 2=13931 3=12708
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      243.977187ms
├─ Worst:     4.024931322s
├─ Completed: 4.025158964s
├─ Workers:   0=35 1=67 2=84 3=64
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      63.733082ms
├─ Worst:     401.030284ms
├─ Completed: 4.064006705s
├─ Workers:   0=38 1=78 2=66 3=68
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      43.30194ms
├─ Worst:     92.335001ms
├─ Completed: 94.302835ms
├─ Workers:   0=279 1=233 2=258 3=230
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.498878ms
├─ Worst:     29.402486ms
├─ Completed: 91.151189ms
├─ Workers:   0=226 1=298 2=188 3=288
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/luhjzz8041egru4`]
```
┌─ Best:      993.927µs
├─ Worst:     31.807096ms
├─ Completed: 95.442392ms
├─ Workers:   0=242 1=233 2=292 3=233
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/luhjzz8041egru4`]
```
┌─ Best:      30.175969ms
├─ Worst:     88.625024ms
├─ Completed: 90.724065ms
├─ Workers:   0=245 1=233 2=313 3=209
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      557.089µs
├─ Worst:     3.012247ms
├─ Completed: 1.095539032s
├─ Workers:   0=286 1=284 2=147 3=283
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.132203ms
├─ Worst:     146.750849ms
├─ Completed: 149.305558ms
├─ Workers:   0=236 1=245 2=291 3=228
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      32.869196ms
├─ Worst:     128.526621ms
├─ Completed: 131.249752ms
├─ Workers:   0=191 1=279 2=269 3=261
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      37.026998ms
├─ Worst:     144.757798ms
├─ Completed: 147.227969ms
├─ Workers:   0=197 1=274 2=269 3=260
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.509152ms
├─ Worst:     8.118167ms
├─ Completed: 45.137924ms
├─ Workers:   0=27 1=16 2=28 3=29
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.397665ms
├─ Worst:     11.21459ms
├─ Completed: 58.71887ms
├─ Workers:   0=25 1=26 2=34 3=15
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.596464ms
├─ Worst:     14.36722ms
├─ Completed: 84.103303ms
├─ Workers:   0=39 1=7 2=24 3=30
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.58699ms
├─ Worst:     16.929238ms
├─ Completed: 85.841641ms
├─ Workers:   0=33 1=19 2=26 3=22
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.229721ms
├─ Worst:     9.451315ms
├─ Completed: 42.550248ms
├─ Workers:   0=26 1=20 2=24 3=30
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.644674ms
├─ Worst:     41.1718ms
├─ Completed: 135.923061ms
├─ Workers:   0=26 1=17 2=30 3=27
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      882.329µs
├─ Worst:     7.886248ms
├─ Completed: 31.535667ms
├─ Workers:   0=30 1=14 2=31 3=25
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      893.606µs
├─ Worst:     7.727438ms
├─ Completed: 29.099799ms
├─ Workers:   0=29 1=19 2=26 3=26
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.8017ms
├─ Worst:     26.250987ms
├─ Completed: 99.382967ms
├─ Workers:   0=28 1=16 2=31 3=25
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.219006ms
├─ Worst:     6.369063ms
├─ Completed: 34.372161ms
├─ Workers:   0=29 1=18 2=29 3=24
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.194468ms
├─ Worst:     5.824352ms
├─ Completed: 30.838527ms
├─ Workers:   0=25 1=17 2=30 3=28
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      4.029479ms
├─ Worst:     46.937818ms
├─ Completed: 145.865898ms
├─ Workers:   1=45 2=34 3=21
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.981305ms
├─ Worst:     41.296159ms
├─ Completed: 162.895626ms
├─ Workers:   0=5 1=85 2=5 3=5
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.090792ms
├─ Worst:     10.412503ms
├─ Completed: 32.568473ms
├─ Workers:   0=26 1=17 2=28 3=29
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      12.562822ms
├─ Worst:     111.952807ms
├─ Completed: 636.748842ms
├─ Workers:   0=27 1=24 2=39 3=10
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.176251ms
├─ Worst:     12.240806ms
├─ Completed: 44.164388ms
├─ Workers:   0=33 1=12 2=20 3=35
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      5.462117ms
├─ Worst:     60.039208ms
├─ Completed: 281.27889ms
├─ Workers:   0=37 1=18 2=24 3=21
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.051183ms
├─ Worst:     10.847529ms
├─ Completed: 35.251374ms
├─ Workers:   0=26 1=20 2=24 3=30
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      8.748466ms
├─ Worst:     76.036863ms
├─ Completed: 386.866661ms
├─ Workers:   0=25 1=17 2=31 3=27
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.307649ms
├─ Worst:     5.378612ms
├─ Completed: 32.322252ms
├─ Workers:   0=30 1=14 2=31 3=25
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      6.87191ms
├─ Worst:     42.503346ms
├─ Completed: 216.129475ms
├─ Workers:   0=30 1=19 2=25 3=26
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.901615ms
├─ Worst:     13.797962ms
├─ Completed: 74.445416ms
├─ Workers:   0=28 1=15 2=31 3=26
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      12.420637ms
├─ Worst:     70.857813ms
├─ Completed: 365.681764ms
├─ Workers:   0=30 1=18 2=29 3=23
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.960843ms
├─ Worst:     11.049433ms
├─ Completed: 54.829983ms
├─ Workers:   0=20 1=17 2=32 3=31
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      797.16µs
├─ Worst:     11.688143ms
├─ Completed: 1.1891864s
├─ Workers:   0=244 1=272 2=258 3=226
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.283571ms
├─ Worst:     151.321313ms
├─ Completed: 153.412683ms
├─ Workers:   0=235 1=271 2=265 3=229
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      29.966373ms
├─ Worst:     148.027492ms
├─ Completed: 150.53592ms
├─ Workers:   0=272 1=157 2=287 3=284
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.495859ms
├─ Worst:     168.102608ms
├─ Completed: 169.343357ms
├─ Workers:   0=273 1=152 2=292 3=283
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.962596ms
├─ Worst:     8.205329ms
├─ Completed: 45.713271ms
├─ Workers:   0=29 1=16 2=35 3=20
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.082301ms
├─ Worst:     13.334033ms
├─ Completed: 61.42828ms
├─ Workers:   0=33 1=5 2=36 3=26
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.335442ms
├─ Worst:     11.498397ms
├─ Completed: 58.077604ms
├─ Workers:   0=19 1=35 2=24 3=22
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.629513ms
├─ Worst:     20.199324ms
├─ Completed: 74.382582ms
├─ Workers:   0=20 1=35 2=22 3=23
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.813802ms
├─ Worst:     11.976968ms
├─ Completed: 51.544534ms
├─ Workers:   0=18 1=34 2=24 3=24
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      8.315706ms
├─ Worst:     73.954867ms
├─ Completed: 329.706139ms
├─ Workers:   0=20 1=33 2=24 3=23
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      898.713µs
├─ Worst:     7.265633ms
├─ Completed: 33.269409ms
├─ Workers:   0=25 1=20 2=30 3=25
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      909.04µs
├─ Worst:     9.25574ms
├─ Completed: 37.118947ms
├─ Workers:   0=25 1=15 2=29 3=31
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      7.928451ms
├─ Worst:     71.819481ms
├─ Completed: 318.489234ms
├─ Workers:   0=27 1=11 2=31 3=31
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      906.074µs
├─ Worst:     10.386244ms
├─ Completed: 36.263469ms
├─ Workers:   0=27 1=16 2=29 3=28
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      842.91µs
├─ Worst:     10.242387ms
├─ Completed: 35.995926ms
├─ Workers:   0=24 1=16 2=30 3=30
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      8.103315ms
├─ Worst:     82.776165ms
├─ Completed: 345.345775ms
├─ Workers:   0=30 1=19 2=32 3=19
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      9.284484ms
├─ Worst:     69.390373ms
├─ Completed: 414.063275ms
├─ Workers:   0=25 1=65 2=5 3=5
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.369012ms
├─ Worst:     6.895676ms
├─ Completed: 37.939203ms
├─ Workers:   0=29 1=14 2=37 3=20
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      34.458792ms
├─ Worst:     335.935911ms
├─ Completed: 1.610204959s
├─ Workers:   0=31 1=10 2=34 3=25
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.086958ms
├─ Worst:     8.095974ms
├─ Completed: 39.905003ms
├─ Workers:   0=20 1=34 2=24 3=22
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      13.337058ms
├─ Worst:     177.187612ms
├─ Completed: 659.886502ms
├─ Workers:   0=19 1=35 2=23 3=23
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      873.426µs
├─ Worst:     9.793551ms
├─ Completed: 37.487031ms
├─ Workers:   0=19 1=34 2=23 3=24
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      19.886462ms
├─ Worst:     221.109385ms
├─ Completed: 980.880079ms
├─ Workers:   0=19 1=35 2=23 3=23
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.067518ms
├─ Worst:     9.842835ms
├─ Completed: 39.367985ms
├─ Workers:   0=29 1=17 2=30 3=24
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      16.43849ms
├─ Worst:     125.80378ms
├─ Completed: 664.113287ms
├─ Workers:   0=23 1=13 2=31 3=33
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.462913ms
├─ Worst:     21.355425ms
├─ Completed: 78.756199ms
├─ Workers:   0=27 1=14 2=29 3=30
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      20.089177ms
├─ Worst:     158.052421ms
├─ Completed: 810.293027ms
├─ Workers:   0=26 1=15 2=29 3=30
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.279607ms
├─ Worst:     14.773751ms
├─ Completed: 66.830358ms
├─ Workers:   0=24 1=16 2=31 3=29
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      772.714µs
├─ Worst:     4.866059ms
├─ Completed: 1.095439622s
├─ Workers:   0=244 1=276 2=263 3=217
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      34.194162ms
├─ Worst:     148.91557ms
├─ Completed: 151.568065ms
├─ Workers:   0=250 1=258 2=266 3=226
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      20.886819ms
├─ Worst:     139.313709ms
├─ Completed: 141.101311ms
├─ Workers:   0=255 1=265 2=285 3=195
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      36.216407ms
├─ Worst:     266.533711ms
├─ Completed: 266.708874ms
├─ Workers:   0=260 1=264 2=286 3=190
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.908434ms
├─ Worst:     28.034915ms
├─ Completed: 98.232152ms
├─ Workers:   0=30 1=29 2=25 3=16
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.534372ms
├─ Worst:     16.311017ms
├─ Completed: 81.370166ms
├─ Workers:   0=25 1=25 2=36 3=14
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.020647ms
├─ Worst:     16.648946ms
├─ Completed: 82.28241ms
├─ Workers:   0=20 1=19 2=11 3=50
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.361421ms
├─ Worst:     23.542709ms
├─ Completed: 89.722847ms
├─ Workers:   0=26 1=22 2=28 3=24
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.098575ms
├─ Worst:     18.084428ms
├─ Completed: 77.365534ms
├─ Workers:   0=30 1=35 2=19 3=16
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      17.935734ms
├─ Worst:     135.421836ms
├─ Completed: 737.982716ms
├─ Workers:   0=33 1=27 2=24 3=16
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.070552ms
├─ Worst:     12.16316ms
├─ Completed: 38.259975ms
├─ Workers:   0=24 1=24 2=31 3=21
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      968.519µs
├─ Worst:     9.595963ms
├─ Completed: 31.158471ms
├─ Workers:   0=30 1=25 2=25 3=20
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      17.910306ms
├─ Worst:     119.169459ms
├─ Completed: 703.229142ms
├─ Workers:   0=31 1=29 2=29 3=11
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.068669ms
├─ Worst:     9.688201ms
├─ Completed: 34.429025ms
├─ Workers:   0=29 1=26 2=27 3=18
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.16208ms
├─ Worst:     6.935988ms
├─ Completed: 32.465469ms
├─ Workers:   0=19 1=37 2=25 3=19
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      30.646578ms
├─ Worst:     187.910151ms
├─ Completed: 983.943363ms
├─ Workers:   1=1 2=53 3=46
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      12.737175ms
├─ Worst:     126.838329ms
├─ Completed: 602.703324ms
├─ Workers:   0=26 1=25 2=18 3=31
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.014358ms
├─ Worst:     12.010711ms
├─ Completed: 37.974065ms
├─ Workers:   0=29 1=26 2=26 3=19
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      76.646881ms
├─ Worst:     986.921808ms
├─ Completed: 3.595163245s
├─ Workers:   0=25 1=27 2=31 3=17
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.357235ms
├─ Worst:     8.89737ms
├─ Completed: 45.142401ms
├─ Workers:   0=22 1=18 2=16 3=44
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      32.94509ms
├─ Worst:     387.552644ms
├─ Completed: 1.38288425s
├─ Workers:   0=23 1=22 2=27 3=28
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      952.304µs
├─ Worst:     8.249175ms
├─ Completed: 37.080661ms
├─ Workers:   0=31 1=37 2=18 3=14
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      63.505981ms
├─ Worst:     357.992893ms
├─ Completed: 1.79804855s
├─ Workers:   0=31 1=24 2=26 3=19
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.169571ms
├─ Worst:     9.483313ms
├─ Completed: 36.809239ms
├─ Workers:   0=25 1=26 2=29 3=20
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      43.993391ms
├─ Worst:     376.987591ms
├─ Completed: 1.685027063s
├─ Workers:   0=31 1=25 2=26 3=18
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.870357ms
├─ Worst:     17.570574ms
├─ Completed: 71.579129ms
├─ Workers:   0=31 1=27 2=30 3=12
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      68.074541ms
├─ Worst:     362.620003ms
├─ Completed: 1.951527755s
├─ Workers:   0=28 1=28 2=25 3=19
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.910283ms
├─ Worst:     39.127232ms
├─ Completed: 99.336156ms
├─ Workers:   0=15 1=33 2=30 3=22
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      871.153µs
├─ Worst:     7.806648ms
├─ Completed: 1.170281956s
├─ Workers:   0=248 1=235 2=267 3=250
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      21.116415ms
├─ Worst:     152.483614ms
├─ Completed: 153.726666ms
├─ Workers:   0=234 1=247 2=268 3=251
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      49.42317ms
├─ Worst:     125.692082ms
├─ Completed: 128.062973ms
├─ Workers:   0=295 1=297 2=255 3=153
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      51.385214ms
├─ Worst:     178.018584ms
├─ Completed: 180.47344ms
├─ Workers:   0=295 1=292 2=254 3=159
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.592228ms
├─ Worst:     16.302564ms
├─ Completed: 53.447471ms
├─ Workers:   0=22 1=24 2=29 3=25
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.270523ms
├─ Worst:     15.983393ms
├─ Completed: 68.356184ms
├─ Workers:   0=8 1=4 2=39 3=49
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.746171ms
├─ Worst:     21.53862ms
├─ Completed: 86.373962ms
├─ Workers:   0=9 1=8 2=26 3=57
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.827923ms
├─ Worst:     24.72553ms
├─ Completed: 77.430492ms
├─ Workers:   0=25 1=17 2=28 3=30
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      2.044619ms
├─ Worst:     23.165982ms
├─ Completed: 83.298602ms
├─ Workers:   0=28 1=20 2=22 3=30
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      31.342876ms
├─ Worst:     337.618615ms
├─ Completed: 1.528677285s
├─ Workers:   0=26 1=13 2=19 3=42
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      944.593µs
├─ Worst:     9.471746ms
├─ Completed: 37.602515ms
├─ Workers:   0=30 1=16 2=25 3=29
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      906.374µs
├─ Worst:     9.315191ms
├─ Completed: 36.474256ms
├─ Workers:   0=26 1=17 2=27 3=30
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      29.481785ms
├─ Worst:     320.801635ms
├─ Completed: 1.600683528s
├─ Workers:   0=27 1=20 2=43 3=10
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.465337ms
├─ Worst:     8.229404ms
├─ Completed: 36.422137ms
├─ Workers:   0=31 1=21 2=48
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.111915ms
├─ Worst:     8.555366ms
├─ Completed: 43.169551ms
├─ Workers:   0=32 1=27 2=41
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      61.840502ms
├─ Worst:     249.696071ms
├─ Completed: 1.700905037s
├─ Workers:   0=47 1=53
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      27.520559ms
├─ Worst:     362.452369ms
├─ Completed: 2.216077407s
├─ Workers:   0=11 1=78 2=6 3=5
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      913.565µs
├─ Worst:     15.770322ms
├─ Completed: 50.508272ms
├─ Workers:   0=17 1=26 2=30 3=27
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      157.665609ms
├─ Worst:     1.730860705s
├─ Completed: 8.560149934s
├─ Workers:   0=9 1=3 2=39 3=49
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.406939ms
├─ Worst:     8.147371ms
├─ Completed: 44.273563ms
├─ Workers:   0=13 1=10 2=23 3=54
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      90.979479ms
├─ Worst:     476.211628ms
├─ Completed: 2.662313378s
├─ Workers:   0=24 1=18 2=28 3=30
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.081019ms
├─ Worst:     8.182304ms
├─ Completed: 32.58595ms
├─ Workers:   0=28 1=20 2=22 3=30
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      87.048719ms
├─ Worst:     990.063711ms
├─ Completed: 4.404853274s
├─ Workers:   0=24 1=13 2=20 3=43
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.297424ms
├─ Worst:     10.817934ms
├─ Completed: 43.559528ms
├─ Workers:   0=34 1=15 2=24 3=27
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      80.467888ms
├─ Worst:     638.69918ms
├─ Completed: 3.182781963s
├─ Workers:   0=24 1=18 2=27 3=31
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.980193ms
├─ Worst:     19.829607ms
├─ Completed: 71.396575ms
├─ Workers:   0=29 1=20 2=45 3=6
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      95.834181ms
├─ Worst:     895.967856ms
├─ Completed: 4.930637847s
├─ Workers:   0=31 1=21 2=48
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.782165ms
├─ Worst:     19.288202ms
├─ Completed: 86.390758ms
├─ Workers:   0=34 1=31 2=35
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      58.908646ms
├─ Worst:     2.087656876s
├─ Completed: 2.089175582s
├─ Workers:   0=93 1=166 2=102 3=139
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      45.531898ms
├─ Worst:     2.249347977s
├─ Completed: 2.250655356s
├─ Workers:   0=133 1=84 2=122 3=161
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      10.513715ms
├─ Worst:     734.175402ms
├─ Completed: 2.407888324s
├─ Workers:   0=146 1=122 2=177 3=55
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      14.386378ms
├─ Worst:     570.296555ms
├─ Completed: 2.106200535s
├─ Workers:   0=93 1=166 2=103 3=138
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      8.732102ms
├─ Worst:     28.637233ms
├─ Completed: 10.28225393s
├─ Workers:   0=158 1=86 2=145 3=111
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      8.15286ms
├─ Worst:     27.351996ms
├─ Completed: 10.470441882s
├─ Workers:   0=104 1=131 2=147 3=118
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      763.27µs
├─ Worst:     9.35548ms
├─ Completed: 25.720208ms
├─ Workers:   0=20 1=30 2=20 3=30
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      1.090022ms
├─ Worst:     8.734465ms
├─ Completed: 28.221446ms
├─ Workers:   0=25 1=25 2=25 3=25
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      837.281µs
├─ Worst:     6.596605ms
├─ Completed: 35.324614ms
├─ Workers:   0=14 1=50 2=14 3=22
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      901.287µs
├─ Worst:     12.059133ms
├─ Completed: 37.762697ms
├─ Workers:   0=26 1=26 2=25 3=23
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      879.996µs
├─ Worst:     6.866561ms
├─ Completed: 34.983801ms
├─ Workers:   0=32 2=38 3=30
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      961.528µs
├─ Worst:     9.919942ms
├─ Completed: 44.148394ms
├─ Workers:   0=25 1=13 2=8 3=54
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      852.324µs
├─ Worst:     7.270391ms
├─ Completed: 36.259773ms
├─ Workers:   0=42 1=24 2=34
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      829.75µs
├─ Worst:     9.402311ms
├─ Completed: 41.202046ms
├─ Workers:   0=36 1=23 2=41
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      893.977µs
├─ Worst:     11.805572ms
├─ Completed: 35.646518ms
├─ Workers:   0=26 1=26 2=26 3=22
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      797.721µs
├─ Worst:     9.795404ms
├─ Completed: 38.24275ms
├─ Workers:   0=26 1=25 2=25 3=24
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      61.245956ms
├─ Worst:     3.218941396s
├─ Completed: 7.864880873s
├─ Workers:   0=15 1=19 2=51 3=15
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      35.914452ms
├─ Worst:     4.979579029s
├─ Completed: 18.068091492s
├─ Workers:   0=25 1=25 2=25 3=25
└─ Errors:    0
```

---------------------------------------------------
Completed!
