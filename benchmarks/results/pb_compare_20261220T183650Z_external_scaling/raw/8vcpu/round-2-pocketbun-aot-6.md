# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-8vcpu-pocketbun-aot-6
- timestamp: 2026-12-20T17:48:09.649Z
- tests: create,auth,search,custom,delete
- benchmark source: 76f31672094d015f272fbbcf6b5fe3551299f92b
- server mode: aot
- server workers: 6
- load generator: http://load-generator:19100
- benchmark target host: application-host
- warmup request target/cap: 1000
## Creating organizations (100)
#### Creating 50 organizations [reqs:50, conc:10, rule:`""`]
```
┌─ Best:      455.245µs
├─ Worst:     4.023926ms
├─ Completed: 6.506175ms
├─ Workers:   0=7 1=9 2=11 3=9 4=4 5=10
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      465.17µs
├─ Worst:     3.08208ms
├─ Completed: 6.874259ms
├─ Workers:   0=9 1=9 2=7 3=9 4=8 5=8
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      524.619µs
├─ Worst:     5.932801ms
├─ Completed: 6.288957ms
├─ Workers:   0=4 1=5 2=5 3=4 4=3 5=4
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      569.057µs
├─ Worst:     2.525642ms
├─ Completed: 6.122036ms
├─ Workers:   0=5 1=4 2=4 3=5 4=3 5=4
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      103.868212ms
├─ Worst:     1.056756897s
├─ Completed: 1.956869571s
├─ Workers:   0=36 1=38 2=44 3=43 4=48 5=41
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      91.779685ms
├─ Worst:     1.901107876s
├─ Completed: 1.957530456s
├─ Workers:   0=33 1=30 2=44 3=39 4=30 5=74
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      8.407556ms
├─ Worst:     220.315452ms
├─ Completed: 359.813152ms
├─ Workers:   0=818 1=833 2=829 3=884 4=793 5=843
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      10.885557ms
├─ Worst:     249.365543ms
├─ Completed: 424.620421ms
├─ Workers:   0=834 1=772 2=847 3=888 4=812 5=847
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      7.411156ms
├─ Worst:     153.952811ms
├─ Completed: 887.380488ms
├─ Workers:   0=2055 1=2100 2=2059 3=2168 4=2050 5=2068
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      7.873593ms
├─ Worst:     260.445373ms
├─ Completed: 998.975944ms
├─ Workers:   0=2082 1=2158 2=2079 3=2202 4=1900 5=2079
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      9.092528ms
├─ Worst:     241.73159ms
├─ Completed: 1.866630045s
├─ Workers:   0=4056 1=4218 2=4156 3=4384 4=4021 5=4165
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      8.835771ms
├─ Worst:     236.469931ms
├─ Completed: 2.114762252s
├─ Workers:   0=4094 1=4202 2=4185 3=4402 4=3964 5=4153
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      3.014146ms
├─ Worst:     428.29281ms
├─ Completed: 3.483794676s
├─ Workers:   0=8250 1=8377 2=8420 3=8952 4=8073 5=7928
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      373.132µs
├─ Worst:     523.559123ms
├─ Completed: 3.708201147s
├─ Workers:   0=8868 1=8396 2=8824 3=8507 4=8220 5=7185
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      266.633529ms
├─ Worst:     1.942203903s
├─ Completed: 1.942757216s
├─ Workers:   0=36 1=45 2=47 3=46 4=31 5=45
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      60.964707ms
├─ Worst:     135.886872ms
├─ Completed: 2.068642704s
├─ Workers:   0=35 1=37 2=41 3=39 4=62 5=36
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      45.789552ms
├─ Worst:     64.366997ms
├─ Completed: 66.847422ms
├─ Workers:   0=169 1=174 2=166 3=179 4=144 5=168
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      3.263904ms
├─ Worst:     12.363612ms
├─ Completed: 86.547087ms
├─ Workers:   0=170 1=170 2=166 3=157 4=167 5=170
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/11jqd0evjgrxq4n`]
```
┌─ Best:      1.991297ms
├─ Worst:     26.997732ms
├─ Completed: 107.229613ms
├─ Workers:   0=158 1=174 2=164 3=179 4=165 5=160
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/11jqd0evjgrxq4n`]
```
┌─ Best:      34.370251ms
├─ Worst:     64.337052ms
├─ Completed: 66.663204ms
├─ Workers:   0=161 1=157 2=175 3=180 4=168 5=159
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      411.95µs
├─ Worst:     7.10776ms
├─ Completed: 676.096002ms
├─ Workers:   0=160 1=164 2=160 3=182 4=160 5=174
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      21.684153ms
├─ Worst:     253.070171ms
├─ Completed: 254.254484ms
├─ Workers:   0=162 1=179 2=166 3=171 4=150 5=172
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      36.773388ms
├─ Worst:     265.722978ms
├─ Completed: 268.183612ms
├─ Workers:   0=163 1=178 2=158 3=179 4=163 5=159
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.488998ms
├─ Worst:     266.511085ms
├─ Completed: 269.008914ms
├─ Workers:   0=161 1=179 2=159 3=179 4=160 5=162
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.020125ms
├─ Worst:     10.16256ms
├─ Completed: 37.518971ms
├─ Workers:   0=7 1=17 2=30 3=17 4=17 5=12
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      861.516µs
├─ Worst:     5.906201ms
├─ Completed: 22.176934ms
├─ Workers:   0=19 1=10 2=14 3=16 4=18 5=23
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.045223ms
├─ Worst:     6.340284ms
├─ Completed: 25.96091ms
├─ Workers:   0=24 1=14 2=16 3=13 4=14 5=19
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.024332ms
├─ Worst:     5.425237ms
├─ Completed: 24.296617ms
├─ Workers:   0=18 1=12 2=15 3=17 4=17 5=21
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.30907ms
├─ Worst:     4.628668ms
├─ Completed: 27.486278ms
├─ Workers:   0=17 1=7 2=15 3=21 4=18 5=22
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.445636ms
├─ Worst:     15.074402ms
├─ Completed: 47.437912ms
├─ Workers:   0=17 1=14 2=16 3=16 4=18 5=19
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      641.165µs
├─ Worst:     2.930042ms
├─ Completed: 11.696467ms
├─ Workers:   0=20 1=4 2=12 3=15 4=26 5=23
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      673.424µs
├─ Worst:     3.332998ms
├─ Completed: 16.430394ms
├─ Workers:   0=19 1=2 2=19 3=17 4=22 5=21
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.438856ms
├─ Worst:     17.293354ms
├─ Completed: 50.571559ms
├─ Workers:   0=24 1=4 2=26 3=26 4=8 5=12
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      550.298µs
├─ Worst:     2.780156ms
├─ Completed: 11.82433ms
├─ Workers:   0=9 1=34 2=20 3=30 4=2 5=5
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      963.932µs
├─ Worst:     4.306433ms
├─ Completed: 20.239949ms
├─ Workers:   0=12 1=51 2=6 3=13 4=12 5=6
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.435591ms
├─ Worst:     21.228778ms
├─ Completed: 88.460528ms
├─ Workers:   0=11 1=35 2=8 3=12 4=20 5=14
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.470343ms
├─ Worst:     27.378496ms
├─ Completed: 93.944823ms
├─ Workers:   0=7 1=14 2=33 3=12 4=19 5=15
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      817.23µs
├─ Worst:     3.475582ms
├─ Completed: 16.146137ms
├─ Workers:   0=17 1=15 2=16 3=17 4=17 5=18
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      9.73767ms
├─ Worst:     108.988341ms
├─ Completed: 336.421757ms
├─ Workers:   0=24 1=9 2=14 3=16 4=13 5=24
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      742.639µs
├─ Worst:     4.094624ms
├─ Completed: 17.972386ms
├─ Workers:   0=19 1=16 2=15 3=16 4=17 5=17
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      3.921945ms
├─ Worst:     25.923636ms
├─ Completed: 117.335667ms
├─ Workers:   0=17 1=7 2=16 3=21 4=17 5=22
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      746.495µs
├─ Worst:     3.913302ms
├─ Completed: 17.004712ms
├─ Workers:   0=18 1=13 2=14 3=16 4=16 5=23
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      5.949127ms
├─ Worst:     48.683148ms
├─ Completed: 204.750165ms
├─ Workers:   0=16 1=6 2=15 3=19 4=24 5=20
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      605.271µs
├─ Worst:     3.609444ms
├─ Completed: 17.167538ms
├─ Workers:   0=20 1=2 2=16 3=14 4=26 5=22
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      4.529891ms
├─ Worst:     34.549549ms
├─ Completed: 154.569702ms
├─ Workers:   0=22 1=1 2=24 3=23 4=13 5=17
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      990.331µs
├─ Worst:     5.922588ms
├─ Completed: 30.812112ms
├─ Workers:   0=16 1=20 2=26 3=35 4=1 5=2
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      6.03117ms
├─ Worst:     55.985973ms
├─ Completed: 375.877357ms
├─ Workers:   0=12 1=55 2=6 3=6 4=12 5=9
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      894.627µs
├─ Worst:     4.652685ms
├─ Completed: 23.9837ms
├─ Workers:   0=11 1=46 2=3 3=19 4=10 5=11
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      426.051µs
├─ Worst:     5.52619ms
├─ Completed: 636.201264ms
├─ Workers:   0=175 1=93 2=192 3=184 4=174 5=182
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.079494ms
├─ Worst:     266.888651ms
├─ Completed: 268.271745ms
├─ Workers:   0=155 1=197 2=146 3=154 4=172 5=176
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      33.349402ms
├─ Worst:     260.405922ms
├─ Completed: 262.080513ms
├─ Workers:   0=171 1=172 2=134 3=185 4=157 5=181
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      36.604243ms
├─ Worst:     269.388345ms
├─ Completed: 272.733331ms
├─ Workers:   0=161 1=180 2=119 3=187 4=174 5=179
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.429953ms
├─ Worst:     8.383653ms
├─ Completed: 44.902196ms
├─ Workers:   0=18 1=17 2=14 3=20 4=22 5=9
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.112976ms
├─ Worst:     7.296125ms
├─ Completed: 41.432161ms
├─ Workers:   0=20 1=9 2=48 3=8 5=15
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      885.913µs
├─ Worst:     6.786769ms
├─ Completed: 25.207312ms
├─ Workers:   0=15 1=12 2=32 3=16 4=15 5=10
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.017843ms
├─ Worst:     5.667353ms
├─ Completed: 27.018399ms
├─ Workers:   0=19 1=13 2=12 3=20 4=24 5=12
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      695.638µs
├─ Worst:     4.586086ms
├─ Completed: 17.742242ms
├─ Workers:   0=19 1=9 2=16 3=18 4=24 5=14
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.583229ms
├─ Worst:     29.437151ms
├─ Completed: 106.540689ms
├─ Workers:   0=17 1=14 2=14 3=16 4=28 5=11
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.212716ms
├─ Worst:     5.99087ms
├─ Completed: 35.516874ms
├─ Workers:   0=18 1=17 2=16 3=18 4=17 5=14
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.298394ms
├─ Worst:     5.747473ms
├─ Completed: 34.665842ms
├─ Workers:   0=20 1=18 2=17 3=19 4=9 5=17
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.462808ms
├─ Worst:     34.092009ms
├─ Completed: 119.008001ms
├─ Workers:   0=18 1=19 2=3 3=26 4=5 5=29
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.442743ms
├─ Worst:     6.613497ms
├─ Completed: 39.590399ms
├─ Workers:   0=6 1=36 2=3 3=22 4=7 5=26
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      996.16µs
├─ Worst:     6.335498ms
├─ Completed: 38.302218ms
├─ Workers:   0=12 1=28 2=5 3=16 4=17 5=22
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      4.312854ms
├─ Worst:     54.217931ms
├─ Completed: 211.399806ms
├─ Workers:   0=15 1=14 2=14 3=13 4=22 5=22
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      2.556509ms
├─ Worst:     52.487084ms
├─ Completed: 149.296181ms
├─ Workers:   0=15 1=12 2=19 3=20 4=25 5=9
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.35423ms
├─ Worst:     5.32045ms
├─ Completed: 36.077748ms
├─ Workers:   0=25 1=14 2=30 3=11 4=3 5=17
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      30.761856ms
├─ Worst:     313.626231ms
├─ Completed: 1.549500161s
├─ Workers:   0=11 1=9 2=50 3=11 4=13 5=6
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.144853ms
├─ Worst:     7.931672ms
├─ Completed: 33.968242ms
├─ Workers:   0=18 1=16 2=13 3=19 4=19 5=15
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      8.061267ms
├─ Worst:     78.221821ms
├─ Completed: 327.654943ms
├─ Workers:   0=19 1=7 2=15 3=20 4=27 5=12
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.86635ms
├─ Worst:     4.905767ms
├─ Completed: 29.457092ms
├─ Workers:   0=19 1=15 2=17 3=16 4=22 5=11
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      15.046243ms
├─ Worst:     136.686748ms
├─ Completed: 495.435704ms
├─ Workers:   0=17 1=14 2=13 3=17 4=25 5=14
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.13608ms
├─ Worst:     4.827139ms
├─ Completed: 25.785342ms
├─ Workers:   0=18 1=20 2=17 3=21 4=8 5=16
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      8.896495ms
├─ Worst:     94.655485ms
├─ Completed: 375.16213ms
├─ Workers:   0=24 1=17 2=7 3=19 4=8 5=25
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.250864ms
├─ Worst:     6.644784ms
├─ Completed: 33.649433ms
├─ Workers:   0=4 1=30 2=2 3=26 4=5 5=33
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      11.855749ms
├─ Worst:     121.320463ms
├─ Completed: 501.327456ms
├─ Workers:   0=9 1=32 2=5 3=14 4=18 5=22
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.301349ms
├─ Worst:     6.382269ms
├─ Completed: 35.93921ms
├─ Workers:   0=9 1=18 2=13 3=17 4=20 5=23
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      455.025µs
├─ Worst:     4.05816ms
├─ Completed: 675.639583ms
├─ Workers:   0=177 1=148 2=184 3=183 4=153 5=155
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      39.968276ms
├─ Worst:     262.802099ms
├─ Completed: 263.919502ms
├─ Workers:   0=166 1=158 2=187 3=162 4=186 5=141
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      39.412951ms
├─ Worst:     251.896469ms
├─ Completed: 253.152521ms
├─ Workers:   0=157 1=180 2=177 3=169 4=152 5=165
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      42.917929ms
├─ Worst:     253.788729ms
├─ Completed: 255.949283ms
├─ Workers:   0=159 1=178 2=176 3=170 4=157 5=160
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      795.638µs
├─ Worst:     5.358238ms
├─ Completed: 19.52703ms
├─ Workers:   0=25 1=27 2=16 3=16 4=12 5=4
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      794.766µs
├─ Worst:     5.970119ms
├─ Completed: 25.035393ms
├─ Workers:   0=15 1=1 2=10 3=29 4=27 5=18
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      950.361µs
├─ Worst:     8.308489ms
├─ Completed: 33.550254ms
├─ Workers:   0=15 1=26 2=10 3=16 4=5 5=28
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.037862ms
├─ Worst:     6.371363ms
├─ Completed: 27.744362ms
├─ Workers:   0=21 1=20 2=13 3=16 4=18 5=12
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      835.649µs
├─ Worst:     5.457968ms
├─ Completed: 21.156042ms
├─ Workers:   0=28 1=23 2=12 3=13 4=11 5=13
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      12.64565ms
├─ Worst:     87.922418ms
├─ Completed: 406.523137ms
├─ Workers:   0=23 1=21 2=9 3=21 4=19 5=7
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.463673ms
├─ Worst:     6.737234ms
├─ Completed: 36.838935ms
├─ Workers:   0=15 1=22 2=12 3=21 4=22 5=8
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.341589ms
├─ Worst:     6.074836ms
├─ Completed: 38.312684ms
├─ Workers:   0=1 1=2 2=48 3=22 4=18 5=9
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      12.919322ms
├─ Worst:     150.66246ms
├─ Completed: 497.302897ms
├─ Workers:   0=12 1=15 2=29 3=14 4=12 5=18
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      768.107µs
├─ Worst:     3.718358ms
├─ Completed: 17.78716ms
├─ Workers:   0=14 1=14 2=11 3=24 4=30 5=7
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      866.996µs
├─ Worst:     4.003328ms
├─ Completed: 17.617144ms
├─ Workers:   0=8 1=14 2=17 3=3 4=6 5=52
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.647418ms
├─ Worst:     158.748575ms
├─ Completed: 488.504129ms
├─ Workers:   0=15 1=18 2=12 3=17 4=12 5=26
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      9.426813ms
├─ Worst:     80.792913ms
├─ Completed: 383.875479ms
├─ Workers:   0=26 1=27 2=15 3=15 4=13 5=4
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.265075ms
├─ Worst:     5.814245ms
├─ Completed: 35.399216ms
├─ Workers:   0=20 1=4 2=15 3=23 4=27 5=11
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      64.748126ms
├─ Worst:     678.553241ms
├─ Completed: 2.599402071s
├─ Workers:   0=12 1=22 2=7 3=22 4=3 5=34
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.170011ms
├─ Worst:     5.677077ms
├─ Completed: 33.646267ms
├─ Workers:   0=18 1=22 2=13 3=17 4=20 5=10
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      24.725077ms
├─ Worst:     197.933681ms
├─ Completed: 856.681623ms
├─ Workers:   0=31 1=20 2=13 3=12 4=10 5=14
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      614.165µs
├─ Worst:     6.389199ms
├─ Completed: 17.66752ms
├─ Workers:   0=19 1=18 2=10 3=22 4=21 5=10
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      37.886854ms
├─ Worst:     223.911144ms
├─ Completed: 1.051529901s
├─ Workers:   0=22 1=27 2=10 3=18 4=18 5=5
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      782.308µs
├─ Worst:     5.440861ms
├─ Completed: 18.501035ms
├─ Workers:   0=1 1=3 2=36 3=27 4=24 5=9
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      33.814742ms
├─ Worst:     352.608494ms
├─ Completed: 1.459613968s
├─ Workers:   0=10 1=16 2=40 3=13 4=9 5=12
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.803235ms
├─ Worst:     8.834491ms
├─ Completed: 46.659731ms
├─ Workers:   0=17 1=15 2=15 3=15 4=22 5=16
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      41.858713ms
├─ Worst:     421.462501ms
├─ Completed: 2.018996593s
├─ Workers:   0=8 1=13 2=15 3=13 4=17 5=34
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      903.09µs
├─ Worst:     6.235629ms
├─ Completed: 23.190226ms
├─ Workers:   0=12 1=17 2=7 3=12 4=8 5=44
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      492.402µs
├─ Worst:     7.699232ms
├─ Completed: 773.921528ms
├─ Workers:   0=171 1=172 2=181 3=187 4=164 5=125
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      36.29743ms
├─ Worst:     266.855861ms
├─ Completed: 268.297303ms
├─ Workers:   0=180 1=179 2=124 3=177 4=168 5=172
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      40.024461ms
├─ Worst:     260.821738ms
├─ Completed: 261.670335ms
├─ Workers:   0=167 1=175 2=184 3=162 4=154 5=158
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      65.664756ms
├─ Worst:     117.869495ms
├─ Completed: 122.337914ms
├─ Workers:   0=179 1=180 2=175 3=152 4=152 5=162
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      942.459µs
├─ Worst:     7.144066ms
├─ Completed: 21.610226ms
├─ Workers:   0=23 1=17 2=14 3=11 4=16 5=19
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      860.965µs
├─ Worst:     6.628871ms
├─ Completed: 22.551704ms
├─ Workers:   0=4 1=16 2=22 3=10 4=29 5=19
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.18895ms
├─ Worst:     11.340053ms
├─ Completed: 54.517662ms
├─ Workers:   0=10 1=7 2=10 3=49 4=9 5=15
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.050863ms
├─ Worst:     7.687735ms
├─ Completed: 32.075943ms
├─ Workers:   0=16 1=15 2=31 3=8 4=15 5=15
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.161288ms
├─ Worst:     9.500945ms
├─ Completed: 38.589201ms
├─ Workers:   0=21 1=13 2=26 3=10 4=13 5=17
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      24.915442ms
├─ Worst:     164.047702ms
├─ Completed: 710.553129ms
├─ Workers:   0=20 1=17 2=19 3=7 4=25 5=12
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.208669ms
├─ Worst:     6.151563ms
├─ Completed: 41.279681ms
├─ Workers:   0=14 1=12 2=32 3=11 4=17 5=14
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.327759ms
├─ Worst:     6.518334ms
├─ Completed: 35.732558ms
├─ Workers:   0=19 1=16 2=24 3=6 4=28 5=7
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      24.416613ms
├─ Worst:     193.251303ms
├─ Completed: 758.262122ms
├─ Workers:   0=19 1=19 2=11 3=9 4=28 5=14
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.121139ms
├─ Worst:     4.826847ms
├─ Completed: 26.646159ms
├─ Workers:   0=26 1=31 3=9 4=9 5=25
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      834.456µs
├─ Worst:     4.545783ms
├─ Completed: 26.267499ms
├─ Workers:   0=17 1=30 3=16 5=37
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      28.004904ms
├─ Worst:     238.149643ms
├─ Completed: 965.189114ms
├─ Workers:   0=12 1=16 2=16 3=33 4=10 5=13
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      22.17701ms
├─ Worst:     236.510032ms
├─ Completed: 1.146553138s
├─ Workers:   0=14 1=10 2=11 3=45 4=8 5=12
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.013164ms
├─ Worst:     5.514252ms
├─ Completed: 27.711632ms
├─ Workers:   0=17 1=18 2=17 3=10 4=21 5=17
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      129.080406ms
├─ Worst:     1.210316171s
├─ Completed: 5.022074856s
├─ Workers:   0=1 1=10 2=14 3=22 4=27 5=26
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.492197ms
├─ Worst:     6.374157ms
├─ Completed: 36.862721ms
├─ Workers:   0=15 1=12 2=19 3=38 4=8 5=8
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      48.550218ms
├─ Worst:     473.346107ms
├─ Completed: 1.503932874s
├─ Workers:   0=19 1=16 2=26 3=9 4=14 5=16
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.12291ms
├─ Worst:     4.454597ms
├─ Completed: 26.203513ms
├─ Workers:   0=18 1=13 2=28 3=10 4=15 5=16
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      74.400168ms
├─ Worst:     665.871628ms
├─ Completed: 2.228814899s
├─ Workers:   0=16 1=16 2=24 3=6 4=26 5=12
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.092865ms
├─ Worst:     6.67532ms
├─ Completed: 36.16588ms
├─ Workers:   0=19 1=12 2=31 3=10 4=19 5=9
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      66.804332ms
├─ Worst:     418.773081ms
├─ Completed: 1.792335569s
├─ Workers:   0=19 1=17 2=21 3=7 4=25 5=11
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      940.316µs
├─ Worst:     8.840141ms
├─ Completed: 38.029498ms
├─ Workers:   0=20 1=20 2=4 3=9 4=31 5=16
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      79.427779ms
├─ Worst:     547.673075ms
├─ Completed: 2.611528619s
├─ Workers:   0=30 1=32 3=10 5=28
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.611047ms
├─ Worst:     7.119098ms
├─ Completed: 38.54197ms
├─ Workers:   0=10 1=27 2=4 3=23 4=4 5=32
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      25.034292ms
├─ Worst:     370.903478ms
├─ Completed: 371.81476ms
├─ Workers:   0=60 1=67 2=79 3=140 4=76 5=78
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      16.434763ms
├─ Worst:     274.672732ms
├─ Completed: 275.892287ms
├─ Workers:   0=93 1=73 2=128 3=42 4=100 5=64
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.406253ms
├─ Worst:     65.521661ms
├─ Completed: 313.237644ms
├─ Workers:   0=99 1=107 2=38 3=74 4=57 5=125
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.528397ms
├─ Worst:     121.447263ms
├─ Completed: 368.658769ms
├─ Workers:   0=46 1=70 2=104 3=147 4=78 5=55
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.564121ms
├─ Worst:     9.427094ms
├─ Completed: 2.014433704s
├─ Workers:   0=116 1=93 2=71 3=34 4=97 5=89
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.387986ms
├─ Worst:     7.369845ms
├─ Completed: 1.780981654s
├─ Workers:   0=59 1=87 2=84 3=102 4=77 5=91
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      587.885µs
├─ Worst:     5.040408ms
├─ Completed: 13.060323ms
├─ Workers:   0=11 1=14 2=18 3=32 4=11 5=14
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      439.912µs
├─ Worst:     4.100835ms
├─ Completed: 11.93543ms
├─ Workers:   0=14 1=16 2=15 3=28 4=13 5=14
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      356.787µs
├─ Worst:     10.170563ms
├─ Completed: 20.176157ms
├─ Workers:   0=13 1=10 2=31 3=25 4=12 5=9
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      399.592µs
├─ Worst:     10.379577ms
├─ Completed: 18.131969ms
├─ Workers:   0=22 1=15 2=24 4=25 5=14
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      392.812µs
├─ Worst:     11.522859ms
├─ Completed: 21.077114ms
├─ Workers:   0=23 1=15 2=24 4=25 5=13
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      426.031µs
├─ Worst:     8.984127ms
├─ Completed: 22.916633ms
├─ Workers:   0=21 1=12 2=13 3=9 4=26 5=19
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      388.265µs
├─ Worst:     10.298566ms
├─ Completed: 19.282481ms
├─ Workers:   0=26 1=27 3=12 4=11 5=24
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      403.938µs
├─ Worst:     8.725126ms
├─ Completed: 22.151882ms
├─ Workers:   0=22 1=26 2=7 3=18 4=8 5=19
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      371.759µs
├─ Worst:     4.129849ms
├─ Completed: 14.39225ms
├─ Workers:   0=16 1=25 2=15 3=16 4=13 5=15
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      382.846µs
├─ Worst:     4.489259ms
├─ Completed: 13.453386ms
├─ Workers:   0=15 1=18 2=15 3=17 4=12 5=23
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      50.047863ms
├─ Worst:     3.255650409s
├─ Completed: 6.068837507s
├─ Workers:   0=16 1=16 2=10 3=11 4=10 5=37
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      25.493703ms
├─ Worst:     6.025991508s
├─ Completed: 14.192105539s
├─ Workers:   0=6 1=18 2=25 3=22 4=18 5=11
└─ Errors:    0
```

---------------------------------------------------
Completed!
