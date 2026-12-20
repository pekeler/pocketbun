# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-8vcpu-pocketbun-jit-6
- timestamp: 2026-12-20T14:38:51.464Z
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
┌─ Best:      525.441µs
├─ Worst:     3.987476ms
├─ Completed: 7.209668ms
├─ Workers:   0=12 2=13 3=13 5=12
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      557.831µs
├─ Worst:     4.172884ms
├─ Completed: 10.098671ms
├─ Workers:   0=11 2=14 3=13 4=1 5=11
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      537.7µs
├─ Worst:     5.29179ms
├─ Completed: 10.508286ms
├─ Workers:   0=4 1=5 2=6 3=4 4=2 5=4
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      657.381µs
├─ Worst:     2.860238ms
├─ Completed: 6.302483ms
├─ Workers:   0=3 1=3 2=3 3=5 4=7 5=4
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      119.814276ms
├─ Worst:     1.081054327s
├─ Completed: 1.995857489s
├─ Workers:   0=32 1=43 2=33 3=61 4=41 5=40
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      118.735231ms
├─ Worst:     991.733118ms
├─ Completed: 1.992586784s
├─ Workers:   0=42 1=22 2=58 3=18 4=64 5=46
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      8.358508ms
├─ Worst:     107.981054ms
├─ Completed: 434.128774ms
├─ Workers:   0=883 1=743 2=792 3=885 4=805 5=892
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      9.18275ms
├─ Worst:     139.993308ms
├─ Completed: 439.485242ms
├─ Workers:   0=869 1=748 2=806 3=891 4=830 5=856
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      7.105992ms
├─ Worst:     181.37212ms
├─ Completed: 1.052245657s
├─ Workers:   0=2198 1=1836 2=2015 3=2180 4=2059 5=2212
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.560761ms
├─ Worst:     322.858657ms
├─ Completed: 985.783658ms
├─ Workers:   0=2178 1=1906 2=1959 3=2036 4=2216 5=2205
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      420.293µs
├─ Worst:     837.403969ms
├─ Completed: 1.277780282s
├─ Workers:   0=4286 1=3611 2=4052 3=4377 4=4197 5=4477
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      369.828µs
├─ Worst:     492.789004ms
├─ Completed: 1.429968818s
├─ Workers:   0=4036 1=3943 2=4111 3=3719 4=4707 5=4484
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      1.670876ms
├─ Worst:     815.491545ms
├─ Completed: 2.480560164s
├─ Workers:   0=8599 1=7082 2=8173 3=8493 4=8443 5=9210
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      12.519446ms
├─ Worst:     329.765629ms
├─ Completed: 4.086400587s
├─ Workers:   0=8654 1=7358 2=8044 3=8765 4=8257 5=8922
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      287.669789ms
├─ Worst:     2.000505449s
├─ Completed: 2.000629866s
├─ Workers:   0=46 1=45 2=44 3=36 4=34 5=45
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      61.245244ms
├─ Worst:     134.360304ms
├─ Completed: 2.033781198s
├─ Workers:   0=50 1=55 2=47 3=35 4=32 5=31
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      31.04069ms
├─ Worst:     61.999138ms
├─ Completed: 63.996066ms
├─ Workers:   0=166 1=125 2=151 3=188 4=178 5=192
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.581061ms
├─ Worst:     21.730087ms
├─ Completed: 96.464067ms
├─ Workers:   0=114 1=129 2=185 3=207 4=156 5=209
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/cergwbkl5nvm9n5`]
```
┌─ Best:      1.711117ms
├─ Worst:     19.747863ms
├─ Completed: 90.282688ms
├─ Workers:   0=213 1=170 2=162 3=164 4=135 5=156
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/cergwbkl5nvm9n5`]
```
┌─ Best:      34.728275ms
├─ Worst:     60.529054ms
├─ Completed: 62.77688ms
├─ Workers:   0=199 1=162 2=146 3=154 4=182 5=157
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      387.082µs
├─ Worst:     2.561988ms
├─ Completed: 646.878984ms
├─ Workers:   0=180 1=125 2=156 3=175 4=174 5=190
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      33.624914ms
├─ Worst:     89.270903ms
├─ Completed: 90.422048ms
├─ Workers:   0=116 1=128 2=171 3=192 4=193 5=200
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      32.371206ms
├─ Worst:     85.760146ms
├─ Completed: 87.21089ms
├─ Workers:   0=216 1=179 2=193 3=101 4=128 5=183
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      37.621444ms
├─ Worst:     268.419414ms
├─ Completed: 270.930136ms
├─ Workers:   0=198 1=174 2=193 3=103 4=142 5=190
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      918.453µs
├─ Worst:     6.269142ms
├─ Completed: 25.972328ms
├─ Workers:   0=10 1=12 2=11 3=12 4=32 5=23
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      874.897µs
├─ Worst:     6.050833ms
├─ Completed: 28.288915ms
├─ Workers:   0=15 1=1 2=1 3=32 4=36 5=15
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.092496ms
├─ Worst:     7.220716ms
├─ Completed: 42.246149ms
├─ Workers:   0=9 1=8 2=8 3=65 4=7 5=3
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.363164ms
├─ Worst:     12.255938ms
├─ Completed: 37.320941ms
├─ Workers:   0=20 1=18 2=15 3=13 4=15 5=19
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.213288ms
├─ Worst:     5.88875ms
├─ Completed: 36.425201ms
├─ Workers:   0=19 1=22 2=15 3=11 4=17 5=16
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.656005ms
├─ Worst:     15.607267ms
├─ Completed: 47.786042ms
├─ Workers:   0=18 1=20 2=17 3=11 4=15 5=19
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.071924ms
├─ Worst:     4.841961ms
├─ Completed: 26.068863ms
├─ Workers:   0=18 1=19 2=17 3=9 4=14 5=23
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      896.531µs
├─ Worst:     4.32903ms
├─ Completed: 23.546513ms
├─ Workers:   0=18 1=20 2=16 3=9 4=16 5=21
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.696285ms
├─ Worst:     14.471396ms
├─ Completed: 53.058593ms
├─ Workers:   0=20 1=20 2=17 3=12 4=9 5=22
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      740.865µs
├─ Worst:     4.556502ms
├─ Completed: 22.596644ms
├─ Workers:   0=26 2=34 3=19 4=10 5=11
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      498.09µs
├─ Worst:     3.344527ms
├─ Completed: 15.872326ms
├─ Workers:   0=19 1=15 2=26 3=3 4=12 5=25
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.444205ms
├─ Worst:     17.828802ms
├─ Completed: 65.939604ms
├─ Workers:   0=22 1=20 2=16 3=19 4=12 5=11
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.74631ms
├─ Worst:     10.862671ms
├─ Completed: 48.116039ms
├─ Workers:   0=9 1=12 2=12 3=10 4=25 5=32
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.256111ms
├─ Worst:     5.074022ms
├─ Completed: 32.272146ms
├─ Workers:   0=15 1=13 2=12 3=12 4=31 5=17
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      10.459023ms
├─ Worst:     117.913904ms
├─ Completed: 666.053163ms
├─ Workers:   0=10 3=54 4=27 5=9
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.101188ms
├─ Worst:     4.276931ms
├─ Completed: 26.088643ms
├─ Workers:   0=10 1=12 2=10 3=52 4=10 5=6
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      3.326941ms
├─ Worst:     24.856547ms
├─ Completed: 123.113895ms
├─ Workers:   0=25 1=19 2=16 3=4 4=17 5=19
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.17498ms
├─ Worst:     6.793743ms
├─ Completed: 30.685076ms
├─ Workers:   0=19 1=23 2=15 3=11 4=14 5=18
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      6.230043ms
├─ Worst:     36.226092ms
├─ Completed: 181.427153ms
├─ Workers:   0=16 1=18 2=18 3=11 4=17 5=20
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.119225ms
├─ Worst:     4.777004ms
├─ Completed: 26.639351ms
├─ Workers:   0=18 1=19 2=17 3=9 4=14 5=23
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      4.830615ms
├─ Worst:     29.111165ms
├─ Completed: 155.909851ms
├─ Workers:   0=19 1=23 2=12 3=11 4=15 5=20
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.22804ms
├─ Worst:     6.364276ms
├─ Completed: 30.418955ms
├─ Workers:   0=22 1=13 2=23 3=13 4=6 5=23
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      5.952195ms
├─ Worst:     55.017604ms
├─ Completed: 230.995768ms
├─ Workers:   0=22 1=2 2=38 3=14 4=14 5=10
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.032695ms
├─ Worst:     5.37267ms
├─ Completed: 26.526258ms
├─ Workers:   0=22 1=17 2=19 3=11 4=8 5=23
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      396.798µs
├─ Worst:     3.308143ms
├─ Completed: 637.11058ms
├─ Workers:   0=162 1=158 2=130 3=188 4=185 5=177
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.64411ms
├─ Worst:     262.555001ms
├─ Completed: 263.833686ms
├─ Workers:   0=173 1=134 2=161 3=195 4=169 5=168
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      39.956583ms
├─ Worst:     83.998779ms
├─ Completed: 86.265264ms
├─ Workers:   0=172 1=162 2=156 3=162 4=167 5=181
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      36.995404ms
├─ Worst:     259.845019ms
├─ Completed: 261.739002ms
├─ Workers:   0=173 1=162 2=154 3=162 4=166 5=183
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      797.721µs
├─ Worst:     4.890185ms
├─ Completed: 20.673234ms
├─ Workers:   0=21 1=18 2=17 3=14 4=13 5=17
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      727.356µs
├─ Worst:     4.485525ms
├─ Completed: 21.631766ms
├─ Workers:   0=24 1=7 2=23 3=17 4=11 5=18
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.027528ms
├─ Worst:     7.268216ms
├─ Completed: 28.192496ms
├─ Workers:   0=15 1=2 2=15 3=32 4=21 5=15
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.260708ms
├─ Worst:     7.625784ms
├─ Completed: 29.421848ms
├─ Workers:   0=22 1=16 2=17 3=16 4=6 5=23
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      715.517µs
├─ Worst:     4.163009ms
├─ Completed: 16.079645ms
├─ Workers:   0=27 1=16 2=12 3=18 4=9 5=18
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.412654ms
├─ Worst:     35.338499ms
├─ Completed: 116.440646ms
├─ Workers:   0=11 1=17 2=20 3=16 4=15 5=21
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      827.176µs
├─ Worst:     4.089079ms
├─ Completed: 17.595689ms
├─ Workers:   0=23 1=17 2=11 3=16 4=9 5=24
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      849.439µs
├─ Worst:     3.548494ms
├─ Completed: 16.35542ms
├─ Workers:   0=26 1=14 2=16 3=16 4=7 5=21
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.298512ms
├─ Worst:     26.652248ms
├─ Completed: 99.474025ms
├─ Workers:   0=20 1=19 2=18 3=16 4=8 5=19
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.180308ms
├─ Worst:     5.727476ms
├─ Completed: 35.004926ms
├─ Workers:   0=17 1=21 2=14 3=21 4=11 5=16
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.5273ms
├─ Worst:     7.200824ms
├─ Completed: 38.579889ms
├─ Workers:   1=19 2=22 3=21 4=36 5=2
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.382363ms
├─ Worst:     56.790363ms
├─ Completed: 225.855182ms
├─ Workers:   0=1 1=12 2=11 3=10 4=47 5=19
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      4.238383ms
├─ Worst:     59.478193ms
├─ Completed: 170.236621ms
├─ Workers:   0=21 1=14 2=12 3=14 4=20 5=19
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      763.41µs
├─ Worst:     8.821025ms
├─ Completed: 30.405911ms
├─ Workers:   0=21 1=18 2=19 3=14 4=13 5=15
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      27.309026ms
├─ Worst:     233.61674ms
├─ Completed: 844.100982ms
├─ Workers:   0=23 1=2 2=23 3=18 4=14 5=20
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      618.882µs
├─ Worst:     3.243024ms
├─ Completed: 17.543199ms
├─ Workers:   0=17 1=7 2=14 3=31 4=16 5=15
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      8.564098ms
├─ Worst:     95.330625ms
├─ Completed: 332.544562ms
├─ Workers:   0=23 1=15 2=16 3=17 4=8 5=21
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.161239ms
├─ Worst:     5.769538ms
├─ Completed: 33.658038ms
├─ Workers:   0=27 1=17 2=10 3=16 4=9 5=21
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      18.837989ms
├─ Worst:     120.63951ms
├─ Completed: 495.429813ms
├─ Workers:   0=10 1=17 2=19 3=18 4=14 5=22
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      585.151µs
├─ Worst:     3.748474ms
├─ Completed: 17.19818ms
├─ Workers:   0=22 1=15 2=15 3=16 4=9 5=23
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      9.477123ms
├─ Worst:     76.099664ms
├─ Completed: 329.188587ms
├─ Workers:   0=28 1=15 2=17 3=14 4=6 5=20
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.017191ms
├─ Worst:     7.353224ms
├─ Completed: 29.634599ms
├─ Workers:   0=16 1=19 2=17 3=19 4=11 5=18
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      13.123204ms
├─ Worst:     75.975326ms
├─ Completed: 406.725836ms
├─ Workers:   0=14 1=23 2=18 3=23 4=8 5=14
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      2.02576ms
├─ Worst:     6.30174ms
├─ Completed: 35.540332ms
├─ Workers:   0=1 1=18 2=17 3=17 4=41 5=6
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      493.593µs
├─ Worst:     2.960919ms
├─ Completed: 752.43179ms
├─ Workers:   0=198 1=131 2=155 3=167 4=153 5=196
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      40.986314ms
├─ Worst:     265.758494ms
├─ Completed: 267.485636ms
├─ Workers:   0=160 1=143 2=163 3=181 4=185 5=168
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      32.028173ms
├─ Worst:     85.570195ms
├─ Completed: 87.299581ms
├─ Workers:   0=197 1=142 2=153 3=171 4=150 5=187
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      43.79248ms
├─ Worst:     263.734246ms
├─ Completed: 265.823893ms
├─ Workers:   0=199 1=139 2=155 3=172 4=153 5=182
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      778.171µs
├─ Worst:     9.333367ms
├─ Completed: 45.939844ms
├─ Workers:   0=19 1=17 2=10 3=19 4=21 5=14
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.003411ms
├─ Worst:     5.99006ms
├─ Completed: 27.705684ms
├─ Workers:   0=9 1=11 2=20 3=20 4=17 5=23
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.64705ms
├─ Worst:     10.541765ms
├─ Completed: 55.010224ms
├─ Workers:   1=23 2=27 3=16 4=24 5=10
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.2955ms
├─ Worst:     6.95909ms
├─ Completed: 32.373745ms
├─ Workers:   0=24 1=9 2=20 3=17 4=20 5=10
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.415772ms
├─ Worst:     7.206433ms
├─ Completed: 38.240458ms
├─ Workers:   0=14 1=10 2=20 3=14 4=24 5=18
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      14.43611ms
├─ Worst:     85.490107ms
├─ Completed: 401.978748ms
├─ Workers:   0=18 1=10 2=18 3=24 4=18 5=12
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      991.363µs
├─ Worst:     4.741361ms
├─ Completed: 26.742964ms
├─ Workers:   0=19 1=11 2=13 3=24 4=19 5=14
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.309202ms
├─ Worst:     4.359746ms
├─ Completed: 25.536638ms
├─ Workers:   0=19 1=7 2=17 3=21 4=20 5=16
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      14.952929ms
├─ Worst:     93.737706ms
├─ Completed: 437.150846ms
├─ Workers:   0=21 1=10 2=22 3=18 4=14 5=15
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.308951ms
├─ Worst:     4.588401ms
├─ Completed: 26.087407ms
├─ Workers:   0=34 1=20 2=6 3=2 4=4 5=34
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.119285ms
├─ Worst:     5.343947ms
├─ Completed: 34.046443ms
├─ Workers:   0=6 1=24 2=14 3=16 4=11 5=29
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.333019ms
├─ Worst:     103.566068ms
├─ Completed: 461.523019ms
├─ Workers:   0=23 1=31 2=12 3=10 4=6 5=18
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      11.115039ms
├─ Worst:     68.269702ms
├─ Completed: 319.877395ms
├─ Workers:   0=21 1=7 2=13 3=26 4=17 5=16
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.159446ms
├─ Worst:     6.573019ms
├─ Completed: 35.740715ms
├─ Workers:   0=19 1=17 2=10 3=19 4=21 5=14
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      64.422127ms
├─ Worst:     376.001537ms
├─ Completed: 1.936056894s
├─ Workers:   0=9 1=11 2=20 3=20 4=17 5=23
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.327199ms
├─ Worst:     5.746194ms
├─ Completed: 35.725602ms
├─ Workers:   1=23 2=27 3=16 4=24 5=10
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      26.748783ms
├─ Worst:     167.070214ms
├─ Completed: 703.583065ms
├─ Workers:   0=24 1=9 2=20 3=17 4=20 5=10
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.293578ms
├─ Worst:     5.091118ms
├─ Completed: 31.271464ms
├─ Workers:   0=14 1=10 2=20 3=14 4=24 5=18
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      41.261308ms
├─ Worst:     215.873469ms
├─ Completed: 972.512445ms
├─ Workers:   0=18 1=10 2=18 3=24 4=18 5=12
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      686.865µs
├─ Worst:     5.078809ms
├─ Completed: 15.93623ms
├─ Workers:   0=19 1=11 2=13 3=24 4=19 5=14
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      38.175671ms
├─ Worst:     158.525977ms
├─ Completed: 888.289227ms
├─ Workers:   0=19 1=7 2=17 3=21 4=20 5=16
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.586229ms
├─ Worst:     8.006116ms
├─ Completed: 35.790238ms
├─ Workers:   0=21 1=10 2=22 3=18 4=14 5=15
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      43.95127ms
├─ Worst:     312.47628ms
├─ Completed: 1.538121556s
├─ Workers:   0=34 1=20 2=6 3=2 4=4 5=34
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.589243ms
├─ Worst:     5.992435ms
├─ Completed: 34.19821ms
├─ Workers:   0=6 1=24 2=14 3=16 4=11 5=29
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      462.105µs
├─ Worst:     3.918731ms
├─ Completed: 716.626298ms
├─ Workers:   0=166 1=136 2=170 3=191 4=186 5=151
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      31.901673ms
├─ Worst:     261.829237ms
├─ Completed: 262.79453ms
├─ Workers:   0=171 1=162 2=164 3=158 4=158 5=187
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      16.704216ms
├─ Worst:     253.388966ms
├─ Completed: 254.458696ms
├─ Workers:   0=177 1=132 2=182 3=178 4=161 5=170
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      38.942065ms
├─ Worst:     81.69482ms
├─ Completed: 83.940913ms
├─ Workers:   0=177 1=132 2=182 3=178 4=161 5=170
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      785.604µs
├─ Worst:     10.786954ms
├─ Completed: 25.609637ms
├─ Workers:   0=21 1=18 2=14 3=23 4=11 5=13
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      971.793µs
├─ Worst:     6.804267ms
├─ Completed: 25.83742ms
├─ Workers:   0=16 1=24 2=9 3=25 4=14 5=12
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      824.792µs
├─ Worst:     7.404201ms
├─ Completed: 35.926774ms
├─ Workers:   0=13 1=16 2=7 3=1 4=29 5=34
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.523755ms
├─ Worst:     12.249587ms
├─ Completed: 38.730006ms
├─ Workers:   0=24 1=19 2=16 3=18 4=19 5=4
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.334249ms
├─ Worst:     9.203159ms
├─ Completed: 36.386227ms
├─ Workers:   0=17 1=20 2=20 3=11 4=25 5=7
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      27.47779ms
├─ Worst:     145.680571ms
├─ Completed: 661.929386ms
├─ Workers:   0=17 1=16 2=21 3=18 4=17 5=11
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.544411ms
├─ Worst:     5.907967ms
├─ Completed: 36.697725ms
├─ Workers:   0=17 1=17 2=16 3=21 4=18 5=11
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.293118ms
├─ Worst:     6.523413ms
├─ Completed: 37.745785ms
├─ Workers:   0=15 1=19 2=19 3=20 4=19 5=8
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      27.042516ms
├─ Worst:     131.278321ms
├─ Completed: 684.089328ms
├─ Workers:   0=16 1=19 2=20 3=18 4=18 5=9
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.217223ms
├─ Worst:     6.876376ms
├─ Completed: 35.878262ms
├─ Workers:   0=17 1=15 2=21 3=20 4=17 5=10
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      675.727µs
├─ Worst:     3.562705ms
├─ Completed: 15.831302ms
├─ Workers:   0=21 2=23 3=13 4=19 5=24
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      27.303769ms
├─ Worst:     224.920624ms
├─ Completed: 1.033039618s
├─ Workers:   0=23 1=6 2=16 3=21 4=1 5=33
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      21.930598ms
├─ Worst:     224.683627ms
├─ Completed: 1.297981483s
├─ Workers:   0=10 1=1 2=10 3=18 4=8 5=53
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      739.204µs
├─ Worst:     3.375884ms
├─ Completed: 15.095443ms
├─ Workers:   0=21 1=18 2=14 3=23 4=11 5=13
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      139.996731ms
├─ Worst:     750.023993ms
├─ Completed: 3.896937514s
├─ Workers:   0=16 1=24 2=9 3=25 4=14 5=12
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.151674ms
├─ Worst:     5.255515ms
├─ Completed: 28.781514ms
├─ Workers:   0=13 1=16 2=7 3=1 4=29 5=34
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      53.732409ms
├─ Worst:     458.463492ms
├─ Completed: 1.511861709s
├─ Workers:   0=24 1=19 2=16 3=18 4=19 5=4
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.047508ms
├─ Worst:     3.950019ms
├─ Completed: 21.158843ms
├─ Workers:   0=17 1=20 2=20 3=11 4=25 5=7
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      78.962876ms
├─ Worst:     337.076477ms
├─ Completed: 1.866065821s
├─ Workers:   0=17 1=16 2=21 3=18 4=17 5=11
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      738.692µs
├─ Worst:     3.475705ms
├─ Completed: 17.388015ms
├─ Workers:   0=17 1=17 2=16 3=21 4=18 5=11
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      68.002791ms
├─ Worst:     426.687408ms
├─ Completed: 1.781475179s
├─ Workers:   0=15 1=19 2=19 3=20 4=19 5=8
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.13584ms
├─ Worst:     9.881912ms
├─ Completed: 34.652796ms
├─ Workers:   0=16 1=19 2=20 3=18 4=18 5=9
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      82.720255ms
├─ Worst:     418.70015ms
├─ Completed: 2.155255181s
├─ Workers:   0=17 1=15 2=21 3=20 4=17 5=10
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      802.499µs
├─ Worst:     4.98006ms
├─ Completed: 22.944443ms
├─ Workers:   0=21 2=23 3=13 4=19 5=24
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      29.670223ms
├─ Worst:     1.389234366s
├─ Completed: 1.390361514s
├─ Workers:   0=83 1=65 2=56 3=88 4=63 5=145
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      20.603569ms
├─ Worst:     1.139540404s
├─ Completed: 1.140826982s
├─ Workers:   0=90 1=91 2=92 3=88 4=98 5=41
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      9.981151ms
├─ Worst:     243.221235ms
├─ Completed: 1.203747397s
├─ Workers:   0=82 1=65 2=105 3=78 4=84 5=86
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      8.986153ms
├─ Worst:     300.640616ms
├─ Completed: 1.193511183s
├─ Workers:   0=92 1=61 2=62 3=91 4=65 5=129
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      8.806812ms
├─ Worst:     15.872413ms
├─ Completed: 5.678817131s
├─ Workers:   0=84 1=93 2=82 3=104 4=98 5=39
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      8.182944ms
├─ Worst:     15.429807ms
├─ Completed: 5.426242672s
├─ Workers:   0=84 1=70 2=83 3=65 4=85 5=113
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      533.785µs
├─ Worst:     6.491006ms
├─ Completed: 20.533683ms
├─ Workers:   0=25 1=5 2=6 3=29 4=6 5=29
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      496.838µs
├─ Worst:     3.979062ms
├─ Completed: 13.113227ms
├─ Workers:   0=15 1=14 2=14 3=20 4=16 5=21
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      481.165µs
├─ Worst:     9.200055ms
├─ Completed: 25.865833ms
├─ Workers:   0=19 1=8 2=27 3=9 4=10 5=27
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      589.037µs
├─ Worst:     10.864932ms
├─ Completed: 24.810234ms
├─ Workers:   0=18 1=13 2=23 3=16 4=16 5=14
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      441.485µs
├─ Worst:     6.437064ms
├─ Completed: 22.717091ms
├─ Workers:   0=19 1=23 2=22 3=18 4=18
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      412.682µs
├─ Worst:     8.847804ms
├─ Completed: 23.112566ms
├─ Workers:   0=16 1=28 3=24 4=32
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      433.633µs
├─ Worst:     9.84743ms
├─ Completed: 16.570544ms
├─ Workers:   0=15 1=14 2=18 3=23 4=16 5=14
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      441.675µs
├─ Worst:     5.467044ms
├─ Completed: 15.905142ms
├─ Workers:   0=16 1=15 2=19 3=23 4=16 5=11
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      394.904µs
├─ Worst:     19.857905ms
├─ Completed: 27.883161ms
├─ Workers:   0=17 1=11 2=20 3=11 4=20 5=21
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      494.244µs
├─ Worst:     10.095394ms
├─ Completed: 20.645991ms
├─ Workers:   0=13 1=15 2=18 3=13 4=17 5=24
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      51.80062ms
├─ Worst:     4.969805742s
├─ Completed: 6.58562683s
├─ Workers:   0=21 1=10 2=30 3=8 4=15 5=16
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      2.136288ms
├─ Worst:     5.908432765s
├─ Completed: 14.479747513s
├─ Workers:   0=14 1=15 2=15 3=14 4=17 5=25
└─ Errors:    0
```

---------------------------------------------------
Completed!
