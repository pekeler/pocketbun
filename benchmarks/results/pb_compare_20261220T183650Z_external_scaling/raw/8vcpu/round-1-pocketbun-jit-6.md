# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-8vcpu-pocketbun-jit-6
- timestamp: 2026-12-20T16:47:35.127Z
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
┌─ Best:      483.061µs
├─ Worst:     4.462867ms
├─ Completed: 8.940176ms
├─ Workers:   0=9 1=7 2=10 4=13 5=11
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      591.964µs
├─ Worst:     5.358762ms
├─ Completed: 11.06579ms
├─ Workers:   0=9 1=7 2=11 4=13 5=10
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      521.438µs
├─ Worst:     2.590606ms
├─ Completed: 6.803054ms
├─ Workers:   0=6 1=1 2=4 4=5 5=9
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      556.431µs
├─ Worst:     2.932092ms
├─ Completed: 6.427236ms
├─ Workers:   0=8 4=7 5=10
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      75.699449ms
├─ Worst:     1.16135479s
├─ Completed: 2.024755403s
├─ Workers:   0=42 1=33 2=40 3=32 4=45 5=58
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      173.542356ms
├─ Worst:     869.527065ms
├─ Completed: 2.030589433s
├─ Workers:   0=32 1=58 2=49 3=39 4=36 5=36
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      10.924356ms
├─ Worst:     163.623671ms
├─ Completed: 576.497602ms
├─ Workers:   0=816 1=740 2=870 3=849 4=881 5=844
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      11.647668ms
├─ Worst:     292.218316ms
├─ Completed: 475.602351ms
├─ Workers:   0=790 1=774 2=842 3=869 4=903 5=822
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      9.003973ms
├─ Worst:     185.513623ms
├─ Completed: 1.199189608s
├─ Workers:   0=2033 1=1886 2=2175 3=2119 4=2196 5=2091
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      491.012µs
├─ Worst:     532.192282ms
├─ Completed: 861.931281ms
├─ Workers:   0=2019 1=1886 2=2236 3=1994 4=2179 5=2186
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      11.16579ms
├─ Worst:     467.545551ms
├─ Completed: 1.710584189s
├─ Workers:   0=4010 1=3810 2=4394 3=4244 4=4373 5=4169
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      13.511425ms
├─ Worst:     168.151506ms
├─ Completed: 2.376672339s
├─ Workers:   0=4015 1=3814 2=4367 3=4242 4=4366 5=4196
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      12.006131ms
├─ Worst:     118.288384ms
├─ Completed: 4.651792125s
├─ Workers:   0=8072 1=7552 2=8706 3=8534 4=8746 5=8390
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      14.607614ms
├─ Worst:     185.108611ms
├─ Completed: 4.568160784s
├─ Workers:   0=8043 1=7568 2=8753 3=8511 4=8710 5=8415
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      235.364276ms
├─ Worst:     1.983354644s
├─ Completed: 1.983878286s
├─ Workers:   0=35 1=28 2=46 3=29 4=69 5=43
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      60.716739ms
├─ Worst:     148.207596ms
├─ Completed: 2.102860929s
├─ Workers:   0=47 1=48 2=36 3=49 4=44 5=26
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      42.109615ms
├─ Worst:     75.179654ms
├─ Completed: 77.638759ms
├─ Workers:   0=163 1=149 2=183 3=172 4=151 5=182
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.994604ms
├─ Worst:     21.47181ms
├─ Completed: 85.481101ms
├─ Workers:   0=175 1=161 2=184 3=192 4=192 5=96
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/eq03gi13f53pyfj`]
```
┌─ Best:      2.683712ms
├─ Worst:     13.098779ms
├─ Completed: 80.173827ms
├─ Workers:   0=171 1=145 2=169 3=149 4=181 5=185
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/eq03gi13f53pyfj`]
```
┌─ Best:      26.092761ms
├─ Worst:     52.80261ms
├─ Completed: 53.780113ms
├─ Workers:   0=152 1=154 2=171 3=156 4=169 5=198
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      458.791µs
├─ Worst:     4.420659ms
├─ Completed: 739.769185ms
├─ Workers:   0=152 1=142 2=171 3=184 4=176 5=175
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      34.528456ms
├─ Worst:     100.002733ms
├─ Completed: 100.634125ms
├─ Workers:   0=166 1=157 2=182 3=188 4=177 5=130
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      42.207052ms
├─ Worst:     105.171018ms
├─ Completed: 107.083389ms
├─ Workers:   0=192 1=177 2=201 3=164 4=111 5=155
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      44.526406ms
├─ Worst:     273.376307ms
├─ Completed: 276.098106ms
├─ Workers:   0=192 1=177 2=201 3=164 4=111 5=155
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      2.594808ms
├─ Worst:     9.347879ms
├─ Completed: 41.395279ms
├─ Workers:   0=8 1=8 2=5 3=30 4=15 5=34
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.012365ms
├─ Worst:     6.083633ms
├─ Completed: 29.364188ms
├─ Workers:   0=10 1=12 2=17 3=22 4=12 5=27
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.279547ms
├─ Worst:     6.056321ms
├─ Completed: 39.840327ms
├─ Workers:   2=4 3=5 4=89 5=2
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.444255ms
├─ Worst:     6.511116ms
├─ Completed: 30.736705ms
├─ Workers:   0=21 1=15 2=22 3=12 4=13 5=17
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      874.288µs
├─ Worst:     5.142727ms
├─ Completed: 27.821353ms
├─ Workers:   0=16 1=19 2=21 3=15 4=10 5=19
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.610146ms
├─ Worst:     15.358012ms
├─ Completed: 45.414282ms
├─ Workers:   0=19 1=19 2=20 3=12 4=13 5=17
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      940.846µs
├─ Worst:     4.291024ms
├─ Completed: 23.338122ms
├─ Workers:   0=20 1=18 2=19 3=16 4=12 5=15
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      869.69µs
├─ Worst:     3.799843ms
├─ Completed: 16.36601ms
├─ Workers:   0=21 1=17 2=21 3=12 4=12 5=17
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.206284ms
├─ Worst:     15.513877ms
├─ Completed: 55.031548ms
├─ Workers:   0=17 1=19 2=21 3=16 4=12 5=15
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      785.313µs
├─ Worst:     4.676784ms
├─ Completed: 16.38551ms
├─ Workers:   0=22 1=9 2=9 3=37 4=16 5=7
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      681.876µs
├─ Worst:     3.240171ms
├─ Completed: 14.818841ms
├─ Workers:   0=19 1=24 2=25 3=18 4=5 5=9
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.669945ms
├─ Worst:     17.739949ms
├─ Completed: 72.825069ms
├─ Workers:   0=15 1=20 2=23 3=14 4=7 5=21
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.364565ms
├─ Worst:     13.741978ms
├─ Completed: 51.094107ms
├─ Workers:   0=22 1=17 2=20 3=12 4=11 5=18
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.098034ms
├─ Worst:     4.850736ms
├─ Completed: 23.646255ms
├─ Workers:   0=8 1=8 2=5 3=30 4=15 5=34
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      9.296121ms
├─ Worst:     104.848522ms
├─ Completed: 389.373101ms
├─ Workers:   0=10 1=12 2=17 3=22 4=12 5=27
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.024362ms
├─ Worst:     4.020855ms
├─ Completed: 20.040124ms
├─ Workers:   2=4 3=5 4=89 5=2
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      4.542191ms
├─ Worst:     28.072493ms
├─ Completed: 116.47942ms
├─ Workers:   0=21 1=15 2=22 3=12 4=13 5=17
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      577.981µs
├─ Worst:     2.630342ms
├─ Completed: 12.515461ms
├─ Workers:   0=16 1=19 2=21 3=15 4=10 5=19
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      7.029557ms
├─ Worst:     43.271485ms
├─ Completed: 209.310102ms
├─ Workers:   0=19 1=19 2=20 3=12 4=13 5=17
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      647.595µs
├─ Worst:     3.847535ms
├─ Completed: 17.217182ms
├─ Workers:   0=20 1=18 2=19 3=16 4=12 5=15
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      4.80037ms
├─ Worst:     27.086899ms
├─ Completed: 154.153935ms
├─ Workers:   0=21 1=17 2=21 3=12 4=12 5=17
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.02857ms
├─ Worst:     5.602588ms
├─ Completed: 24.12694ms
├─ Workers:   0=17 1=19 2=21 3=16 4=12 5=15
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      5.977744ms
├─ Worst:     60.382708ms
├─ Completed: 244.064648ms
├─ Workers:   0=22 1=9 2=9 3=37 4=16 5=7
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      915.75µs
├─ Worst:     4.270954ms
├─ Completed: 22.512418ms
├─ Workers:   0=19 1=24 2=25 3=18 4=5 5=9
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      423.498µs
├─ Worst:     5.245901ms
├─ Completed: 594.850068ms
├─ Workers:   0=152 1=145 2=172 3=150 4=194 5=187
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      25.040015ms
├─ Worst:     81.556099ms
├─ Completed: 83.134236ms
├─ Workers:   0=150 1=143 2=167 3=181 4=190 5=169
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      38.967162ms
├─ Worst:     95.451387ms
├─ Completed: 98.339818ms
├─ Workers:   0=179 1=163 2=191 3=158 4=149 5=160
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.849466ms
├─ Worst:     244.13142ms
├─ Completed: 245.540562ms
├─ Workers:   0=179 1=163 2=191 3=158 4=149 5=160
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.053898ms
├─ Worst:     4.725853ms
├─ Completed: 21.756044ms
├─ Workers:   0=16 1=18 2=11 3=24 4=9 5=22
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      843.589µs
├─ Worst:     4.220757ms
├─ Completed: 21.301654ms
├─ Workers:   0=14 1=4 2=19 3=22 4=18 5=23
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.038595ms
├─ Worst:     9.424314ms
├─ Completed: 40.592232ms
├─ Workers:   0=1 1=12 2=6 3=17 4=51 5=13
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.396716ms
├─ Worst:     6.224313ms
├─ Completed: 29.657029ms
├─ Workers:   0=24 1=19 2=11 3=10 4=14 5=22
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      614.733µs
├─ Worst:     4.832243ms
├─ Completed: 18.095425ms
├─ Workers:   0=23 1=20 2=17 3=6 4=16 5=18
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.788286ms
├─ Worst:     31.271114ms
├─ Completed: 118.813685ms
├─ Workers:   0=16 1=16 2=23 3=16 4=8 5=21
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      569.874µs
├─ Worst:     5.270748ms
├─ Completed: 28.203595ms
├─ Workers:   0=18 1=16 2=22 3=6 4=11 5=27
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.093968ms
├─ Worst:     3.90616ms
├─ Completed: 23.902877ms
├─ Workers:   0=18 1=16 2=21 3=17 4=5 5=23
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.588774ms
├─ Worst:     33.689069ms
├─ Completed: 122.00381ms
├─ Workers:   0=19 1=17 2=26 3=21 4=5 5=12
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.061384ms
├─ Worst:     4.742237ms
├─ Completed: 27.372135ms
├─ Workers:   0=16 1=18 2=29 3=10 4=10 5=17
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.163564ms
├─ Worst:     4.483826ms
├─ Completed: 26.752517ms
├─ Workers:   0=21 1=20 2=16 3=22 4=16 5=5
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      3.328165ms
├─ Worst:     45.116489ms
├─ Completed: 223.693483ms
├─ Workers:   0=4 1=4 2=8 3=32 4=52
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      2.836518ms
├─ Worst:     50.227575ms
├─ Completed: 187.640269ms
├─ Workers:   0=20 1=17 2=18 3=18 4=12 5=15
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      796.918µs
├─ Worst:     6.876682ms
├─ Completed: 22.661755ms
├─ Workers:   0=16 1=18 2=11 3=24 4=9 5=22
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      30.031497ms
├─ Worst:     166.153185ms
├─ Completed: 847.167568ms
├─ Workers:   0=14 1=4 2=19 3=22 4=18 5=23
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.110474ms
├─ Worst:     5.086449ms
├─ Completed: 27.801596ms
├─ Workers:   0=1 1=12 2=6 3=17 4=51 5=13
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      9.300085ms
├─ Worst:     68.911192ms
├─ Completed: 310.562913ms
├─ Workers:   0=24 1=19 2=11 3=10 4=14 5=22
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.165226ms
├─ Worst:     4.458778ms
├─ Completed: 27.013933ms
├─ Workers:   0=23 1=20 2=17 3=6 4=16 5=18
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      14.795875ms
├─ Worst:     144.262866ms
├─ Completed: 569.964766ms
├─ Workers:   0=16 1=16 2=23 3=16 4=8 5=21
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      917.912µs
├─ Worst:     6.325807ms
├─ Completed: 27.05778ms
├─ Workers:   0=18 1=16 2=22 3=6 4=11 5=27
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      9.017207ms
├─ Worst:     73.774344ms
├─ Completed: 347.682121ms
├─ Workers:   0=18 1=16 2=21 3=17 4=5 5=23
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.182353ms
├─ Worst:     5.67423ms
├─ Completed: 27.889721ms
├─ Workers:   0=19 1=17 2=26 3=21 4=5 5=12
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      16.945563ms
├─ Worst:     178.783697ms
├─ Completed: 598.376487ms
├─ Workers:   0=16 1=18 2=29 3=10 4=10 5=17
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      744.027µs
├─ Worst:     4.286917ms
├─ Completed: 18.667322ms
├─ Workers:   0=21 1=20 2=16 3=22 4=16 5=5
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      451.634µs
├─ Worst:     3.043523ms
├─ Completed: 696.005143ms
├─ Workers:   0=154 1=142 2=156 3=168 4=196 5=184
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      38.834989ms
├─ Worst:     255.651187ms
├─ Completed: 257.004118ms
├─ Workers:   0=158 1=149 2=161 3=182 4=203 5=147
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.383482ms
├─ Worst:     267.207472ms
├─ Completed: 268.792013ms
├─ Workers:   0=174 1=156 2=203 3=152 4=134 5=181
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      36.16469ms
├─ Worst:     89.583703ms
├─ Completed: 91.167534ms
├─ Workers:   0=174 1=156 2=203 3=152 4=134 5=181
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      739.881µs
├─ Worst:     7.394728ms
├─ Completed: 25.941117ms
├─ Workers:   0=22 1=24 2=12 3=18 4=5 5=19
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      780.393µs
├─ Worst:     4.950944ms
├─ Completed: 20.36838ms
├─ Workers:   0=13 1=17 2=12 3=21 4=19 5=18
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.053306ms
├─ Worst:     6.936533ms
├─ Completed: 40.987301ms
├─ Workers:   0=1 3=30 4=69
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.388124ms
├─ Worst:     9.472646ms
├─ Completed: 36.604228ms
├─ Workers:   0=26 1=18 2=15 3=10 4=8 5=23
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      857.931µs
├─ Worst:     5.685316ms
├─ Completed: 23.107051ms
├─ Workers:   0=18 1=18 2=17 3=13 4=11 5=23
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      14.973955ms
├─ Worst:     69.078426ms
├─ Completed: 374.449861ms
├─ Workers:   0=20 1=18 2=21 3=12 4=9 5=20
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      894.796µs
├─ Worst:     3.467024ms
├─ Completed: 18.593761ms
├─ Workers:   0=21 1=15 2=16 3=15 4=10 5=23
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      661.131µs
├─ Worst:     6.909211ms
├─ Completed: 18.836339ms
├─ Workers:   0=17 1=16 2=21 3=15 4=13 5=18
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      14.465415ms
├─ Worst:     113.500232ms
├─ Completed: 537.269242ms
├─ Workers:   0=7 1=9 2=34 3=20 4=25 5=5
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      914.146µs
├─ Worst:     3.904537ms
├─ Completed: 18.574021ms
├─ Workers:   0=11 1=10 2=12 3=23 4=31 5=13
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      537.755µs
├─ Worst:     5.899921ms
├─ Completed: 22.745634ms
├─ Workers:   0=12 1=14 2=31 3=8 4=6 5=29
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.631761ms
├─ Worst:     117.467345ms
├─ Completed: 442.000891ms
├─ Workers:   0=18 1=22 2=21 3=15 4=9 5=15
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      11.036938ms
├─ Worst:     99.466363ms
├─ Completed: 368.099005ms
├─ Workers:   0=24 1=16 2=15 3=21 4=12 5=12
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      877.159µs
├─ Worst:     3.268464ms
├─ Completed: 15.014646ms
├─ Workers:   0=22 1=24 2=12 3=18 4=5 5=19
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      66.072821ms
├─ Worst:     326.09997ms
├─ Completed: 1.818889389s
├─ Workers:   0=13 1=17 2=12 3=21 4=19 5=18
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.369526ms
├─ Worst:     5.169675ms
├─ Completed: 26.054489ms
├─ Workers:   0=1 3=30 4=69
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      26.527054ms
├─ Worst:     149.783293ms
├─ Completed: 831.00429ms
├─ Workers:   0=26 1=18 2=15 3=10 4=8 5=23
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.292409ms
├─ Worst:     5.177336ms
├─ Completed: 32.350081ms
├─ Workers:   0=18 1=18 2=17 3=13 4=11 5=23
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      38.943504ms
├─ Worst:     258.123094ms
├─ Completed: 1.1068273s
├─ Workers:   0=20 1=18 2=21 3=12 4=9 5=20
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.131765ms
├─ Worst:     5.882226ms
├─ Completed: 35.971989ms
├─ Workers:   0=21 1=15 2=16 3=15 4=10 5=23
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      34.812063ms
├─ Worst:     214.036456ms
├─ Completed: 859.135776ms
├─ Workers:   0=17 1=16 2=21 3=15 4=13 5=18
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.258378ms
├─ Worst:     7.075584ms
├─ Completed: 39.082443ms
├─ Workers:   0=7 1=9 2=34 3=20 4=25 5=5
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      42.384468ms
├─ Worst:     421.277943ms
├─ Completed: 1.590710519s
├─ Workers:   0=11 1=10 2=12 3=23 4=31 5=13
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.502457ms
├─ Worst:     6.846387ms
├─ Completed: 37.143776ms
├─ Workers:   0=12 1=14 2=31 3=8 4=6 5=29
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      464.865µs
├─ Worst:     6.59196ms
├─ Completed: 756.581364ms
├─ Workers:   0=180 1=164 2=150 3=170 4=165 5=171
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      47.14243ms
├─ Worst:     265.272421ms
├─ Completed: 266.80265ms
├─ Workers:   0=152 1=148 2=169 3=179 4=195 5=157
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.463654ms
├─ Worst:     275.675206ms
├─ Completed: 277.184974ms
├─ Workers:   0=168 1=160 2=194 3=173 4=119 5=186
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.311401ms
├─ Worst:     260.642883ms
├─ Completed: 262.988478ms
├─ Workers:   0=168 1=160 2=194 3=173 4=119 5=186
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      799.912µs
├─ Worst:     7.213321ms
├─ Completed: 23.237859ms
├─ Workers:   0=16 1=24 2=11 3=16 4=21 5=12
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      853.594µs
├─ Worst:     6.262251ms
├─ Completed: 25.872593ms
├─ Workers:   0=25 1=12 2=18 3=8 4=30 5=7
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      854.895µs
├─ Worst:     12.461386ms
├─ Completed: 44.528096ms
├─ Workers:   0=1 1=1 2=4 3=24 4=57 5=13
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.187961ms
├─ Worst:     9.008033ms
├─ Completed: 35.647748ms
├─ Workers:   0=22 1=7 2=9 3=23 4=23 5=16
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.291898ms
├─ Worst:     9.964963ms
├─ Completed: 40.414011ms
├─ Workers:   0=13 1=16 2=11 3=22 4=16 5=22
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      27.227457ms
├─ Worst:     168.47321ms
├─ Completed: 754.2503ms
├─ Workers:   0=16 1=24 2=12 3=25 4=5 5=18
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      747.162µs
├─ Worst:     3.718796ms
├─ Completed: 19.005735ms
├─ Workers:   0=14 1=25 2=8 3=23 4=16 5=14
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.371498ms
├─ Worst:     5.142604ms
├─ Completed: 32.826542ms
├─ Workers:   0=24 1=9 2=25 3=5 4=3 5=34
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      26.402566ms
├─ Worst:     216.754636ms
├─ Completed: 833.603831ms
├─ Workers:   0=19 1=19 2=13 3=26 4=15 5=8
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.434003ms
├─ Worst:     5.519004ms
├─ Completed: 36.87042ms
├─ Workers:   0=10 1=22 2=28 4=7 5=33
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.364449ms
├─ Worst:     5.874654ms
├─ Completed: 38.20896ms
├─ Workers:   0=24 1=14 2=21 3=7 4=8 5=26
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      27.612049ms
├─ Worst:     277.163692ms
├─ Completed: 1.675920985s
├─ Workers:   0=12 1=8 2=58 3=13 4=6 5=3
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      22.008706ms
├─ Worst:     171.606859ms
├─ Completed: 723.70132ms
├─ Workers:   0=14 1=16 2=9 3=29 4=20 5=12
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.41213ms
├─ Worst:     6.302492ms
├─ Completed: 37.567938ms
├─ Workers:   0=16 1=24 2=11 3=16 4=21 5=12
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      134.152413ms
├─ Worst:     937.532704ms
├─ Completed: 4.478186922s
├─ Workers:   0=25 1=12 2=18 3=8 4=30 5=7
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      878.272µs
├─ Worst:     9.246444ms
├─ Completed: 31.113386ms
├─ Workers:   0=1 1=1 2=4 3=24 4=57 5=13
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      49.440553ms
├─ Worst:     326.490723ms
├─ Completed: 1.430225466s
├─ Workers:   0=22 1=7 2=9 3=23 4=23 5=16
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      730.127µs
├─ Worst:     3.650002ms
├─ Completed: 18.100682ms
├─ Workers:   0=13 1=16 2=11 3=22 4=16 5=22
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      78.146179ms
├─ Worst:     456.889919ms
├─ Completed: 2.125783784s
├─ Workers:   0=16 1=24 2=12 3=25 4=5 5=18
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.54345ms
├─ Worst:     5.569271ms
├─ Completed: 38.914139ms
├─ Workers:   0=14 1=25 2=8 3=23 4=16 5=14
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      65.622148ms
├─ Worst:     583.043819ms
├─ Completed: 2.344800287s
├─ Workers:   0=24 1=9 2=25 3=5 4=3 5=34
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.425791ms
├─ Worst:     8.685253ms
├─ Completed: 36.825844ms
├─ Workers:   0=19 1=19 2=13 3=26 4=15 5=8
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      79.329182ms
├─ Worst:     836.538158ms
├─ Completed: 3.823257213s
├─ Workers:   0=10 1=22 2=28 4=7 5=33
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      730.738µs
├─ Worst:     6.893998ms
├─ Completed: 24.245016ms
├─ Workers:   0=24 1=14 2=21 3=7 4=8 5=26
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      18.820323ms
├─ Worst:     423.524619ms
├─ Completed: 424.786972ms
├─ Workers:   0=68 1=61 2=100 3=90 4=134 5=47
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      16.322158ms
├─ Worst:     299.42373ms
├─ Completed: 300.652542ms
├─ Workers:   0=89 1=81 2=65 3=98 4=63 5=104
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.631719ms
├─ Worst:     75.009035ms
├─ Completed: 328.511966ms
├─ Workers:   0=98 1=89 2=93 3=62 4=59 5=99
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      2.590126ms
├─ Worst:     97.460422ms
├─ Completed: 328.892192ms
├─ Workers:   0=53 1=57 2=115 3=98 4=131 5=46
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.581071ms
├─ Worst:     9.213204ms
├─ Completed: 2.060078339s
├─ Workers:   0=95 1=90 2=61 3=87 4=60 5=107
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      2.556885ms
├─ Worst:     8.275432ms
├─ Completed: 1.88228968s
├─ Workers:   0=85 1=77 2=93 3=84 4=81 5=80
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      722.976µs
├─ Worst:     5.652006ms
├─ Completed: 23.906903ms
├─ Workers:   0=6 1=6 2=29 3=20 4=32 5=7
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      749.937µs
├─ Worst:     5.650274ms
├─ Completed: 22.065063ms
├─ Workers:   0=15 1=15 2=15 3=19 4=22 5=14
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      433.376µs
├─ Worst:     22.725663ms
├─ Completed: 34.159513ms
├─ Workers:   0=9 1=9 2=29 3=11 4=32 5=10
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      617.067µs
├─ Worst:     7.319094ms
├─ Completed: 23.28485ms
├─ Workers:   0=15 1=15 2=19 3=21 4=14 5=16
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      661.012µs
├─ Worst:     6.238013ms
├─ Completed: 21.377911ms
├─ Workers:   0=17 1=26 3=17 4=16 5=24
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      537.553µs
├─ Worst:     10.257176ms
├─ Completed: 24.810363ms
├─ Workers:   0=27 1=10 3=23 4=7 5=33
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      377.642µs
├─ Worst:     11.636246ms
├─ Completed: 20.762316ms
├─ Workers:   0=21 1=17 2=17 3=13 4=21 5=11
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      508.721µs
├─ Worst:     9.988548ms
├─ Completed: 22.124803ms
├─ Workers:   0=15 1=22 2=25 3=13 4=2 5=23
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      540.009µs
├─ Worst:     10.043732ms
├─ Completed: 21.636311ms
├─ Workers:   0=17 1=23 2=16 3=12 4=9 5=23
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      502.813µs
├─ Worst:     9.940416ms
├─ Completed: 19.483551ms
├─ Workers:   0=15 1=18 2=15 3=15 4=14 5=23
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      52.749257ms
├─ Worst:     2.415792163s
├─ Completed: 6.279703022s
├─ Workers:   0=30 1=9 2=20 3=9 4=13 5=19
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      50.878983ms
├─ Worst:     8.678337121s
├─ Completed: 14.621420017s
├─ Workers:   0=15 1=16 2=15 3=24 4=15 5=15
└─ Errors:    0
```

---------------------------------------------------
Completed!
