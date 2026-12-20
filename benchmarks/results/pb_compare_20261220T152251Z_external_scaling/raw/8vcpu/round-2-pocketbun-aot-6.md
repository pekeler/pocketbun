# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-8vcpu-pocketbun-aot-6
- timestamp: 2026-12-20T14:51:15.627Z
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
┌─ Best:      491.09µs
├─ Worst:     4.165613ms
├─ Completed: 10.298949ms
├─ Workers:   0=10 1=5 2=10 3=7 4=9 5=9
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      647.746µs
├─ Worst:     4.546667ms
├─ Completed: 12.904814ms
├─ Workers:   0=10 1=8 2=8 3=7 4=9 5=8
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      461.786µs
├─ Worst:     2.468437ms
├─ Completed: 5.866915ms
├─ Workers:   0=7 1=4 2=5 3=4 4=2 5=3
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      339.172µs
├─ Worst:     2.600276ms
├─ Completed: 5.085099ms
├─ Workers:   0=3 1=5 2=8 3=2 4=5 5=2
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      107.946685ms
├─ Worst:     1.645052821s
├─ Completed: 1.945171511s
├─ Workers:   0=25 1=62 2=45 3=42 4=29 5=47
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      107.363847ms
├─ Worst:     862.428682ms
├─ Completed: 1.948921949s
├─ Workers:   0=37 1=40 2=36 3=40 4=41 5=56
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      8.886163ms
├─ Worst:     89.825905ms
├─ Completed: 439.468978ms
├─ Workers:   0=816 1=849 2=872 3=801 4=800 5=862
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      3.849578ms
├─ Worst:     135.860042ms
├─ Completed: 425.630899ms
├─ Workers:   0=819 1=850 2=912 3=796 4=767 5=856
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      3.465559ms
├─ Worst:     475.466229ms
├─ Completed: 710.13319ms
├─ Workers:   0=1950 1=2237 2=2294 3=1578 4=2072 5=2369
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      414.874µs
├─ Worst:     652.489009ms
├─ Completed: 730.197535ms
├─ Workers:   0=1679 1=1880 2=3030 3=2313 4=2342 5=1256
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      9.434518ms
├─ Worst:     165.532607ms
├─ Completed: 2.00448193s
├─ Workers:   0=4054 1=4263 2=4482 3=4017 4=3955 5=4229
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      8.807884ms
├─ Worst:     304.364124ms
├─ Completed: 1.861080934s
├─ Workers:   0=4151 1=4021 2=4512 3=3982 4=3994 5=4340
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      5.551811ms
├─ Worst:     940.770212ms
├─ Completed: 2.549002492s
├─ Workers:   0=8415 1=8754 2=9184 3=6146 4=8386 5=9115
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      336.156µs
├─ Worst:     605.532765ms
├─ Completed: 2.736161118s
├─ Workers:   0=8723 1=8900 2=7106 3=8429 4=7933 5=8909
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      242.535161ms
├─ Worst:     1.930056118s
├─ Completed: 1.930753358s
├─ Workers:   0=59 1=63 2=43 3=28 4=48 5=9
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      60.777279ms
├─ Worst:     130.42708ms
├─ Completed: 1.987753619s
├─ Workers:   0=64 1=74 2=21 3=33 4=36 5=22
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      30.553372ms
├─ Worst:     57.255655ms
├─ Completed: 59.275426ms
├─ Workers:   0=142 1=143 2=195 3=173 4=163 5=184
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.243434ms
├─ Worst:     14.795672ms
├─ Completed: 66.530652ms
├─ Workers:   0=144 1=155 2=186 3=160 4=153 5=202
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/bfwdjp692pfjd3j`]
```
┌─ Best:      1.050161ms
├─ Worst:     14.030729ms
├─ Completed: 69.25761ms
├─ Workers:   0=171 1=177 2=177 3=176 4=165 5=134
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/bfwdjp692pfjd3j`]
```
┌─ Best:      32.885133ms
├─ Worst:     62.963301ms
├─ Completed: 64.936551ms
├─ Workers:   0=176 1=197 2=151 3=161 4=169 5=146
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      324.899µs
├─ Worst:     2.374066ms
├─ Completed: 632.114887ms
├─ Workers:   0=171 1=157 2=193 3=143 4=145 5=191
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      34.182798ms
├─ Worst:     96.590752ms
├─ Completed: 98.227697ms
├─ Workers:   0=165 1=166 2=180 3=154 4=160 5=175
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      31.582232ms
├─ Worst:     90.255442ms
├─ Completed: 91.915842ms
├─ Workers:   0=182 1=164 2=174 3=166 4=157 5=157
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      45.633041ms
├─ Worst:     266.863169ms
├─ Completed: 268.707004ms
├─ Workers:   0=183 1=166 2=171 3=158 4=173 5=149
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      746.083µs
├─ Worst:     6.494331ms
├─ Completed: 18.996057ms
├─ Workers:   0=10 1=13 2=17 3=31 4=16 5=13
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      738.672µs
├─ Worst:     4.014705ms
├─ Completed: 20.092769ms
├─ Workers:   0=1 1=26 2=26 3=3 4=1 5=43
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      823.029µs
├─ Worst:     6.537334ms
├─ Completed: 24.873578ms
├─ Workers:   0=9 1=13 2=18 3=23 4=20 5=17
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.01647ms
├─ Worst:     5.738902ms
├─ Completed: 28.634382ms
├─ Workers:   0=8 1=16 2=19 3=14 4=24 5=19
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.421742ms
├─ Worst:     5.000451ms
├─ Completed: 29.98697ms
├─ Workers:   0=9 1=13 2=19 3=19 4=21 5=19
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.690416ms
├─ Worst:     19.035668ms
├─ Completed: 61.218993ms
├─ Workers:   0=13 1=15 2=13 3=25 4=21 5=13
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.060658ms
├─ Worst:     5.082785ms
├─ Completed: 30.425179ms
├─ Workers:   0=9 1=15 2=24 3=17 4=13 5=22
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.066636ms
├─ Worst:     4.336961ms
├─ Completed: 25.745562ms
├─ Workers:   0=4 1=17 2=19 3=21 4=21 5=18
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.757396ms
├─ Worst:     16.083721ms
├─ Completed: 59.433024ms
├─ Workers:   0=19 1=31 2=25 3=4 4=8 5=13
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.494862ms
├─ Worst:     4.244783ms
├─ Completed: 25.229785ms
├─ Workers:   0=22 1=18 2=9 3=14 4=24 5=13
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      965.834µs
├─ Worst:     4.248819ms
├─ Completed: 17.495328ms
├─ Workers:   0=77 1=5 2=12 3=2 4=3 5=1
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.365607ms
├─ Worst:     16.311774ms
├─ Completed: 70.425609ms
├─ Workers:   0=13 1=23 2=13 3=19 4=18 5=14
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.239537ms
├─ Worst:     11.485747ms
├─ Completed: 43.224745ms
├─ Workers:   0=10 1=13 2=17 3=32 4=15 5=13
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.188421ms
├─ Worst:     6.037993ms
├─ Completed: 35.975969ms
├─ Workers:   0=1 1=26 2=26 3=3 4=2 5=42
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      9.756913ms
├─ Worst:     72.460153ms
├─ Completed: 321.079887ms
├─ Workers:   0=9 1=14 2=19 3=22 4=19 5=17
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.091284ms
├─ Worst:     5.434083ms
├─ Completed: 32.235817ms
├─ Workers:   0=9 1=16 2=18 3=14 4=24 5=19
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      3.717088ms
├─ Worst:     31.618317ms
├─ Completed: 127.383635ms
├─ Workers:   0=9 1=13 2=19 3=19 4=21 5=19
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.198815ms
├─ Worst:     5.359481ms
├─ Completed: 34.363991ms
├─ Workers:   0=13 1=14 2=13 3=26 4=21 5=13
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      6.038083ms
├─ Worst:     35.576727ms
├─ Completed: 189.211066ms
├─ Workers:   0=8 1=15 2=25 3=16 4=14 5=22
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      855.849µs
├─ Worst:     6.13504ms
├─ Completed: 16.854061ms
├─ Workers:   0=4 1=17 2=19 3=21 4=20 5=19
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      4.539836ms
├─ Worst:     50.37936ms
├─ Completed: 189.709096ms
├─ Workers:   0=20 1=31 2=25 3=4 4=8 5=12
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.40146ms
├─ Worst:     8.046397ms
├─ Completed: 43.133106ms
├─ Workers:   0=22 1=18 2=9 3=14 4=24 5=13
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      6.035609ms
├─ Worst:     62.159099ms
├─ Completed: 428.338713ms
├─ Workers:   0=76 1=6 2=12 3=2 4=3 5=1
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.324946ms
├─ Worst:     6.967382ms
├─ Completed: 34.081235ms
├─ Workers:   0=13 1=22 2=12 3=20 4=19 5=14
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      447.033µs
├─ Worst:     4.399787ms
├─ Completed: 673.418509ms
├─ Workers:   0=106 1=177 2=191 3=170 4=167 5=189
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.145409ms
├─ Worst:     78.811357ms
├─ Completed: 80.91753ms
├─ Workers:   0=151 1=157 2=180 3=175 4=158 5=179
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      31.591326ms
├─ Worst:     261.516607ms
├─ Completed: 262.623844ms
├─ Workers:   0=188 1=105 2=214 3=122 4=171 5=200
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      51.049419ms
├─ Worst:     275.425872ms
├─ Completed: 277.131882ms
├─ Workers:   0=185 1=95 2=197 3=145 4=177 5=201
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      758.382µs
├─ Worst:     4.839378ms
├─ Completed: 18.828535ms
├─ Workers:   0=14 1=20 2=21 3=21 4=14 5=10
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      651.111µs
├─ Worst:     4.4159ms
├─ Completed: 30.070734ms
├─ Workers:   1=66 2=1 3=31 4=2
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      992.605µs
├─ Worst:     6.663124ms
├─ Completed: 31.864797ms
├─ Workers:   0=18 1=41 2=23 3=10 4=1 5=7
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      978.222µs
├─ Worst:     7.851284ms
├─ Completed: 33.911449ms
├─ Workers:   0=23 1=11 2=27 3=15 4=8 5=16
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      712.293µs
├─ Worst:     4.480998ms
├─ Completed: 17.480795ms
├─ Workers:   0=21 1=10 2=26 3=12 4=10 5=21
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.217706ms
├─ Worst:     28.641704ms
├─ Completed: 117.451199ms
├─ Workers:   0=22 1=10 2=30 3=16 4=8 5=14
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      625.433µs
├─ Worst:     3.812151ms
├─ Completed: 16.915844ms
├─ Workers:   0=27 1=10 2=26 3=16 4=7 5=14
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      708.386µs
├─ Worst:     3.557056ms
├─ Completed: 16.5871ms
├─ Workers:   0=25 1=10 2=18 3=14 4=14 5=19
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.289137ms
├─ Worst:     38.545067ms
├─ Completed: 142.723468ms
├─ Workers:   0=11 1=10 2=7 3=29 4=15 5=28
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      783.7µs
├─ Worst:     3.726782ms
├─ Completed: 17.684953ms
├─ Workers:   0=11 1=8 2=9 3=7 4=21 5=44
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      718.392µs
├─ Worst:     3.537608ms
├─ Completed: 16.298135ms
├─ Workers:   0=5 1=7 2=4 3=8 4=63 5=13
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      4.213105ms
├─ Worst:     68.816345ms
├─ Completed: 246.510137ms
├─ Workers:   0=15 1=3 2=21 3=10 4=29 5=22
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      3.105958ms
├─ Worst:     34.803213ms
├─ Completed: 133.936614ms
├─ Workers:   0=21 1=9 2=26 3=23 4=8 5=13
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      730.14µs
├─ Worst:     3.139679ms
├─ Completed: 15.318339ms
├─ Workers:   1=52 2=2 3=37 4=9
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      29.956563ms
├─ Worst:     281.970369ms
├─ Completed: 1.730807225s
├─ Workers:   0=11 1=65 2=15 3=6 5=3
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      683.429µs
├─ Worst:     3.81107ms
├─ Completed: 15.812614ms
├─ Workers:   0=25 1=12 2=24 3=16 4=7 5=16
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      8.894845ms
├─ Worst:     95.305638ms
├─ Completed: 345.560022ms
├─ Workers:   0=23 1=9 2=27 3=11 4=10 5=20
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      736.169µs
├─ Worst:     3.514723ms
├─ Completed: 14.898396ms
├─ Workers:   0=20 1=12 2=28 3=16 4=7 5=17
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      15.103887ms
├─ Worst:     170.893109ms
├─ Completed: 634.297983ms
├─ Workers:   0=25 1=7 2=32 3=16 4=8 5=12
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      606.052µs
├─ Worst:     3.537648ms
├─ Completed: 17.961549ms
├─ Workers:   0=21 1=14 2=24 3=14 4=10 5=17
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      8.757639ms
├─ Worst:     139.294914ms
├─ Completed: 519.212538ms
├─ Workers:   0=20 3=27 4=19 5=34
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      946.666µs
├─ Worst:     6.878819ms
├─ Completed: 30.753013ms
├─ Workers:   0=13 1=18 2=16 3=13 4=16 5=24
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      12.39745ms
├─ Worst:     202.574911ms
├─ Completed: 875.013103ms
├─ Workers:   0=4 1=7 2=2 3=5 4=61 5=21
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.301189ms
├─ Worst:     6.161009ms
├─ Completed: 35.896027ms
├─ Workers:   0=9 1=1 2=13 3=13 4=34 5=30
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      463.257µs
├─ Worst:     5.377459ms
├─ Completed: 719.592895ms
├─ Workers:   0=186 1=200 2=203 3=179 4=87 5=145
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.682088ms
├─ Worst:     259.116832ms
├─ Completed: 260.3508ms
├─ Workers:   0=157 1=182 2=190 3=150 4=163 5=158
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      31.754981ms
├─ Worst:     267.708079ms
├─ Completed: 269.216873ms
├─ Workers:   0=177 1=116 2=191 3=163 4=160 5=193
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.715675ms
├─ Worst:     267.406806ms
├─ Completed: 270.604732ms
├─ Workers:   0=179 1=118 2=192 3=171 4=158 5=182
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.263032ms
├─ Worst:     6.189301ms
├─ Completed: 29.554919ms
├─ Workers:   0=22 1=14 2=12 3=14 4=16 5=22
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      797.39µs
├─ Worst:     5.913245ms
├─ Completed: 28.366268ms
├─ Workers:   1=41 2=17 3=14 4=19 5=9
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.403023ms
├─ Worst:     9.634951ms
├─ Completed: 44.189287ms
├─ Workers:   0=17 1=41 2=8 3=11 4=12 5=11
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.083922ms
├─ Worst:     6.475402ms
├─ Completed: 27.879756ms
├─ Workers:   0=26 1=11 2=15 3=12 4=17 5=19
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      826.865µs
├─ Worst:     5.946405ms
├─ Completed: 23.832882ms
├─ Workers:   0=18 1=12 2=16 3=13 4=15 5=26
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      13.653732ms
├─ Worst:     83.263361ms
├─ Completed: 403.148098ms
├─ Workers:   0=10 1=10 2=22 3=13 4=19 5=26
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.254339ms
├─ Worst:     5.652983ms
├─ Completed: 33.565939ms
├─ Workers:   0=22 1=6 2=20 3=18 4=15 5=19
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.123792ms
├─ Worst:     4.94619ms
├─ Completed: 33.166097ms
├─ Workers:   0=11 1=4 2=23 3=28 4=9 5=25
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      13.549125ms
├─ Worst:     133.29018ms
├─ Completed: 617.194897ms
├─ Workers:   0=13 1=11 2=28 3=23 4=22 5=3
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.40734ms
├─ Worst:     7.718653ms
├─ Completed: 41.429331ms
├─ Workers:   0=16 1=24 2=14 3=19 4=20 5=7
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      820.375µs
├─ Worst:     5.845374ms
├─ Completed: 33.235632ms
├─ Workers:   0=12 1=15 2=21 3=14 4=11 5=27
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.698589ms
├─ Worst:     127.750799ms
├─ Completed: 420.301411ms
├─ Workers:   0=30 1=15 2=17 3=13 4=11 5=14
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      11.039656ms
├─ Worst:     79.233754ms
├─ Completed: 361.659227ms
├─ Workers:   0=24 1=11 2=19 3=15 4=18 5=13
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      788.317µs
├─ Worst:     5.249596ms
├─ Completed: 31.93292ms
├─ Workers:   0=3 1=19 2=17 3=18 4=20 5=23
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      67.473083ms
├─ Worst:     682.508617ms
├─ Completed: 4.460527343s
├─ Workers:   0=10 1=65 2=3 3=7 4=11 5=4
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      733.966µs
├─ Worst:     3.698019ms
├─ Completed: 14.59471ms
├─ Workers:   0=22 1=14 2=15 3=15 4=17 5=17
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      26.060145ms
├─ Worst:     183.325102ms
├─ Completed: 823.168439ms
├─ Workers:   0=24 1=8 2=15 3=12 4=18 5=23
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      790.48µs
├─ Worst:     7.625353ms
├─ Completed: 35.37247ms
├─ Workers:   0=10 1=14 2=21 3=14 4=14 5=27
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      39.359614ms
├─ Worst:     223.772414ms
├─ Completed: 1.044038812s
├─ Workers:   0=17 1=4 2=23 3=16 4=18 5=22
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.1219ms
├─ Worst:     6.097052ms
├─ Completed: 36.576392ms
├─ Workers:   0=20 1=8 2=18 3=19 4=13 5=22
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      35.550208ms
├─ Worst:     240.179944ms
├─ Completed: 1.305012871s
├─ Workers:   0=6 1=7 2=21 3=33 4=19 5=14
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      954.477µs
├─ Worst:     7.220063ms
├─ Completed: 29.866398ms
├─ Workers:   0=22 1=23 2=24 3=9 4=21 5=1
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      42.700025ms
├─ Worst:     291.740564ms
├─ Completed: 1.393678559s
├─ Workers:   0=7 1=14 2=23 3=23 4=8 5=25
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.327309ms
├─ Worst:     8.891651ms
├─ Completed: 37.183136ms
├─ Workers:   0=27 1=16 2=18 3=13 4=11 5=15
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      490.228µs
├─ Worst:     3.926562ms
├─ Completed: 727.016014ms
├─ Workers:   0=157 1=171 2=180 3=160 4=160 5=172
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      42.405872ms
├─ Worst:     272.742512ms
├─ Completed: 273.753764ms
├─ Workers:   0=170 1=180 2=162 3=145 4=160 5=183
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      39.675839ms
├─ Worst:     267.623322ms
├─ Completed: 269.687741ms
├─ Workers:   0=152 1=171 2=188 3=165 4=158 5=166
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.397316ms
├─ Worst:     75.549896ms
├─ Completed: 77.526283ms
├─ Workers:   0=152 1=171 2=186 3=157 4=158 5=176
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.71974ms
├─ Worst:     7.993899ms
├─ Completed: 33.319047ms
├─ Workers:   0=8 1=17 2=20 3=21 4=16 5=18
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      791.772µs
├─ Worst:     6.537535ms
├─ Completed: 24.088637ms
├─ Workers:   0=17 1=17 2=12 3=19 4=19 5=16
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.080507ms
├─ Worst:     8.882446ms
├─ Completed: 34.699096ms
├─ Workers:   0=27 1=12 2=14 3=22 4=11 5=14
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.203583ms
├─ Worst:     8.022741ms
├─ Completed: 26.511394ms
├─ Workers:   0=9 1=18 2=17 3=23 4=15 5=18
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.334419ms
├─ Worst:     8.500301ms
├─ Completed: 36.789884ms
├─ Workers:   0=9 1=18 2=18 3=19 4=18 5=18
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      26.441831ms
├─ Worst:     124.103687ms
├─ Completed: 686.111414ms
├─ Workers:   0=8 1=19 2=18 3=20 4=20 5=15
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.342151ms
├─ Worst:     5.301974ms
├─ Completed: 29.067925ms
├─ Workers:   0=10 1=14 2=15 3=29 4=14 5=18
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.272607ms
├─ Worst:     4.553808ms
├─ Completed: 28.000227ms
├─ Workers:   0=6 1=18 2=17 3=24 4=18 5=17
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      25.427193ms
├─ Worst:     194.019518ms
├─ Completed: 724.767227ms
├─ Workers:   0=5 1=19 2=19 3=21 4=19 5=17
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.352146ms
├─ Worst:     5.874427ms
├─ Completed: 35.3266ms
├─ Workers:   0=8 1=22 2=23 3=1 4=21 5=25
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      950.642µs
├─ Worst:     6.245526ms
├─ Completed: 35.449495ms
├─ Workers:   0=8 1=23 2=24 4=22 5=23
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      27.560535ms
├─ Worst:     259.596555ms
├─ Completed: 1.604659939s
├─ Workers:   0=51 1=11 2=24 5=14
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      22.462478ms
├─ Worst:     228.003937ms
├─ Completed: 1.115755545s
├─ Workers:   0=40 1=8 2=14 3=11 4=13 5=14
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.260719ms
├─ Worst:     5.495997ms
├─ Completed: 33.811058ms
├─ Workers:   0=9 1=16 2=16 3=25 4=16 5=18
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      138.120215ms
├─ Worst:     1.381620508s
├─ Completed: 5.811233227s
├─ Workers:   0=37 1=16 2=9 3=18 4=11 5=9
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      736.97µs
├─ Worst:     7.201025ms
├─ Completed: 24.035947ms
├─ Workers:   0=8 1=18 2=18 3=21 4=15 5=20
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      49.133214ms
├─ Worst:     354.617874ms
├─ Completed: 1.458372096s
├─ Workers:   0=9 1=18 2=17 3=22 4=17 5=17
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      748.066µs
├─ Worst:     3.262984ms
├─ Completed: 16.535881ms
├─ Workers:   0=9 1=17 2=19 3=16 4=20 5=19
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      77.447673ms
├─ Worst:     643.710649ms
├─ Completed: 2.42644212s
├─ Workers:   0=8 1=16 2=15 3=30 4=17 5=14
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.074438ms
├─ Worst:     3.638379ms
├─ Completed: 18.510006ms
├─ Workers:   0=8 1=18 2=17 3=25 4=16 5=16
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      68.701312ms
├─ Worst:     413.41397ms
├─ Completed: 1.774294494s
├─ Workers:   0=6 1=19 2=16 3=22 4=20 5=17
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.722645ms
├─ Worst:     7.253294ms
├─ Completed: 34.298613ms
├─ Workers:   0=6 1=20 2=24 3=9 4=20 5=21
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      81.735051ms
├─ Worst:     413.080057ms
├─ Completed: 2.159058778s
├─ Workers:   0=10 1=22 2=22 4=21 5=25
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      724.742µs
├─ Worst:     4.121487ms
├─ Completed: 20.66393ms
├─ Workers:   0=15 1=20 2=34 4=8 5=23
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      26.550223ms
├─ Worst:     1.721370483s
├─ Completed: 1.722564821s
├─ Workers:   0=137 1=69 2=68 3=88 4=67 5=71
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      19.28365ms
├─ Worst:     1.177626019s
├─ Completed: 1.17880175s
├─ Workers:   0=37 1=89 2=88 3=111 4=89 5=86
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      8.493581ms
├─ Worst:     435.975766ms
├─ Completed: 1.270239944s
├─ Workers:   0=64 1=117 2=115 3=36 4=75 5=93
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      8.597658ms
├─ Worst:     528.185171ms
├─ Completed: 1.438743955s
├─ Workers:   0=138 1=50 2=54 3=111 4=76 5=71
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      8.929708ms
├─ Worst:     17.190129ms
├─ Completed: 5.373265019s
├─ Workers:   0=33 1=107 2=97 3=60 4=89 5=114
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      8.272047ms
├─ Worst:     14.660338ms
├─ Completed: 5.353901358s
├─ Workers:   0=102 1=63 2=98 3=96 4=69 5=72
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      697.551µs
├─ Worst:     4.773358ms
├─ Completed: 23.158185ms
├─ Workers:   0=21 1=16 2=13 3=21 4=16 5=13
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      576.839µs
├─ Worst:     5.09327ms
├─ Completed: 21.371965ms
├─ Workers:   0=21 1=17 2=13 3=17 4=18 5=14
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      509.117µs
├─ Worst:     10.187612ms
├─ Completed: 21.640679ms
├─ Workers:   0=25 1=22 2=9 3=20 4=15 5=9
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      608.886µs
├─ Worst:     10.679574ms
├─ Completed: 22.754487ms
├─ Workers:   1=24 2=15 3=26 4=21 5=14
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      533.393µs
├─ Worst:     4.886318ms
├─ Completed: 20.746263ms
├─ Workers:   0=3 1=7 2=31 3=11 4=15 5=33
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      557.649µs
├─ Worst:     20.395073ms
├─ Completed: 32.816321ms
├─ Workers:   0=11 1=25 2=19 4=20 5=25
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      611.351µs
├─ Worst:     5.467343ms
├─ Completed: 22.574205ms
├─ Workers:   0=13 1=25 2=17 3=4 4=16 5=25
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      579.032µs
├─ Worst:     6.658747ms
├─ Completed: 19.593797ms
├─ Workers:   0=16 1=25 2=16 3=12 4=13 5=18
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      612.211µs
├─ Worst:     5.87627ms
├─ Completed: 20.59788ms
├─ Workers:   0=16 1=27 2=17 3=13 4=13 5=14
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      575.527µs
├─ Worst:     5.619212ms
├─ Completed: 19.186073ms
├─ Workers:   0=9 1=10 2=47 3=12 4=12 5=10
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      51.542221ms
├─ Worst:     2.708869488s
├─ Completed: 6.509160595s
├─ Workers:   0=18 2=14 3=23 4=25 5=20
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      34.239174ms
├─ Worst:     3.806817764s
├─ Completed: 14.508837631s
├─ Workers:   0=41 1=5 2=5 3=32 4=4 5=13
└─ Errors:    0
```

---------------------------------------------------
Completed!
