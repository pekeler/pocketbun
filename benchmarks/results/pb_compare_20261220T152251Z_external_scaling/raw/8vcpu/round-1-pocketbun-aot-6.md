# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-8vcpu-pocketbun-aot-6
- timestamp: 2026-12-20T14:02:09.488Z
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
┌─ Best:      409.697µs
├─ Worst:     5.265483ms
├─ Completed: 7.837098ms
├─ Workers:   0=8 1=7 2=7 3=12 4=8 5=8
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      378.82µs
├─ Worst:     5.342048ms
├─ Completed: 6.708477ms
├─ Workers:   0=7 1=8 2=7 3=11 4=8 5=9
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      443.568µs
├─ Worst:     2.88051ms
├─ Completed: 8.360377ms
├─ Workers:   0=4 1=4 2=3 3=7 4=4 5=3
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      495.686µs
├─ Worst:     2.985688ms
├─ Completed: 5.697363ms
├─ Workers:   0=4 1=3 2=3 3=4 4=6 5=5
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      69.587392ms
├─ Worst:     1.266040602s
├─ Completed: 2.042038225s
├─ Workers:   0=41 1=41 2=41 3=34 4=46 5=47
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      69.098965ms
├─ Worst:     1.547607556s
├─ Completed: 2.049091382s
├─ Workers:   0=27 1=65 2=43 3=59 4=35 5=21
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      9.282065ms
├─ Worst:     110.712151ms
├─ Completed: 405.767347ms
├─ Workers:   0=825 1=839 2=723 3=1009 4=857 5=747
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      422.636µs
├─ Worst:     296.998243ms
├─ Completed: 373.799593ms
├─ Workers:   0=802 1=1103 2=543 3=811 4=763 5=978
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      4.488423ms
├─ Worst:     515.531459ms
├─ Completed: 694.970427ms
├─ Workers:   0=2193 1=1615 2=1899 3=2546 4=2257 5=1990
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      517.94µs
├─ Worst:     489.734154ms
├─ Completed: 727.109788ms
├─ Workers:   0=2567 1=1947 2=1918 3=2127 4=2069 5=1872
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      338.76µs
├─ Worst:     953.526301ms
├─ Completed: 1.303644217s
├─ Workers:   0=4712 1=4909 2=4064 3=2565 4=4375 5=4375
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      675.628µs
├─ Worst:     791.02951ms
├─ Completed: 1.445882996s
├─ Workers:   0=5410 1=3994 2=4050 3=4079 4=3415 5=4052
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      6.023806ms
├─ Worst:     1.058552236s
├─ Completed: 2.778696589s
├─ Workers:   0=6037 1=8346 2=7647 3=10917 4=9178 5=7875
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      329.977µs
├─ Worst:     850.08858ms
├─ Completed: 2.782423394s
├─ Workers:   0=7720 1=7777 2=8446 3=8008 4=9907 5=8142
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      254.89461ms
├─ Worst:     2.029016778s
├─ Completed: 2.029206945s
├─ Workers:   0=45 1=31 2=48 3=30 4=60 5=36
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      63.450877ms
├─ Worst:     139.009485ms
├─ Completed: 2.089428185s
├─ Workers:   0=21 1=47 2=48 3=56 4=45 5=33
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      39.805363ms
├─ Worst:     65.698614ms
├─ Completed: 67.719528ms
├─ Workers:   0=181 1=170 2=129 3=206 4=165 5=149
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.395563ms
├─ Worst:     21.386131ms
├─ Completed: 95.525912ms
├─ Workers:   0=170 1=174 2=143 3=208 4=160 5=145
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/y7j3lsirxw9koxe`]
```
┌─ Best:      1.258957ms
├─ Worst:     19.072755ms
├─ Completed: 88.299835ms
├─ Workers:   0=165 1=155 2=155 3=171 4=186 5=168
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/y7j3lsirxw9koxe`]
```
┌─ Best:      43.491997ms
├─ Worst:     70.530812ms
├─ Completed: 72.73882ms
├─ Workers:   0=148 1=161 2=153 3=222 4=174 5=142
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      481.595µs
├─ Worst:     3.289616ms
├─ Completed: 676.108669ms
├─ Workers:   0=183 1=176 2=134 3=188 4=171 5=148
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      38.133644ms
├─ Worst:     101.018687ms
├─ Completed: 102.66038ms
├─ Workers:   0=151 1=176 2=138 3=225 4=162 5=148
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      35.380836ms
├─ Worst:     96.378025ms
├─ Completed: 97.427536ms
├─ Workers:   0=167 1=159 2=152 3=192 4=170 5=160
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      21.317578ms
├─ Worst:     91.225052ms
├─ Completed: 93.033998ms
├─ Workers:   0=161 1=168 2=152 3=192 4=175 5=152
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.478086ms
├─ Worst:     8.023789ms
├─ Completed: 47.11816ms
├─ Workers:   0=19 1=24 2=11 3=13 4=17 5=16
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.324534ms
├─ Worst:     5.212463ms
├─ Completed: 25.293558ms
├─ Workers:   0=20 1=12 2=13 3=25 4=16 5=14
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.190464ms
├─ Worst:     8.617833ms
├─ Completed: 47.480416ms
├─ Workers:   0=12 1=25 2=22 3=25 4=8 5=8
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.125145ms
├─ Worst:     7.659089ms
├─ Completed: 26.348948ms
├─ Workers:   0=15 1=23 2=28 3=7 4=14 5=13
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      851.654µs
├─ Worst:     4.064123ms
├─ Completed: 16.577075ms
├─ Workers:   0=11 1=30 2=29 3=6 4=8 5=16
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.690638ms
├─ Worst:     13.740462ms
├─ Completed: 45.802348ms
├─ Workers:   0=17 1=28 2=14 3=9 4=16 5=16
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      984.744µs
├─ Worst:     4.239989ms
├─ Completed: 24.368745ms
├─ Workers:   0=17 1=20 2=12 3=13 4=19 5=19
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      878.373µs
├─ Worst:     5.291263ms
├─ Completed: 29.399575ms
├─ Workers:   0=19 1=16 2=20 3=8 4=18 5=19
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.683886ms
├─ Worst:     15.241984ms
├─ Completed: 48.225948ms
├─ Workers:   0=18 1=13 2=17 3=7 4=23 5=22
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.250995ms
├─ Worst:     4.722685ms
├─ Completed: 26.487877ms
├─ Workers:   0=29 3=13 4=35 5=23
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      886.376µs
├─ Worst:     4.683066ms
├─ Completed: 24.222935ms
├─ Workers:   0=15 1=5 2=4 3=41 4=24 5=11
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      2.428819ms
├─ Worst:     21.934897ms
├─ Completed: 107.663077ms
├─ Workers:   0=7 1=4 2=4 3=78 4=4 5=3
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.667652ms
├─ Worst:     12.809359ms
├─ Completed: 53.635869ms
├─ Workers:   0=19 1=24 2=11 3=13 4=19 5=14
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.180358ms
├─ Worst:     5.583363ms
├─ Completed: 34.131423ms
├─ Workers:   0=20 1=14 2=14 3=17 4=18 5=17
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      10.370463ms
├─ Worst:     104.214262ms
├─ Completed: 413.814841ms
├─ Workers:   0=13 1=20 2=19 3=33 4=8 5=7
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.146047ms
├─ Worst:     4.545838ms
├─ Completed: 26.182398ms
├─ Workers:   0=13 1=25 2=26 3=8 4=14 5=14
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      3.397849ms
├─ Worst:     43.622522ms
├─ Completed: 158.61976ms
├─ Workers:   0=12 1=30 2=30 3=6 4=9 5=13
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.159677ms
├─ Worst:     5.497162ms
├─ Completed: 34.305636ms
├─ Workers:   0=16 1=26 2=15 3=10 4=14 5=19
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      6.294263ms
├─ Worst:     46.812348ms
├─ Completed: 194.145563ms
├─ Workers:   0=17 1=25 2=15 3=9 4=18 5=16
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      535.136µs
├─ Worst:     6.27287ms
├─ Completed: 34.34793ms
├─ Workers:   0=19 1=15 2=17 3=11 4=18 5=20
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      4.706081ms
├─ Worst:     29.320685ms
├─ Completed: 143.083232ms
├─ Workers:   0=17 1=16 2=21 3=5 4=20 5=21
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      958.984µs
├─ Worst:     5.263962ms
├─ Completed: 24.522706ms
├─ Workers:   0=26 3=15 4=32 5=27
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      5.798977ms
├─ Worst:     62.158209ms
├─ Completed: 343.449498ms
├─ Workers:   0=19 1=4 2=4 3=33 4=34 5=6
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      934.968µs
├─ Worst:     6.129855ms
├─ Completed: 46.683805ms
├─ Workers:   0=5 1=4 3=84 4=2 5=5
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      490.499µs
├─ Worst:     5.45609ms
├─ Completed: 716.098889ms
├─ Workers:   0=169 1=196 2=172 3=127 4=167 5=169
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      38.568689ms
├─ Worst:     264.363606ms
├─ Completed: 265.832629ms
├─ Workers:   0=158 1=182 2=150 3=226 4=155 5=129
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      35.342347ms
├─ Worst:     70.702642ms
├─ Completed: 73.040454ms
├─ Workers:   0=180 1=171 2=153 3=127 4=191 5=178
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      63.517717ms
├─ Worst:     106.295456ms
├─ Completed: 108.378105ms
├─ Workers:   0=173 1=175 2=142 3=153 4=184 5=173
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.585227ms
├─ Worst:     6.31233ms
├─ Completed: 30.484809ms
├─ Workers:   0=12 1=28 2=14 3=26 4=12 5=8
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      844.543µs
├─ Worst:     5.679055ms
├─ Completed: 27.803338ms
├─ Workers:   0=22 1=3 2=22 3=36 4=13 5=4
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.229943ms
├─ Worst:     10.079998ms
├─ Completed: 45.037474ms
├─ Workers:   0=11 1=16 2=13 3=40 4=14 5=6
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.177163ms
├─ Worst:     5.816835ms
├─ Completed: 28.277383ms
├─ Workers:   0=16 1=28 2=20 3=6 4=20 5=10
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.057183ms
├─ Worst:     5.372604ms
├─ Completed: 30.181041ms
├─ Workers:   0=18 1=22 2=22 3=6 4=22 5=10
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.282198ms
├─ Worst:     35.912867ms
├─ Completed: 120.633289ms
├─ Workers:   0=20 1=18 2=19 3=13 4=20 5=10
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      935.329µs
├─ Worst:     4.663366ms
├─ Completed: 24.854115ms
├─ Workers:   0=13 1=19 2=22 3=15 4=21 5=10
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.106006ms
├─ Worst:     4.331575ms
├─ Completed: 24.896919ms
├─ Workers:   0=17 1=17 2=20 3=16 4=21 5=9
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.467629ms
├─ Worst:     28.127739ms
├─ Completed: 95.47153ms
├─ Workers:   0=17 1=16 2=21 3=16 4=21 5=9
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.10113ms
├─ Worst:     4.621373ms
├─ Completed: 26.043859ms
├─ Workers:   0=20 1=19 2=3 3=18 4=30 5=10
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.094128ms
├─ Worst:     4.571027ms
├─ Completed: 25.50084ms
├─ Workers:   0=21 1=18 3=40 4=14 5=7
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      7.852161ms
├─ Worst:     56.718653ms
├─ Completed: 298.39011ms
├─ Workers:   0=14 3=15 5=71
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      2.829953ms
├─ Worst:     39.704339ms
├─ Completed: 173.102569ms
├─ Workers:   0=15 1=20 2=12 3=18 4=10 5=25
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.06855ms
├─ Worst:     4.694052ms
├─ Completed: 26.354045ms
├─ Workers:   0=13 1=13 2=23 3=26 4=17 5=8
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      30.108381ms
├─ Worst:     351.404653ms
├─ Completed: 1.929586112s
├─ Workers:   0=18 1=7 2=10 3=56 4=7 5=2
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      684.052µs
├─ Worst:     3.373622ms
├─ Completed: 16.125616ms
├─ Workers:   0=15 1=26 2=19 3=9 4=20 5=11
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      8.418905ms
├─ Worst:     61.140875ms
├─ Completed: 300.781234ms
├─ Workers:   0=18 1=26 2=21 3=4 4=21 5=10
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      733.295µs
├─ Worst:     3.548315ms
├─ Completed: 15.265379ms
├─ Workers:   0=20 1=18 2=18 3=11 4=23 5=10
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      14.746427ms
├─ Worst:     130.884974ms
├─ Completed: 552.496672ms
├─ Workers:   0=14 1=20 2=23 3=14 4=19 5=10
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      674.866µs
├─ Worst:     3.587915ms
├─ Completed: 17.029457ms
├─ Workers:   0=17 1=17 2=21 3=16 4=21 5=8
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      10.755554ms
├─ Worst:     66.470327ms
├─ Completed: 328.249817ms
├─ Workers:   0=16 1=17 2=20 3=16 4=21 5=10
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.036662ms
├─ Worst:     6.654666ms
├─ Completed: 26.899157ms
├─ Workers:   0=20 1=16 2=11 3=20 4=25 5=8
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      12.365811ms
├─ Worst:     178.218888ms
├─ Completed: 529.271682ms
├─ Workers:   0=18 1=26 3=23 4=26 5=7
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      925.284µs
├─ Worst:     5.05134ms
├─ Completed: 26.924576ms
├─ Workers:   0=23 3=35 5=42
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      437.359µs
├─ Worst:     3.615087ms
├─ Completed: 655.655143ms
├─ Workers:   0=158 1=175 2=178 3=181 4=175 5=133
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.10497ms
├─ Worst:     257.960237ms
├─ Completed: 258.749658ms
├─ Workers:   0=167 1=167 2=133 3=209 4=159 5=165
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      41.627567ms
├─ Worst:     100.528578ms
├─ Completed: 101.866654ms
├─ Workers:   0=171 1=160 2=150 3=212 4=169 5=138
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      42.945131ms
├─ Worst:     88.164581ms
├─ Completed: 89.543137ms
├─ Workers:   0=168 1=163 2=147 3=199 4=171 5=152
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      729.36µs
├─ Worst:     5.759959ms
├─ Completed: 19.984078ms
├─ Workers:   0=8 1=28 2=12 3=11 4=11 5=30
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      766.816µs
├─ Worst:     5.116549ms
├─ Completed: 26.247105ms
├─ Workers:   0=10 1=14 2=17 3=37 4=19 5=3
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.895245ms
├─ Worst:     7.71291ms
├─ Completed: 45.331668ms
├─ Workers:   0=25 1=14 2=12 3=15 4=16 5=18
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.186628ms
├─ Worst:     7.012195ms
├─ Completed: 31.879981ms
├─ Workers:   0=10 1=22 2=17 3=17 4=15 5=19
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      851.042µs
├─ Worst:     12.09312ms
├─ Completed: 31.539378ms
├─ Workers:   0=7 1=20 2=18 3=16 4=14 5=25
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      14.470903ms
├─ Worst:     73.558404ms
├─ Completed: 381.149849ms
├─ Workers:   0=11 1=25 2=15 3=19 4=14 5=16
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      482.478µs
├─ Worst:     5.338624ms
├─ Completed: 13.542123ms
├─ Workers:   0=8 1=25 2=19 3=21 4=11 5=16
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      744.472µs
├─ Worst:     3.668016ms
├─ Completed: 16.398156ms
├─ Workers:   0=18 1=2 2=22 3=32 4=26
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      14.016957ms
├─ Worst:     140.603535ms
├─ Completed: 666.650628ms
├─ Workers:   0=6 1=3 2=5 3=42 4=29 5=15
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      584.962µs
├─ Worst:     3.605371ms
├─ Completed: 17.906739ms
├─ Workers:   0=21 1=25 2=7 3=9 4=22 5=16
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      836.832µs
├─ Worst:     3.543579ms
├─ Completed: 16.77854ms
├─ Workers:   0=64 1=8 2=15 3=1 4=11 5=1
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.479788ms
├─ Worst:     147.192864ms
├─ Completed: 529.225593ms
├─ Workers:   0=17 1=13 2=13 3=22 4=18 5=17
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      12.771883ms
├─ Worst:     58.871618ms
├─ Completed: 342.915544ms
├─ Workers:   0=6 1=26 2=14 3=14 4=10 5=30
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.26078ms
├─ Worst:     5.742812ms
├─ Completed: 30.446743ms
├─ Workers:   0=11 1=22 2=19 3=18 4=18 5=12
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      67.398875ms
├─ Worst:     728.962179ms
├─ Completed: 2.824548842s
├─ Workers:   0=25 1=9 2=8 3=31 4=18 5=9
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.27399ms
├─ Worst:     5.660327ms
├─ Completed: 33.201902ms
├─ Workers:   0=11 1=17 2=18 3=17 4=15 5=22
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      25.254658ms
├─ Worst:     161.618958ms
├─ Completed: 714.491968ms
├─ Workers:   0=7 1=23 2=18 3=18 4=13 5=21
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.464206ms
├─ Worst:     6.589798ms
├─ Completed: 35.568529ms
├─ Workers:   0=9 1=25 2=15 3=15 4=15 5=21
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      39.899093ms
├─ Worst:     239.121296ms
├─ Completed: 1.039270886s
├─ Workers:   0=9 1=25 2=16 3=21 4=11 5=18
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      711.952µs
├─ Worst:     3.959875ms
├─ Completed: 17.894781ms
├─ Workers:   0=14 1=10 2=25 3=28 4=20 5=3
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      35.332223ms
├─ Worst:     217.29453ms
├─ Completed: 1.228663099s
├─ Workers:   0=10 1=3 2=10 3=33 4=30 5=14
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.111124ms
├─ Worst:     12.091667ms
├─ Completed: 50.062364ms
├─ Workers:   0=9 1=20 3=29 4=29 5=13
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      42.829347ms
├─ Worst:     425.446024ms
├─ Completed: 2.407902024s
├─ Workers:   0=55 1=13 2=14 3=1 4=12 5=5
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      808.248µs
├─ Worst:     6.135614ms
├─ Completed: 25.856406ms
├─ Workers:   0=35 1=6 2=15 3=22 4=15 5=7
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      491.22µs
├─ Worst:     4.748203ms
├─ Completed: 759.938445ms
├─ Workers:   0=117 1=167 2=149 3=225 4=175 5=167
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      38.839068ms
├─ Worst:     260.960548ms
├─ Completed: 262.012693ms
├─ Workers:   0=177 1=201 2=150 3=166 4=143 5=163
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.331037ms
├─ Worst:     90.107136ms
├─ Completed: 91.950872ms
├─ Workers:   0=170 1=124 2=161 3=245 4=135 5=165
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      55.08073ms
├─ Worst:     102.860343ms
├─ Completed: 105.179266ms
├─ Workers:   0=170 1=132 2=158 3=233 4=135 5=172
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.530045ms
├─ Worst:     7.365124ms
├─ Completed: 31.859426ms
├─ Workers:   0=22 1=19 2=19 3=17 4=9 5=14
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      848.168µs
├─ Worst:     7.01115ms
├─ Completed: 28.486085ms
├─ Workers:   0=17 1=45 2=1 4=37
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.10225ms
├─ Worst:     11.067559ms
├─ Completed: 40.065074ms
├─ Workers:   0=5 1=19 2=17 3=24 4=30 5=5
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.193888ms
├─ Worst:     8.089655ms
├─ Completed: 32.466379ms
├─ Workers:   0=16 1=15 2=26 3=25 4=4 5=14
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.325546ms
├─ Worst:     8.809399ms
├─ Completed: 37.321532ms
├─ Workers:   0=16 1=15 2=25 3=20 4=8 5=16
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      25.671385ms
├─ Worst:     257.156217ms
├─ Completed: 930.285544ms
├─ Workers:   0=14 1=13 2=19 3=29 4=8 5=17
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.249602ms
├─ Worst:     5.712574ms
├─ Completed: 35.104544ms
├─ Workers:   0=11 1=10 2=29 3=29 4=5 5=16
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.307259ms
├─ Worst:     5.707416ms
├─ Completed: 33.009307ms
├─ Workers:   0=13 1=13 2=28 3=26 4=9 5=11
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      25.120546ms
├─ Worst:     246.105813ms
├─ Completed: 975.372032ms
├─ Workers:   0=17 1=12 2=12 3=35 4=8 5=16
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      621.936µs
├─ Worst:     3.93034ms
├─ Completed: 18.309648ms
├─ Workers:   0=20 1=22 2=2 3=29 4=8 5=19
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      728.197µs
├─ Worst:     3.634775ms
├─ Completed: 15.249608ms
├─ Workers:   0=28 1=24 3=16 4=6 5=26
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      27.016592ms
├─ Worst:     258.035992ms
├─ Completed: 1.243026702s
├─ Workers:   0=30 1=2 4=35 5=33
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      24.571328ms
├─ Worst:     264.337894ms
├─ Completed: 1.22385081s
├─ Workers:   0=10 1=12 2=12 3=11 4=48 5=7
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.331275ms
├─ Worst:     5.345571ms
├─ Completed: 34.395143ms
├─ Workers:   0=29 1=28 2=8 3=6 4=22 5=7
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      141.332829ms
├─ Worst:     1.44299165s
├─ Completed: 7.138301892s
├─ Workers:   0=1 1=38 2=3 3=7 4=50 5=1
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.306237ms
├─ Worst:     5.930091ms
├─ Completed: 36.339653ms
├─ Workers:   0=13 1=14 2=27 3=33 5=13
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      51.49558ms
├─ Worst:     303.068268ms
├─ Completed: 1.433364029s
├─ Workers:   0=17 1=16 2=24 3=18 4=10 5=15
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.267028ms
├─ Worst:     5.978635ms
├─ Completed: 41.11748ms
├─ Workers:   0=15 1=14 2=25 3=24 4=7 5=15
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      76.141061ms
├─ Worst:     727.369071ms
├─ Completed: 2.802658038s
├─ Workers:   0=13 1=8 2=24 3=34 4=4 5=17
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      794.967µs
├─ Worst:     3.966524ms
├─ Completed: 15.916323ms
├─ Workers:   0=10 1=13 2=30 3=24 4=10 5=13
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      67.981662ms
├─ Worst:     450.902378ms
├─ Completed: 2.103821532s
├─ Workers:   0=15 1=12 2=23 3=28 4=8 5=14
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.206126ms
├─ Worst:     9.694672ms
├─ Completed: 43.021657ms
├─ Workers:   0=20 1=17 3=37 4=8 5=18
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      82.795432ms
├─ Worst:     725.07145ms
├─ Completed: 2.513243756s
├─ Workers:   0=23 1=21 2=2 3=28 4=7 5=19
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      743.12µs
├─ Worst:     4.794621ms
├─ Completed: 24.30623ms
├─ Workers:   0=33 1=16 4=15 5=36
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      22.218455ms
├─ Worst:     1.266804734s
├─ Completed: 1.268060976s
├─ Workers:   0=74 1=100 2=63 3=66 4=148 5=49
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      17.781272ms
├─ Worst:     1.09777595s
├─ Completed: 1.098458378s
├─ Workers:   0=70 1=65 2=113 3=139 4=37 5=76
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      7.473907ms
├─ Worst:     378.608413ms
├─ Completed: 1.095382236s
├─ Workers:   0=103 1=84 2=50 3=86 4=66 5=111
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      7.094906ms
├─ Worst:     336.966924ms
├─ Completed: 1.088089642s
├─ Workers:   0=83 1=97 2=64 3=75 4=145 5=36
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      6.968565ms
├─ Worst:     13.512272ms
├─ Completed: 4.740304695s
├─ Workers:   0=68 1=76 2=73 3=142 4=34 5=107
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      7.31009ms
├─ Worst:     14.842976ms
├─ Completed: 4.760987848s
├─ Workers:   0=101 1=104 2=65 3=67 4=111 5=52
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      671.251µs
├─ Worst:     4.086174ms
├─ Completed: 18.467005ms
├─ Workers:   0=14 1=13 2=14 3=16 4=30 5=13
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      727.876µs
├─ Worst:     4.958248ms
├─ Completed: 19.97821ms
├─ Workers:   0=11 1=14 2=12 3=24 4=25 5=14
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      482.698µs
├─ Worst:     10.420425ms
├─ Completed: 21.678482ms
├─ Workers:   0=28 1=10 2=25 3=16 4=11 5=10
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      540.434µs
├─ Worst:     8.918773ms
├─ Completed: 22.303824ms
├─ Workers:   0=10 1=20 2=20 3=28 5=22
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      552.492µs
├─ Worst:     3.491909ms
├─ Completed: 16.655997ms
├─ Workers:   0=2 1=2 2=33 3=49 4=2 5=12
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      571.571µs
├─ Worst:     12.50167ms
├─ Completed: 24.101241ms
├─ Workers:   0=19 1=18 2=2 3=27 4=9 5=25
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      422.747µs
├─ Worst:     9.73359ms
├─ Completed: 16.675257ms
├─ Workers:   0=19 1=19 2=1 3=17 4=16 5=28
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      402.817µs
├─ Worst:     8.553103ms
├─ Completed: 18.113582ms
├─ Workers:   0=13 1=21 2=14 3=15 4=15 5=22
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      447.494µs
├─ Worst:     5.406703ms
├─ Completed: 16.32011ms
├─ Workers:   0=14 1=13 2=18 3=15 4=14 5=26
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      396.317µs
├─ Worst:     8.815198ms
├─ Completed: 16.69784ms
├─ Workers:   0=37 1=14 2=18 3=11 4=13 5=7
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      51.536801ms
├─ Worst:     1.83204867s
├─ Completed: 6.406619065s
├─ Workers:   0=17 1=26 2=12 3=19 4=26
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      29.402764ms
├─ Worst:     4.758556465s
├─ Completed: 14.623489527s
├─ Workers:   0=19 1=33 2=2 3=6 4=38 5=2
└─ Errors:    0
```

---------------------------------------------------
Completed!
