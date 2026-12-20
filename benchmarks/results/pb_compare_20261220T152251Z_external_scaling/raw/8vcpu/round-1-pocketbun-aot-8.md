# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-8vcpu-pocketbun-aot-8
- timestamp: 2026-12-20T14:26:34.895Z
- tests: create,auth,search,custom,delete
- benchmark source: 76f31672094d015f272fbbcf6b5fe3551299f92b
- server mode: aot
- server workers: 8
- load generator: http://load-generator:19100
- benchmark target host: application-host
- warmup request target/cap: 1000
## Creating organizations (100)
#### Creating 50 organizations [reqs:50, conc:10, rule:`""`]
```
┌─ Best:      749.928µs
├─ Worst:     4.137469ms
├─ Completed: 10.610088ms
├─ Workers:   0=4 3=11 4=10 6=9 7=16
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      641.304µs
├─ Worst:     4.05868ms
├─ Completed: 9.95965ms
├─ Workers:   0=5 1=4 2=4 3=10 4=10 5=4 6=3 7=10
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      509.536µs
├─ Worst:     3.972251ms
├─ Completed: 6.442614ms
├─ Workers:   0=3 1=2 2=4 3=4 4=2 5=5 6=2 7=3
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      550.098µs
├─ Worst:     4.455338ms
├─ Completed: 6.758909ms
├─ Workers:   0=4 1=2 2=2 3=3 4=5 5=3 6=3 7=3
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      112.065581ms
├─ Worst:     743.426785ms
├─ Completed: 1.944836141s
├─ Workers:   0=29 1=33 2=25 3=30 4=46 5=28 6=24 7=35
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      167.059925ms
├─ Worst:     730.700815ms
├─ Completed: 1.952397957s
├─ Workers:   0=29 1=30 2=30 3=29 4=39 5=37 6=20 7=36
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      7.385802ms
├─ Worst:     115.371439ms
├─ Completed: 425.549471ms
├─ Workers:   0=657 1=545 2=556 3=655 4=741 5=629 6=494 7=723
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      3.010756ms
├─ Worst:     293.456237ms
├─ Completed: 380.610791ms
├─ Workers:   0=685 1=611 2=521 3=677 4=770 5=662 6=421 7=653
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      2.379207ms
├─ Worst:     614.742593ms
├─ Completed: 690.29525ms
├─ Workers:   0=1478 1=1440 2=1335 3=1622 4=1933 5=1622 6=1254 7=1816
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      1.167224ms
├─ Worst:     447.015045ms
├─ Completed: 799.289884ms
├─ Workers:   0=1695 1=1514 2=1457 3=1666 4=1833 5=1447 6=1075 7=1813
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      5.354319ms
├─ Worst:     1.072346517s
├─ Completed: 1.234746006s
├─ Workers:   0=3235 1=2751 2=2694 3=3165 4=3875 5=3220 6=2359 7=3701
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      493.111µs
├─ Worst:     810.115867ms
├─ Completed: 1.383618362s
├─ Workers:   0=3461 1=3032 2=3243 3=3119 4=3169 5=3167 6=2186 7=3623
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      9.36033ms
├─ Worst:     223.594304ms
├─ Completed: 4.019676616s
├─ Workers:   0=6555 1=5497 2=5568 3=6565 4=7424 5=6292 6=4928 7=7171
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      8.291514ms
├─ Worst:     332.085591ms
├─ Completed: 4.101575501s
├─ Workers:   0=6563 1=5476 2=5589 3=6556 4=7466 5=6282 6=4911 7=7157
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      70.632822ms
├─ Worst:     1.936501031s
├─ Completed: 1.936862615s
├─ Workers:   0=36 1=17 2=32 3=45 4=35 5=31 6=19 7=35
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      60.962304ms
├─ Worst:     129.996824ms
├─ Completed: 2.003363315s
├─ Workers:   0=35 1=12 2=26 3=41 4=38 5=33 6=17 7=48
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      43.542029ms
├─ Worst:     62.863452ms
├─ Completed: 65.056078ms
├─ Workers:   0=127 1=127 2=115 3=116 4=147 5=126 6=108 7=134
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.318201ms
├─ Worst:     13.486562ms
├─ Completed: 56.220828ms
├─ Workers:   0=127 1=95 2=108 3=126 4=158 5=131 6=106 7=149
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/cdoh6nb9ra4el39`]
```
┌─ Best:      1.264251ms
├─ Worst:     14.16399ms
├─ Completed: 66.888163ms
├─ Workers:   0=133 1=85 2=115 3=139 4=157 5=128 6=94 7=149
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/cdoh6nb9ra4el39`]
```
┌─ Best:      33.396579ms
├─ Worst:     63.712248ms
├─ Completed: 65.789351ms
├─ Workers:   0=137 1=117 2=109 3=136 4=148 5=120 6=92 7=141
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      437.548µs
├─ Worst:     3.037536ms
├─ Completed: 648.81473ms
├─ Workers:   0=120 1=126 2=113 3=141 4=139 5=126 6=94 7=141
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      31.372727ms
├─ Worst:     91.53508ms
├─ Completed: 92.991209ms
├─ Workers:   0=121 1=133 2=112 3=115 4=150 5=126 6=114 7=129
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      36.640166ms
├─ Worst:     89.189945ms
├─ Completed: 90.5505ms
├─ Workers:   0=132 1=111 2=113 3=120 4=150 5=123 6=96 7=155
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      38.822235ms
├─ Worst:     272.203089ms
├─ Completed: 276.110683ms
├─ Workers:   0=134 1=118 2=110 3=120 4=145 5=125 6=98 7=150
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.661778ms
├─ Worst:     5.071953ms
├─ Completed: 30.310461ms
├─ Workers:   0=14 1=11 2=18 3=5 4=15 5=15 6=13 7=9
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      778.46µs
├─ Worst:     4.364371ms
├─ Completed: 18.791777ms
├─ Workers:   0=10 1=7 2=12 3=9 4=17 5=14 6=12 7=19
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      766.703µs
├─ Worst:     8.164181ms
├─ Completed: 31.130333ms
├─ Workers:   0=13 1=5 2=7 3=35 4=18 5=9 6=5 7=8
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.254595ms
├─ Worst:     5.990455ms
├─ Completed: 26.026962ms
├─ Workers:   0=11 1=13 2=12 3=8 4=19 5=9 6=8 7=20
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      661.455µs
├─ Worst:     3.773833ms
├─ Completed: 16.35237ms
├─ Workers:   0=15 1=8 2=8 3=11 4=17 5=8 6=13 7=20
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.741798ms
├─ Worst:     14.306204ms
├─ Completed: 54.710196ms
├─ Workers:   0=18 1=12 2=8 3=21 4=11 5=10 6=7 7=13
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      566.944µs
├─ Worst:     3.429876ms
├─ Completed: 14.700551ms
├─ Workers:   0=18 1=21 2=6 3=13 4=11 5=14 6=9 7=8
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      761.687µs
├─ Worst:     3.752973ms
├─ Completed: 16.981677ms
├─ Workers:   0=12 1=6 2=15 3=13 4=14 5=12 6=12 7=16
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.668223ms
├─ Worst:     13.950632ms
├─ Completed: 58.728823ms
├─ Workers:   0=4 1=12 2=9 3=7 4=16 5=13 6=22 7=17
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      760.506µs
├─ Worst:     3.527572ms
├─ Completed: 16.262624ms
├─ Workers:   0=17 1=5 2=11 3=22 4=11 5=16 6=8 7=10
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      570.64µs
├─ Worst:     3.768506ms
├─ Completed: 16.163314ms
├─ Workers:   0=19 1=15 2=3 3=14 4=12 5=14 6=9 7=14
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      2.230409ms
├─ Worst:     16.556906ms
├─ Completed: 76.391216ms
├─ Workers:   0=11 1=15 2=22 3=7 4=17 5=13 6=5 7=10
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.517636ms
├─ Worst:     12.264031ms
├─ Completed: 52.530328ms
├─ Workers:   0=10 1=12 2=17 3=3 4=13 5=19 6=6 7=20
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      727.495µs
├─ Worst:     3.511318ms
├─ Completed: 14.812369ms
├─ Workers:   0=12 1=13 2=14 3=6 4=17 5=13 6=14 7=11
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      10.746796ms
├─ Worst:     81.741122ms
├─ Completed: 345.771757ms
├─ Workers:   0=14 1=3 2=9 3=10 4=24 5=13 6=9 7=18
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      706.054µs
├─ Worst:     5.475196ms
├─ Completed: 17.821451ms
├─ Workers:   0=9 1=9 2=11 3=32 4=15 5=7 6=5 7=12
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      4.159655ms
├─ Worst:     29.625951ms
├─ Completed: 110.34305ms
├─ Workers:   0=11 1=12 2=12 3=10 4=17 5=10 6=10 7=18
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      719.854µs
├─ Worst:     3.322655ms
├─ Completed: 14.372647ms
├─ Workers:   0=16 1=8 2=5 3=16 4=15 5=8 6=10 7=22
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      6.4473ms
├─ Worst:     55.722094ms
├─ Completed: 209.747428ms
├─ Workers:   0=18 1=14 2=9 3=20 4=9 5=12 6=9 7=9
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      621.177µs
├─ Worst:     3.555624ms
├─ Completed: 14.977077ms
├─ Workers:   0=18 1=18 2=10 3=10 4=13 5=13 6=8 7=10
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      4.980952ms
├─ Worst:     34.390987ms
├─ Completed: 147.339292ms
├─ Workers:   0=9 1=3 2=10 3=15 4=15 5=14 6=19 7=15
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.011604ms
├─ Worst:     6.981496ms
├─ Completed: 25.873829ms
├─ Workers:   0=5 1=13 2=12 3=5 4=17 5=15 6=14 7=19
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      6.261761ms
├─ Worst:     63.354721ms
├─ Completed: 235.877302ms
├─ Workers:   0=21 1=9 2=8 3=24 4=6 5=11 6=13 7=8
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.271576ms
├─ Worst:     5.458411ms
├─ Completed: 34.515735ms
├─ Workers:   0=18 1=15 2=8 3=11 4=17 5=14 6=4 7=13
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      534.996µs
├─ Worst:     4.265925ms
├─ Completed: 751.146634ms
├─ Workers:   0=122 1=107 2=115 3=127 4=156 5=120 6=103 7=150
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.662364ms
├─ Worst:     262.890807ms
├─ Completed: 264.740984ms
├─ Workers:   0=133 1=108 2=117 3=131 4=153 5=126 6=86 7=146
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.116464ms
├─ Worst:     266.416987ms
├─ Completed: 268.334807ms
├─ Workers:   0=113 1=97 2=122 3=106 4=180 5=134 6=92 7=156
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      22.671166ms
├─ Worst:     256.689117ms
├─ Completed: 258.321937ms
├─ Workers:   0=115 1=95 2=121 3=106 4=180 5=133 6=93 7=157
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      794.146µs
├─ Worst:     5.724432ms
├─ Completed: 21.256695ms
├─ Workers:   0=17 1=16 2=10 3=11 4=6 5=12 6=15 7=13
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      752.695µs
├─ Worst:     4.758426ms
├─ Completed: 19.311145ms
├─ Workers:   0=22 1=22 2=10 3=12 4=3 5=5 6=15 7=11
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      826.695µs
├─ Worst:     7.272182ms
├─ Completed: 29.76474ms
├─ Workers:   0=17 1=11 2=4 3=43 4=2 5=10 6=7 7=6
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.184503ms
├─ Worst:     5.131308ms
├─ Completed: 25.979278ms
├─ Workers:   0=13 1=13 2=13 3=12 4=11 5=8 6=15 7=15
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      805.644µs
├─ Worst:     6.352798ms
├─ Completed: 19.499609ms
├─ Workers:   0=8 1=11 2=14 3=9 4=15 5=8 6=16 7=19
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      3.83826ms
├─ Worst:     30.02319ms
├─ Completed: 116.733235ms
├─ Workers:   0=15 1=11 2=11 3=12 4=16 5=8 6=11 7=16
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.240047ms
├─ Worst:     5.665734ms
├─ Completed: 36.809779ms
├─ Workers:   0=24 1=14 2=10 3=11 4=9 5=7 6=8 7=17
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.08255ms
├─ Worst:     6.243054ms
├─ Completed: 38.461357ms
├─ Workers:   0=6 1=6 2=13 3=12 4=12 5=12 6=9 7=30
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.661889ms
├─ Worst:     38.061264ms
├─ Completed: 154.543914ms
├─ Workers:   0=5 1=5 2=19 3=9 4=29 5=15 6=6 7=12
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      974.758µs
├─ Worst:     5.897022ms
├─ Completed: 36.158569ms
├─ Workers:   0=1 1=1 2=8 3=3 4=61 5=24 6=1 7=1
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      977.112µs
├─ Worst:     6.43482ms
├─ Completed: 38.142658ms
├─ Workers:   0=13 1=6 2=13 3=10 4=11 5=24 6=6 7=17
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.34741ms
├─ Worst:     42.42615ms
├─ Completed: 198.36305ms
├─ Workers:   0=15 1=11 2=14 3=12 4=7 5=20 6=8 7=13
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      4.490443ms
├─ Worst:     35.864627ms
├─ Completed: 148.294852ms
├─ Workers:   0=16 1=17 2=4 3=13 4=11 5=10 6=15 7=14
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.453328ms
├─ Worst:     7.606427ms
├─ Completed: 35.919399ms
├─ Workers:   0=16 1=18 2=11 3=9 4=4 5=10 6=13 7=19
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      29.128841ms
├─ Worst:     223.057934ms
├─ Completed: 936.180898ms
├─ Workers:   0=28 1=19 2=7 3=21 4=1 5=11 6=10 7=3
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.358545ms
├─ Worst:     6.363765ms
├─ Completed: 34.834004ms
├─ Workers:   0=11 1=12 2=7 3=37 4=6 5=4 6=12 7=11
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      9.212224ms
├─ Worst:     61.498584ms
├─ Completed: 282.900425ms
├─ Workers:   0=11 1=13 2=13 3=11 4=12 5=8 6=16 7=16
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.1425ms
├─ Worst:     5.59678ms
├─ Completed: 32.563965ms
├─ Workers:   0=10 1=10 2=16 3=12 4=14 5=6 6=14 7=18
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      17.231022ms
├─ Worst:     127.934435ms
├─ Completed: 506.092049ms
├─ Workers:   0=23 1=14 2=9 3=9 4=14 5=9 6=10 7=12
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      652.293µs
├─ Worst:     3.833334ms
├─ Completed: 15.776612ms
├─ Workers:   0=12 1=7 2=12 3=12 4=11 5=10 6=7 7=29
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      12.18332ms
├─ Worst:     59.943122ms
├─ Completed: 295.286309ms
├─ Workers:   0=8 1=9 2=12 3=15 4=14 5=11 6=8 7=23
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.302932ms
├─ Worst:     9.566519ms
├─ Completed: 46.314646ms
├─ Workers:   0=2 1=2 2=20 3=2 4=43 5=20 6=5 7=6
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      15.762381ms
├─ Worst:     156.491306ms
├─ Completed: 797.762434ms
├─ Workers:   0=2 1=3 2=5 3=10 4=47 5=30 6=1 7=2
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.327268ms
├─ Worst:     6.730938ms
├─ Completed: 36.620405ms
├─ Workers:   0=17 1=7 2=20 3=7 4=8 5=13 6=10 7=18
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      447.103µs
├─ Worst:     5.137497ms
├─ Completed: 720.018271ms
├─ Workers:   0=147 1=129 2=101 3=149 4=98 5=100 6=114 7=162
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.486849ms
├─ Worst:     265.332034ms
├─ Completed: 266.93576ms
├─ Workers:   0=131 1=114 2=110 3=134 4=153 5=133 6=102 7=123
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      40.784358ms
├─ Worst:     274.102425ms
├─ Completed: 275.090551ms
├─ Workers:   0=126 1=100 2=127 3=134 4=150 5=145 6=86 7=132
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      38.441909ms
├─ Worst:     257.149531ms
├─ Completed: 259.321371ms
├─ Workers:   0=124 1=101 2=124 3=132 4=151 5=142 6=88 7=138
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      678.813µs
├─ Worst:     6.378578ms
├─ Completed: 22.08899ms
├─ Workers:   0=6 1=14 2=12 3=11 4=13 5=14 6=17 7=13
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      653.455µs
├─ Worst:     5.054943ms
├─ Completed: 22.898329ms
├─ Workers:   0=6 1=15 2=4 3=17 4=11 6=19 7=28
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.060497ms
├─ Worst:     13.138468ms
├─ Completed: 47.987455ms
├─ Workers:   0=35 1=13 2=3 3=9 4=17 5=9 6=7 7=7
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.103272ms
├─ Worst:     6.162772ms
├─ Completed: 27.127849ms
├─ Workers:   0=14 1=12 2=9 3=12 4=12 5=13 6=12 7=16
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      967.368µs
├─ Worst:     5.373773ms
├─ Completed: 21.403878ms
├─ Workers:   0=16 1=14 2=3 3=15 4=14 5=14 6=9 7=15
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      14.910697ms
├─ Worst:     65.029623ms
├─ Completed: 361.645284ms
├─ Workers:   0=10 1=3 2=10 3=15 4=17 5=18 6=9 7=18
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.171875ms
├─ Worst:     5.904063ms
├─ Completed: 36.835138ms
├─ Workers:   0=6 1=6 2=16 3=20 4=16 5=14 6=5 7=17
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.179226ms
├─ Worst:     4.86728ms
├─ Completed: 30.217421ms
├─ Workers:   0=18 1=14 2=13 3=6 4=23 5=7 6=10 7=9
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      15.119532ms
├─ Worst:     149.201997ms
├─ Completed: 623.084115ms
├─ Workers:   0=10 1=7 2=29 3=8 4=22 5=14 6=3 7=7
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.385727ms
├─ Worst:     6.563696ms
├─ Completed: 39.711491ms
├─ Workers:   0=15 1=10 2=20 3=6 4=8 5=14 6=8 7=19
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.204976ms
├─ Worst:     3.995788ms
├─ Completed: 26.812403ms
├─ Workers:   0=11 1=12 2=5 3=21 4=13 5=23 6=7 7=8
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.77721ms
├─ Worst:     89.006485ms
├─ Completed: 389.66825ms
├─ Workers:   0=11 1=12 2=14 3=16 4=13 5=9 6=7 7=18
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      12.020074ms
├─ Worst:     70.49908ms
├─ Completed: 290.226278ms
├─ Workers:   0=10 1=12 2=3 3=14 4=15 5=15 6=16 7=15
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.381381ms
├─ Worst:     4.100936ms
├─ Completed: 25.926399ms
├─ Workers:   0=6 1=12 2=14 3=13 4=14 5=9 6=20 7=12
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      66.860861ms
├─ Worst:     525.850719ms
├─ Completed: 2.135915475s
├─ Workers:   0=9 1=21 2=2 3=16 4=18 6=12 7=22
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.085165ms
├─ Worst:     4.734431ms
├─ Completed: 25.945918ms
├─ Workers:   0=34 1=8 2=7 3=9 4=8 5=13 6=11 7=10
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      25.653437ms
├─ Worst:     164.846049ms
├─ Completed: 695.843561ms
├─ Workers:   0=15 1=14 2=5 3=10 4=13 5=14 6=12 7=17
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.089861ms
├─ Worst:     4.616162ms
├─ Completed: 26.323026ms
├─ Workers:   0=13 1=9 2=6 3=18 4=14 5=15 6=11 7=14
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      39.811971ms
├─ Worst:     170.79563ms
├─ Completed: 967.834282ms
├─ Workers:   0=9 1=4 2=14 3=16 4=17 5=16 6=6 7=18
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.322892ms
├─ Worst:     7.340886ms
├─ Completed: 36.316006ms
├─ Workers:   0=10 1=7 2=13 3=16 4=21 5=12 6=4 7=17
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      35.859419ms
├─ Worst:     254.651598ms
├─ Completed: 929.651035ms
├─ Workers:   0=21 1=14 2=9 3=7 4=20 5=13 6=8 7=8
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.093056ms
├─ Worst:     7.45011ms
├─ Completed: 32.276151ms
├─ Workers:   0=4 1=6 2=42 3=5 4=21 5=10 6=5 7=7
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      42.451066ms
├─ Worst:     381.651566ms
├─ Completed: 1.495043888s
├─ Workers:   0=17 1=11 2=9 3=5 4=4 5=27 6=8 7=19
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      999.515µs
├─ Worst:     5.069445ms
├─ Completed: 27.063471ms
├─ Workers:   0=10 1=13 2=5 3=26 4=17 5=8 6=10 7=11
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      452.972µs
├─ Worst:     4.843836ms
├─ Completed: 747.572991ms
├─ Workers:   0=137 1=111 2=97 3=134 4=152 5=119 6=103 7=147
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.134869ms
├─ Worst:     262.151143ms
├─ Completed: 263.614638ms
├─ Workers:   0=132 1=115 2=100 3=133 4=137 5=124 6=109 7=150
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      31.722978ms
├─ Worst:     260.977336ms
├─ Completed: 263.442579ms
├─ Workers:   0=126 1=106 2=110 3=132 4=163 5=129 6=94 7=140
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      37.503666ms
├─ Worst:     93.408064ms
├─ Completed: 95.578253ms
├─ Workers:   0=125 1=107 2=107 3=131 4=163 5=128 6=96 7=143
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      853.145µs
├─ Worst:     6.705078ms
├─ Completed: 21.211707ms
├─ Workers:   0=12 1=11 2=18 3=7 4=15 5=14 6=14 7=9
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      781.227µs
├─ Worst:     7.089838ms
├─ Completed: 23.838734ms
├─ Workers:   0=18 1=16 2=7 3=10 4=10 5=8 6=11 7=20
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      796.17µs
├─ Worst:     12.593957ms
├─ Completed: 33.125722ms
├─ Workers:   0=17 1=11 2=9 3=18 4=4 5=18 6=6 7=17
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.057584ms
├─ Worst:     8.321643ms
├─ Completed: 29.640072ms
├─ Workers:   0=18 1=16 2=3 3=2 4=13 5=16 6=16 7=16
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.596656ms
├─ Worst:     10.390691ms
├─ Completed: 34.754295ms
├─ Workers:   0=14 1=18 2=13 3=8 4=15 5=10 6=16 7=6
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      28.346414ms
├─ Worst:     138.200757ms
├─ Completed: 615.276166ms
├─ Workers:   0=16 1=14 2=11 3=8 4=15 5=14 6=11 7=11
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.157203ms
├─ Worst:     4.841532ms
├─ Completed: 26.231709ms
├─ Workers:   0=9 1=6 2=15 3=10 4=17 5=16 6=5 7=22
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      764.462µs
├─ Worst:     3.454383ms
├─ Completed: 15.482639ms
├─ Workers:   0=24 1=9 2=8 3=8 4=17 5=16 6=5 7=13
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      26.085908ms
├─ Worst:     136.98657ms
├─ Completed: 687.170508ms
├─ Workers:   0=11 1=13 2=9 3=6 4=21 5=22 6=12 7=6
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      676.119µs
├─ Worst:     8.915629ms
├─ Completed: 27.438436ms
├─ Workers:   0=8 1=14 2=17 3=3 4=22 5=12 6=5 7=19
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.092656ms
├─ Worst:     3.6722ms
├─ Completed: 19.029962ms
├─ Workers:   0=11 1=5 2=5 3=24 4=21 5=7 6=9 7=18
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      26.988819ms
├─ Worst:     240.149435ms
├─ Completed: 856.421782ms
├─ Workers:   0=6 1=6 2=26 3=18 4=9 5=6 6=15 7=14
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      22.3227ms
├─ Worst:     243.150607ms
├─ Completed: 1.115875483s
├─ Workers:   0=7 1=6 2=7 3=45 4=14 5=3 6=5 7=13
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      659.554µs
├─ Worst:     8.802038ms
├─ Completed: 23.11897ms
├─ Workers:   0=12 1=6 2=14 3=9 4=17 5=13 6=16 7=13
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      144.999708ms
├─ Worst:     788.874427ms
├─ Completed: 3.903112221s
├─ Workers:   0=22 1=18 2=4 3=14 4=5 5=12 6=4 7=21
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.296603ms
├─ Worst:     8.351409ms
├─ Completed: 37.979512ms
├─ Workers:   0=13 1=12 2=9 3=11 4=9 5=18 6=12 7=16
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      51.242507ms
├─ Worst:     325.487026ms
├─ Completed: 1.323491299s
├─ Workers:   0=18 1=17 2=8 3=6 4=13 5=10 6=16 7=12
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.498787ms
├─ Worst:     4.835052ms
├─ Completed: 29.006838ms
├─ Workers:   0=14 1=17 2=13 3=5 4=15 5=15 6=15 7=6
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      79.4687ms
├─ Worst:     310.481656ms
├─ Completed: 1.8131114s
├─ Workers:   0=11 1=12 2=11 3=9 4=16 5=16 6=8 7=17
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      709.418µs
├─ Worst:     4.068328ms
├─ Completed: 16.550747ms
├─ Workers:   0=15 1=7 2=14 3=11 4=17 5=12 6=3 7=21
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      70.834085ms
├─ Worst:     481.781715ms
├─ Completed: 1.879697577s
├─ Workers:   0=23 1=9 2=9 3=10 4=16 5=20 6=7 7=6
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.124063ms
├─ Worst:     6.244515ms
├─ Completed: 28.360175ms
├─ Workers:   0=10 1=13 2=12 3=1 4=22 5=22 6=13 7=7
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      86.567581ms
├─ Worst:     701.784648ms
├─ Completed: 2.562716001s
├─ Workers:   0=7 1=15 2=9 3=11 4=26 5=5 6=2 7=25
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      721.667µs
├─ Worst:     5.553684ms
├─ Completed: 21.064255ms
├─ Workers:   0=14 1=1 2=11 3=21 4=11 5=11 6=16 7=15
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      22.288188ms
├─ Worst:     852.319163ms
├─ Completed: 852.873287ms
├─ Workers:   0=60 1=53 2=55 3=92 4=58 5=55 6=49 7=78
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      18.7897ms
├─ Worst:     800.347126ms
├─ Completed: 801.853235ms
├─ Workers:   0=80 1=63 2=54 3=41 4=78 5=73 6=50 7=61
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      6.208762ms
├─ Worst:     320.984143ms
├─ Completed: 925.847947ms
├─ Workers:   0=51 1=47 2=62 3=63 4=84 5=63 6=57 7=73
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      6.358027ms
├─ Worst:     304.950335ms
├─ Completed: 880.859738ms
├─ Workers:   0=61 1=55 2=55 3=91 4=55 5=57 6=52 7=74
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      6.639461ms
├─ Worst:     20.230141ms
├─ Completed: 4.497997455s
├─ Workers:   0=79 1=61 2=54 3=38 4=84 5=70 6=41 7=73
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      6.329003ms
├─ Worst:     14.954243ms
├─ Completed: 4.37585383s
├─ Workers:   0=62 1=53 2=58 3=72 4=77 5=56 6=52 7=70
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      537.5µs
├─ Worst:     5.62396ms
├─ Completed: 15.166753ms
├─ Workers:   0=12 1=12 2=13 3=16 4=10 5=15 6=11 7=11
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      541.295µs
├─ Worst:     5.485723ms
├─ Completed: 14.500279ms
├─ Workers:   0=11 1=11 2=13 3=13 4=14 5=14 6=12 7=12
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      345.741µs
├─ Worst:     35.237252ms
├─ Completed: 35.960732ms
├─ Workers:   0=6 1=6 2=7 3=31 4=9 5=8 6=13 7=20
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      419.372µs
├─ Worst:     10.978385ms
├─ Completed: 17.585295ms
├─ Workers:   0=11 1=11 2=17 3=8 4=13 5=15 6=12 7=13
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      437.599µs
├─ Worst:     5.017036ms
├─ Completed: 15.749862ms
├─ Workers:   0=24 1=19 2=3 4=18 5=18 7=18
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      398.9µs
├─ Worst:     11.108481ms
├─ Completed: 20.560626ms
├─ Workers:   0=24 1=12 2=13 3=1 4=22 5=11 6=10 7=7
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      448.936µs
├─ Worst:     9.669413ms
├─ Completed: 17.481198ms
├─ Workers:   0=7 1=14 2=10 3=15 4=15 5=13 6=6 7=20
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      424.93µs
├─ Worst:     8.72413ms
├─ Completed: 17.041587ms
├─ Workers:   0=13 1=4 2=12 3=15 4=15 5=13 6=13 7=15
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      384.129µs
├─ Worst:     9.48165ms
├─ Completed: 17.38206ms
├─ Workers:   0=13 1=11 2=13 3=13 4=12 5=13 6=11 7=14
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      454.174µs
├─ Worst:     6.122161ms
├─ Completed: 19.145114ms
├─ Workers:   0=9 1=9 2=14 3=13 4=13 5=13 6=13 7=16
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      52.070074ms
├─ Worst:     2.806841375s
├─ Completed: 6.473089499s
├─ Workers:   0=8 1=10 2=8 3=14 4=29 5=11 6=11 7=9
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      2.092772ms
├─ Worst:     6.831593663s
├─ Completed: 15.194008469s
├─ Workers:   0=12 1=14 2=13 3=12 4=12 5=14 6=11 7=12
└─ Errors:    0
```

---------------------------------------------------
Completed!
