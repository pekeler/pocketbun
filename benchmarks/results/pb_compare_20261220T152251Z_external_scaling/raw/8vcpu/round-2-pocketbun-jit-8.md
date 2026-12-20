# PocketBun Upstream-Port Benchmark Result

- machine: hetzner-8vcpu-pocketbun-jit-8
- timestamp: 2026-12-20T15:03:25.228Z
- tests: create,auth,search,custom,delete
- benchmark source: 76f31672094d015f272fbbcf6b5fe3551299f92b
- server mode: jit
- server workers: 8
- load generator: http://load-generator:19100
- benchmark target host: application-host
- warmup request target/cap: 1000
## Creating organizations (100)
#### Creating 50 organizations [reqs:50, conc:10, rule:`""`]
```
┌─ Best:      457.288µs
├─ Worst:     3.419439ms
├─ Completed: 8.06299ms
├─ Workers:   0=6 2=3 3=10 4=2 5=12 6=6 7=11
└─ Errors:    0
```
#### Creating 50 organizations [reqs:50, conc:10, rule:`"@request.body.name != ''"`]
```
┌─ Best:      726.564µs
├─ Worst:     4.571043ms
├─ Completed: 12.531247ms
├─ Workers:   0=3 1=6 2=3 3=8 4=3 5=10 6=8 7=9
└─ Errors:    0
```

## Creating permissions (50)
#### Creating 25 permissions [reqs:25, conc:5, rule:`""`]
```
┌─ Best:      518.07µs
├─ Worst:     2.88928ms
├─ Completed: 7.114382ms
├─ Workers:   0=3 1=2 2=2 3=1 4=5 5=5 6=4 7=3
└─ Errors:    0
```
#### Creating 25 permissions [reqs:25, conc:5, rule:`"@request.body.name != ''"`]
```
┌─ Best:      654.196µs
├─ Worst:     2.828959ms
├─ Completed: 7.519652ms
├─ Workers:   0=3 1=4 2=3 3=5 4=3 5=2 6=1 7=4
└─ Errors:    0
```

## Creating users (500 - expected to be slow due to passwordHash generation)
#### Creating 250 users [reqs:250, conc:50, rule:`""`]
```
┌─ Best:      145.670512ms
├─ Worst:     815.907806ms
├─ Completed: 2.02843881s
├─ Workers:   0=26 1=27 2=26 3=39 4=31 5=31 6=29 7=41
└─ Errors:    0
```
#### Creating 250 users [reqs:250, conc:50, rule:`"@request.body.email != '' && @request.body.permissions:length > 0"`]
```
┌─ Best:      131.6142ms
├─ Worst:     872.9637ms
├─ Completed: 1.99770651s
├─ Workers:   0=40 1=32 2=34 3=47 4=10 5=15 6=41 7=31
└─ Errors:    0
```

## Creating posts (10k, 25k, 50k, 100k)
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`""`]
```
┌─ Best:      369.597µs
├─ Worst:     329.308919ms
├─ Completed: 392.835696ms
├─ Workers:   0=614 1=518 2=583 3=683 4=771 5=603 6=583 7=645
└─ Errors:    0
```
#### Creating 5000 posts10k [reqs:5000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      558µs
├─ Worst:     289.532171ms
├─ Completed: 397.885159ms
├─ Workers:   0=680 1=487 2=641 3=598 4=669 5=729 6=497 7=699
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`""`]
```
┌─ Best:      358.07µs
├─ Worst:     592.476065ms
├─ Completed: 736.974173ms
├─ Workers:   0=1741 1=1381 2=1409 3=1509 4=1764 5=1611 6=1505 7=1580
└─ Errors:    0
```
#### Creating 12500 posts25k [reqs:12500, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      513.765µs
├─ Worst:     627.27547ms
├─ Completed: 826.046932ms
├─ Workers:   0=1654 1=1250 2=1519 3=1604 4=1495 5=1626 6=1698 7=1654
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`""`]
```
┌─ Best:      358.639µs
├─ Worst:     904.151136ms
├─ Completed: 1.312070621s
├─ Workers:   0=3153 1=2581 2=2823 3=3223 4=3464 5=3443 6=3087 7=3226
└─ Errors:    0
```
#### Creating 25000 posts50k [reqs:25000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      576.418µs
├─ Worst:     641.852888ms
├─ Completed: 1.781783714s
├─ Workers:   0=3416 1=2555 2=2875 3=3312 4=3266 5=3268 6=3121 7=3187
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`""`]
```
┌─ Best:      10.476534ms
├─ Worst:     249.816935ms
├─ Completed: 3.810745912s
├─ Workers:   0=6646 1=5141 2=5607 3=6567 4=6863 5=6762 6=6080 7=6334
└─ Errors:    0
```
#### Creating 50000 posts100k [reqs:50000, conc:500, rule:`"@request.auth.id != '' && @request.body.public:isset = true"`]
```
┌─ Best:      7.002593ms
├─ Worst:     804.014178ms
├─ Completed: 3.786595262s
├─ Workers:   0=6609 1=5195 2=5621 3=6570 4=6813 5=6663 6=6257 7=6272
└─ Errors:    0
```

## User auth with password (expected to be slow due to passwordHash verification)
#### users auth with email/pass - high concurrency [reqs:250, conc:250]
```
┌─ Best:      284.381927ms
├─ Worst:     1.975872146s
├─ Completed: 1.976174722s
├─ Workers:   0=19 1=23 2=43 3=51 4=14 5=43 6=25 7=32
└─ Errors:    0
```
#### users auth with email/pass - small concurrency [reqs:250, conc:10]
```
┌─ Best:      61.253003ms
├─ Worst:     154.738917ms
├─ Completed: 2.044355984s
├─ Workers:   0=41 1=39 2=29 3=31 4=18 5=52 6=23 7=17
└─ Errors:    0
```

## User auth refresh
#### users - auth refresh (high concurrency) [reqs:1000, conc:1000]
```
┌─ Best:      33.946199ms
├─ Worst:     61.328225ms
├─ Completed: 63.212452ms
├─ Workers:   0=127 1=91 2=111 3=124 4=156 5=116 6=131 7=144
└─ Errors:    0
```
#### users - auth refresh (medium concurrency) [reqs:1000, conc:100]
```
┌─ Best:      1.490413ms
├─ Worst:     23.782667ms
├─ Completed: 96.875547ms
├─ Workers:   0=148 1=107 2=95 3=112 4=156 5=126 6=128 7=128
└─ Errors:    0
```

## List records
#### users - getOne for auth refresh comparison (medium concurrency) [reqs:1000, conc:100, rule:`""`, query:`/zuwssryi9jtyknu`]
```
┌─ Best:      1.350513ms
├─ Worst:     13.197109ms
├─ Completed: 66.190667ms
├─ Workers:   0=124 1=120 2=102 3=139 4=128 5=125 6=131 7=131
└─ Errors:    0
```
#### users - getOne for auth refresh comparison (high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`/zuwssryi9jtyknu`]
```
┌─ Best:      34.970571ms
├─ Worst:     62.743286ms
├─ Completed: 65.14407ms
├─ Workers:   0=145 1=89 2=135 3=137 4=125 5=146 6=106 7=117
└─ Errors:    0
```
#### posts10k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      396.266µs
├─ Worst:     3.853052ms
├─ Completed: 670.151153ms
├─ Workers:   0=117 1=103 2=119 3=144 4=123 5=158 6=119 7=117
└─ Errors:    0
```
#### posts10k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      41.196054ms
├─ Worst:     99.215008ms
├─ Completed: 101.182199ms
├─ Workers:   0=139 1=92 2=102 3=118 4=165 5=114 6=129 7=141
└─ Errors:    0
```
#### posts10k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      38.725124ms
├─ Worst:     90.613187ms
├─ Completed: 92.615531ms
├─ Workers:   0=168 1=84 2=111 3=103 4=104 5=134 6=135 7=161
└─ Errors:    0
```
#### posts10k - mixed read and write (simpleA list with additional 300 concurrent random posts10k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.183535ms
├─ Worst:     88.230861ms
├─ Completed: 89.981477ms
├─ Workers:   0=163 1=79 2=110 3=105 4=111 5=135 6=138 7=159
└─ Errors:    0
```
#### posts10k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      2.465883ms
├─ Worst:     7.29938ms
├─ Completed: 39.970329ms
├─ Workers:   0=2 1=3 2=17 3=21 4=14 5=26 6=15 7=2
└─ Errors:    0
```
#### posts10k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      1.024091ms
├─ Worst:     7.291658ms
├─ Completed: 32.203685ms
├─ Workers:   0=3 1=15 2=15 3=32 4=24 5=10 6=1
└─ Errors:    0
```
#### posts10k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.090262ms
├─ Worst:     7.412601ms
├─ Completed: 32.940164ms
├─ Workers:   0=4 1=38 2=4 3=15 4=25 5=6 6=3 7=5
└─ Errors:    0
```
#### posts10k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.50715ms
├─ Worst:     8.834631ms
├─ Completed: 36.824612ms
├─ Workers:   0=6 1=18 2=19 3=21 4=2 5=23 6=7 7=4
└─ Errors:    0
```
#### posts10k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      744.722µs
├─ Worst:     4.914959ms
├─ Completed: 16.79104ms
├─ Workers:   0=10 1=7 2=13 3=17 4=11 5=20 6=3 7=19
└─ Errors:    0
```
#### posts10k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.718968ms
├─ Worst:     15.354968ms
├─ Completed: 57.722838ms
├─ Workers:   0=7 1=9 2=19 3=12 4=8 5=27 6=4 7=14
└─ Errors:    0
```
#### posts10k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      663.449µs
├─ Worst:     3.373009ms
├─ Completed: 16.163836ms
├─ Workers:   0=8 1=10 2=18 3=13 4=3 5=25 6=3 7=20
└─ Errors:    0
```
#### posts10k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      664.451µs
├─ Worst:     3.987825ms
├─ Completed: 17.178164ms
├─ Workers:   0=11 1=15 2=16 3=18 4=11 5=19 7=10
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.655463ms
├─ Worst:     15.304132ms
├─ Completed: 56.467758ms
├─ Workers:   0=14 1=9 2=16 3=14 4=8 5=10 6=11 7=18
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      556.688µs
├─ Worst:     3.289112ms
├─ Completed: 14.460782ms
├─ Workers:   0=27 1=6 2=5 3=4 4=11 5=5 6=12 7=30
└─ Errors:    0
```
#### posts10k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      783.169µs
├─ Worst:     4.15841ms
├─ Completed: 15.135429ms
├─ Workers:   0=28 4=26 6=18 7=28
└─ Errors:    0
```
#### posts10k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.331545ms
├─ Worst:     23.425099ms
├─ Completed: 86.346854ms
├─ Workers:   0=42 4=31 6=16 7=11
└─ Errors:    0
```
#### posts10k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      1.605357ms
├─ Worst:     12.570627ms
├─ Completed: 84.960608ms
├─ Workers:   0=6 1=2 2=5 3=8 4=4 5=8 6=67
└─ Errors:    0
```
#### posts10k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      681.716µs
├─ Worst:     3.399508ms
├─ Completed: 14.908286ms
├─ Workers:   0=4 1=6 2=18 3=20 4=17 5=24 6=9 7=2
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      10.463293ms
├─ Worst:     123.942398ms
├─ Completed: 440.335392ms
├─ Workers:   0=1 1=20 2=9 3=34 4=31 5=4 6=1
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.368471ms
├─ Worst:     6.922001ms
├─ Completed: 39.163234ms
├─ Workers:   0=5 1=34 2=11 3=11 4=11 5=13 6=6 7=9
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      3.715244ms
├─ Worst:     21.302904ms
├─ Completed: 113.945445ms
├─ Workers:   0=8 1=15 2=15 3=22 4=7 5=22 6=4 7=7
└─ Errors:    0
```
#### posts10k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.171294ms
├─ Worst:     5.42612ms
├─ Completed: 34.6643ms
├─ Workers:   0=12 1=6 2=16 3=11 4=10 5=21 6=5 7=19
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      6.253776ms
├─ Worst:     74.526558ms
├─ Completed: 262.458669ms
├─ Workers:   0=4 1=12 2=19 3=18 4=5 5=28 6=2 7=12
└─ Errors:    0
```
#### posts10k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.128018ms
├─ Worst:     5.675365ms
├─ Completed: 32.262055ms
├─ Workers:   0=10 1=11 2=18 3=13 4=6 5=24 6=3 7=15
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      5.10773ms
├─ Worst:     27.049836ms
├─ Completed: 147.186003ms
├─ Workers:   0=14 1=11 2=17 3=16 4=12 5=12 6=5 7=13
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.657907ms
├─ Worst:     6.817435ms
├─ Completed: 33.894342ms
├─ Workers:   0=14 1=10 2=12 3=13 4=3 5=14 6=11 7=23
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      5.907645ms
├─ Worst:     36.552274ms
├─ Completed: 214.316516ms
├─ Workers:   0=30 1=3 2=2 3=1 4=17 5=1 6=13 7=33
└─ Errors:    0
```
#### posts10k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.382882ms
├─ Worst:     6.020254ms
├─ Completed: 34.0397ms
├─ Workers:   0=28 4=26 6=19 7=27
└─ Errors:    0
```
#### posts25k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      382.515µs
├─ Worst:     4.387657ms
├─ Completed: 649.869968ms
├─ Workers:   0=99 1=121 2=134 3=158 4=130 5=161 6=113 7=84
└─ Errors:    0
```
#### posts25k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      32.929149ms
├─ Worst:     256.983317ms
├─ Completed: 258.400831ms
├─ Workers:   0=139 1=100 2=96 3=128 4=153 5=117 6=144 7=123
└─ Errors:    0
```
#### posts25k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      32.730028ms
├─ Worst:     87.30047ms
├─ Completed: 89.136144ms
├─ Workers:   0=143 1=105 2=108 3=129 4=119 5=115 6=128 7=153
└─ Errors:    0
```
#### posts25k - mixed read and write (simpleA list with additional 300 concurrent random posts25k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      38.147595ms
├─ Worst:     252.120765ms
├─ Completed: 257.732774ms
├─ Workers:   0=139 1=106 2=103 3=132 4=120 5=121 6=130 7=149
└─ Errors:    0
```
#### posts25k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      1.500729ms
├─ Worst:     7.987315ms
├─ Completed: 45.703632ms
├─ Workers:   0=19 1=20 2=6 3=18 4=11 5=7 6=10 7=9
└─ Errors:    0
```
#### posts25k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      913.135µs
├─ Worst:     5.356164ms
├─ Completed: 26.934612ms
├─ Workers:   0=9 1=4 2=7 3=15 4=25 5=24 6=13 7=3
└─ Errors:    0
```
#### posts25k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      1.75976ms
├─ Worst:     9.28523ms
├─ Completed: 48.810468ms
├─ Workers:   0=9 1=5 2=31 3=5 4=21 5=25 6=2 7=2
└─ Errors:    0
```
#### posts25k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.370894ms
├─ Worst:     7.910059ms
├─ Completed: 32.257217ms
├─ Workers:   0=18 1=12 2=13 3=20 4=13 5=3 6=5 7=16
└─ Errors:    0
```
#### posts25k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.272226ms
├─ Worst:     7.516006ms
├─ Completed: 36.602488ms
├─ Workers:   0=17 1=15 2=11 3=17 4=19 5=6 6=3 7=12
└─ Errors:    0
```
#### posts25k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.68319ms
├─ Worst:     29.495258ms
├─ Completed: 113.130239ms
├─ Workers:   0=16 1=14 2=15 3=18 4=18 5=2 6=6 7=11
└─ Errors:    0
```
#### posts25k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      1.355622ms
├─ Worst:     5.382795ms
├─ Completed: 33.112775ms
├─ Workers:   0=16 1=5 2=15 3=18 4=21 5=8 6=4 7=13
└─ Errors:    0
```
#### posts25k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.338025ms
├─ Worst:     5.621473ms
├─ Completed: 33.682933ms
├─ Workers:   0=20 1=14 2=17 3=17 4=16 5=2 6=5 7=9
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      2.491832ms
├─ Worst:     28.610516ms
├─ Completed: 115.254576ms
├─ Workers:   0=22 1=16 2=14 3=15 4=17 5=5 6=4 7=7
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      609.287µs
├─ Worst:     7.327693ms
├─ Completed: 30.305648ms
├─ Workers:   0=4 1=8 3=8 5=32 6=16 7=32
└─ Errors:    0
```
#### posts25k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      978.212µs
├─ Worst:     4.435608ms
├─ Completed: 25.779413ms
├─ Workers:   0=1 1=1 3=1 5=50 6=17 7=30
└─ Errors:    0
```
#### posts25k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      7.918273ms
├─ Worst:     55.083473ms
├─ Completed: 239.730729ms
├─ Workers:   0=7 1=4 2=3 3=3 4=3 5=4 6=68 7=8
└─ Errors:    0
```
#### posts25k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      6.218843ms
├─ Worst:     32.063956ms
├─ Completed: 138.949533ms
├─ Workers:   0=11 1=17 2=16 3=16 4=12 5=7 6=9 7=12
└─ Errors:    0
```
#### posts25k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.124112ms
├─ Worst:     4.243589ms
├─ Completed: 25.700594ms
├─ Workers:   0=22 1=19 2=1 3=23 4=15 5=6 6=5 7=9
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      30.444577ms
├─ Worst:     210.948436ms
├─ Completed: 1.017352962s
├─ Workers:   0=5 2=13 3=8 4=27 5=36 6=11
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.036551ms
├─ Worst:     4.198792ms
├─ Completed: 24.053826ms
├─ Workers:   0=14 1=11 2=29 3=9 4=17 5=11 6=3 7=6
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      10.421891ms
├─ Worst:     65.043069ms
├─ Completed: 291.209377ms
├─ Workers:   0=19 1=11 2=11 3=20 4=15 5=5 6=3 7=16
└─ Errors:    0
```
#### posts25k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.03011ms
├─ Worst:     3.857528ms
├─ Completed: 24.100345ms
├─ Workers:   0=16 1=14 2=13 3=16 4=20 5=3 6=6 7=12
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      18.573273ms
├─ Worst:     94.78523ms
├─ Completed: 435.792911ms
├─ Workers:   0=16 1=13 2=16 3=17 4=18 5=7 6=3 7=10
└─ Errors:    0
```
#### posts25k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.198375ms
├─ Worst:     5.569596ms
├─ Completed: 34.95007ms
├─ Workers:   0=17 1=6 2=14 3=20 4=21 5=3 6=5 7=14
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      9.086952ms
├─ Worst:     69.240479ms
├─ Completed: 350.222146ms
├─ Workers:   0=21 1=15 2=15 3=17 4=17 5=5 6=4 7=6
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.941673ms
├─ Worst:     6.396682ms
├─ Completed: 35.465907ms
├─ Workers:   0=19 1=19 2=11 3=17 4=9 5=6 6=8 7=11
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      12.473881ms
├─ Worst:     136.80271ms
├─ Completed: 615.142583ms
├─ Workers:   5=42 6=17 7=41
└─ Errors:    0
```
#### posts25k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.359938ms
├─ Worst:     6.280996ms
├─ Completed: 34.110086ms
├─ Workers:   0=7 1=4 2=2 3=4 4=2 5=37 6=25 7=19
└─ Errors:    0
```
#### posts50k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      485.34µs
├─ Worst:     5.923588ms
├─ Completed: 715.44672ms
├─ Workers:   0=149 1=113 2=133 3=151 4=168 5=88 6=104 7=94
└─ Errors:    0
```
#### posts50k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      31.584004ms
├─ Worst:     264.711992ms
├─ Completed: 266.322797ms
├─ Workers:   0=118 1=100 2=104 3=118 4=125 5=157 6=145 7=133
└─ Errors:    0
```
#### posts50k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.639403ms
├─ Worst:     108.182861ms
├─ Completed: 110.005024ms
├─ Workers:   0=141 1=106 2=121 3=138 4=136 5=130 6=112 7=116
└─ Errors:    0
```
#### posts50k - mixed read and write (simpleA list with additional 300 concurrent random posts50k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      30.28745ms
├─ Worst:     72.739366ms
├─ Completed: 74.524794ms
├─ Workers:   0=141 1=106 2=116 3=137 4=134 5=129 6=118 7=119
└─ Errors:    0
```
#### posts50k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      715.648µs
├─ Worst:     5.935146ms
├─ Completed: 22.222558ms
├─ Workers:   0=20 1=7 2=3 3=10 4=12 5=10 6=20 7=18
└─ Errors:    0
```
#### posts50k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      848.677µs
├─ Worst:     6.491604ms
├─ Completed: 24.865387ms
├─ Workers:   0=7 1=11 2=7 3=15 4=8 5=15 6=14 7=23
└─ Errors:    0
```
#### posts50k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      960.135µs
├─ Worst:     7.106169ms
├─ Completed: 32.05979ms
├─ Workers:   0=2 1=5 2=24 3=8 4=23 5=25 6=8 7=5
└─ Errors:    0
```
#### posts50k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.173125ms
├─ Worst:     7.760437ms
├─ Completed: 35.522969ms
├─ Workers:   0=2 1=11 2=21 3=19 4=16 5=21 6=6 7=4
└─ Errors:    0
```
#### posts50k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      844.48µs
├─ Worst:     8.352248ms
├─ Completed: 25.509262ms
├─ Workers:   0=6 1=17 2=13 3=8 4=15 5=20 6=14 7=7
└─ Errors:    0
```
#### posts50k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      13.851532ms
├─ Worst:     75.955536ms
├─ Completed: 380.876722ms
├─ Workers:   0=6 1=9 2=20 3=16 4=16 5=22 6=8 7=3
└─ Errors:    0
```
#### posts50k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      848.096µs
├─ Worst:     5.602159ms
├─ Completed: 17.727484ms
├─ Workers:   0=13 1=15 2=14 3=12 4=15 5=17 6=7 7=7
└─ Errors:    0
```
#### posts50k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      669.557µs
├─ Worst:     4.47941ms
├─ Completed: 15.56542ms
├─ Workers:   0=7 1=17 2=13 3=13 4=15 5=13 6=12 7=10
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      14.875934ms
├─ Worst:     82.343928ms
├─ Completed: 368.663285ms
├─ Workers:   0=8 1=9 2=15 3=15 4=18 5=14 6=12 7=9
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      835.046µs
├─ Worst:     3.506526ms
├─ Completed: 15.886555ms
├─ Workers:   0=18 1=11 2=10 3=13 4=17 5=8 6=14 7=9
└─ Errors:    0
```
#### posts50k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      724.059µs
├─ Worst:     3.172915ms
├─ Completed: 14.555421ms
├─ Workers:   0=26 1=15 2=2 3=13 4=17 5=6 6=11 7=10
└─ Errors:    0
```
#### posts50k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      13.975517ms
├─ Worst:     119.989491ms
├─ Completed: 573.046559ms
├─ Workers:   0=38 1=3 3=22 4=2 6=27 7=8
└─ Errors:    0
```
#### posts50k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      12.592647ms
├─ Worst:     139.986869ms
├─ Completed: 743.156084ms
├─ Workers:   0=22 2=1 3=8 4=6 5=3 6=6 7=54
└─ Errors:    0
```
#### posts50k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      627.034µs
├─ Worst:     3.557073ms
├─ Completed: 16.549281ms
├─ Workers:   0=19 1=11 2=5 3=9 4=7 5=10 6=20 7=19
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      67.247263ms
├─ Worst:     432.712946ms
├─ Completed: 1.936919628s
├─ Workers:   0=1 1=12 2=6 3=15 4=14 5=25 6=10 7=17
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      745.642µs
├─ Worst:     4.231717ms
├─ Completed: 18.457162ms
├─ Workers:   0=2 1=1 2=29 3=10 4=22 5=20 6=12 7=4
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      27.56825ms
├─ Worst:     185.888986ms
├─ Completed: 814.880872ms
├─ Workers:   0=5 1=21 2=16 3=14 4=13 5=16 6=7 7=8
└─ Errors:    0
```
#### posts50k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      715.727µs
├─ Worst:     3.746767ms
├─ Completed: 15.746372ms
├─ Workers:   0=9 1=8 2=17 3=11 4=17 5=26 6=9 7=3
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      39.12641ms
├─ Worst:     191.393879ms
├─ Completed: 1.02520131s
├─ Workers:   0=8 1=13 2=18 3=16 4=14 5=17 6=9 7=5
└─ Errors:    0
```
#### posts50k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      685.031µs
├─ Worst:     6.317075ms
├─ Completed: 18.468199ms
├─ Workers:   0=5 1=16 2=15 3=13 4=17 5=16 6=10 7=8
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      36.343644ms
├─ Worst:     174.096092ms
├─ Completed: 825.26704ms
├─ Workers:   0=12 1=13 2=13 3=12 4=15 5=14 6=11 7=10
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      949.859µs
├─ Worst:     4.877017ms
├─ Completed: 22.452053ms
├─ Workers:   0=8 1=6 2=15 3=15 4=18 5=16 6=13 7=9
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      43.830339ms
├─ Worst:     212.377632ms
├─ Completed: 1.112594284s
├─ Workers:   0=22 1=19 2=5 3=13 4=18 5=2 6=11 7=10
└─ Errors:    0
```
#### posts50k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      784.06µs
├─ Worst:     3.992568ms
├─ Completed: 19.68625ms
├─ Workers:   0=26 1=10 2=2 3=17 4=12 5=6 6=19 7=8
└─ Errors:    0
```
#### posts100k - simpleA (many requests, no rules, no concurrency) [reqs:1000, conc:1, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      492.171µs
├─ Worst:     3.970324ms
├─ Completed: 770.558764ms
├─ Workers:   0=115 1=100 2=125 3=126 4=131 5=152 6=115 7=136
└─ Errors:    0
```
#### posts100k - simpleB (many requests, no rules, high concurrency) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      36.316534ms
├─ Worst:     255.819698ms
├─ Completed: 256.85241ms
├─ Workers:   0=140 1=90 2=102 3=134 4=134 5=133 6=127 7=140
└─ Errors:    0
```
#### posts100k - simpleC (many requests, no rules, high concurrency, skipTotal) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      34.758328ms
├─ Worst:     86.334723ms
├─ Completed: 87.861189ms
├─ Workers:   0=135 1=98 2=87 3=132 4=146 5=139 6=123 7=140
└─ Errors:    0
```
#### posts100k - mixed read and write (simpleA list with additional 300 concurrent random posts100k updates running in the background) [reqs:1000, conc:1000, rule:`""`, query:`?perPage=20`]
```
┌─ Best:      40.699297ms
├─ Worst:     260.667732ms
├─ Completed: 262.929515ms
├─ Workers:   0=130 1=105 2=84 3=131 4=143 5=140 6=123 7=144
└─ Errors:    0
```
#### posts100k - expand author [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author`]
```
┌─ Best:      761.656µs
├─ Worst:     6.700531ms
├─ Completed: 22.734076ms
├─ Workers:   0=6 1=23 2=7 3=11 4=14 5=14 6=13 7=12
└─ Errors:    0
```
#### posts100k - expand author (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author&fields=id,collectionId,expand.author.id`]
```
┌─ Best:      807.034µs
├─ Worst:     6.315133ms
├─ Completed: 25.566659ms
├─ Workers:   0=21 1=1 2=5 3=19 4=16 5=16 6=18 7=4
└─ Errors:    0
```
#### posts100k - expand author.permissions [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions`]
```
┌─ Best:      930.21µs
├─ Worst:     11.448586ms
├─ Completed: 45.927914ms
├─ Workers:   0=15 1=5 2=48 3=11 4=6 5=4 6=5 7=6
└─ Errors:    0
```
#### posts100k - expand author.permissions (limited fields) [reqs:100, conc:10, rule:`""`, query:`?perPage=20&expand=author.permissions&fields=id,collectionId,expand.author.id,expand.author.expand.permissions.id`]
```
┌─ Best:      1.246546ms
├─ Worst:     7.202597ms
├─ Completed: 33.260656ms
├─ Workers:   0=10 1=11 2=13 3=15 4=12 5=12 6=12 7=15
└─ Errors:    0
```
#### posts100k - simple auth rule [reqs:100, conc:10, rule:`"@request.auth.id != ''"`, query:`?perPage=20`]
```
┌─ Best:      1.307397ms
├─ Worst:     7.359944ms
├─ Completed: 28.960494ms
├─ Workers:   0=9 1=13 2=13 3=14 4=14 5=13 6=11 7=13
└─ Errors:    0
```
#### posts100k - author check (no index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      27.961442ms
├─ Worst:     120.459099ms
├─ Completed: 641.12961ms
├─ Workers:   0=7 1=15 2=11 3=18 4=11 5=16 6=6 7=16
└─ Errors:    0
```
#### posts100k - author check (with index) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      559.963µs
├─ Worst:     3.78764ms
├─ Completed: 17.608334ms
├─ Workers:   0=9 1=11 2=8 3=16 4=14 5=14 6=12 7=16
└─ Errors:    0
```
#### posts100k - author check (with index and skipTotal) [reqs:100, conc:10, rule:`"author = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      650.98µs
├─ Worst:     6.898981ms
├─ Completed: 17.244698ms
├─ Workers:   0=8 1=16 2=3 3=16 4=13 5=16 6=14 7=14
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (no index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      27.638416ms
├─ Worst:     119.234766ms
├─ Completed: 655.96419ms
├─ Workers:   0=6 1=7 2=9 3=18 4=19 5=15 6=11 7=15
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20`]
```
┌─ Best:      595.435µs
├─ Worst:     3.875892ms
├─ Completed: 16.168457ms
├─ Workers:   0=7 1=8 2=7 3=10 4=19 5=17 6=14 7=18
└─ Errors:    0
```
#### posts100k - author.id (extra join) check (with index and skipTotal) [reqs:100, conc:10, rule:`"author.id = @request.auth.id"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.168609ms
├─ Worst:     5.505794ms
├─ Completed: 32.136123ms
├─ Workers:   0=15 1=6 2=6 3=6 4=20 5=12 6=20 7=15
└─ Errors:    0
```
#### posts100k - loose large text search (no index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      27.504054ms
├─ Worst:     315.941468ms
├─ Completed: 1.530293282s
├─ Workers:   0=48 1=3 2=2 3=8 4=10 5=11 6=12 7=6
└─ Errors:    0
```
#### posts100k - loose large text search (with index) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20`]
```
┌─ Best:      22.927208ms
├─ Worst:     107.089812ms
├─ Completed: 532.558689ms
├─ Workers:   0=7 1=19 2=12 3=5 4=14 5=16 6=11 7=16
└─ Errors:    0
```
#### posts100k - loose large text search (with index and skipTotal) [reqs:100, conc:10, rule:`"description ~ 'ipsum dolor'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      718.501µs
├─ Worst:     3.251062ms
├─ Completed: 14.923555ms
├─ Workers:   0=10 1=15 2=7 3=18 4=8 5=19 6=13 7=10
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20`]
```
┌─ Best:      134.654747ms
├─ Worst:     954.950146ms
├─ Completed: 4.298700537s
├─ Workers:   0=28 1=2 2=17 3=18 4=15 5=6 6=13 7=1
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, match-all, skipTotal) [reqs:100, conc:10, rule:`"type:each != 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      719.533µs
├─ Worst:     5.355307ms
├─ Completed: 21.102621ms
├─ Workers:   0=8 1=9 2=39 3=10 4=8 5=6 6=9 7=11
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20`]
```
┌─ Best:      54.379481ms
├─ Worst:     318.683915ms
├─ Completed: 1.23704663s
├─ Workers:   0=8 1=10 2=13 3=14 4=14 5=14 6=12 7=15
└─ Errors:    0
```
#### posts100k - multiple select :each (no index, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"type:each ?!= 'c'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      948.477µs
├─ Worst:     3.358894ms
├─ Completed: 18.701588ms
├─ Workers:   0=10 1=13 2=13 3=16 4=12 5=13 6=10 7=13
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20`]
```
┌─ Best:      77.173609ms
├─ Worst:     410.452373ms
├─ Completed: 1.901618841s
├─ Workers:   0=8 1=14 2=7 3=18 4=13 5=17 6=7 7=16
└─ Errors:    0
```
#### posts100k - nested single relations lookup (no indexes, skipTotal) [reqs:100, conc:10, rule:`"author.organization.name != 'test'"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.130121ms
├─ Worst:     5.939507ms
├─ Completed: 35.375698ms
├─ Workers:   0=7 1=14 2=9 3=14 4=12 5=16 6=12 7=16
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20`]
```
┌─ Best:      69.100431ms
├─ Worst:     412.153913ms
├─ Completed: 1.657394043s
├─ Workers:   0=7 1=13 2=7 3=17 4=16 5=14 6=13 7=13
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, match-all, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active = true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.425684ms
├─ Worst:     6.112958ms
├─ Completed: 34.710919ms
├─ Workers:   0=7 1=7 2=6 3=17 4=19 5=16 6=12 7=16
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20`]
```
┌─ Best:      85.784446ms
├─ Worst:     369.921279ms
├─ Completed: 1.985980475s
├─ Workers:   0=10 1=6 2=7 3=8 4=18 5=19 6=14 7=18
└─ Errors:    0
```
#### posts100k - nested multiple relations lookup (no indexes, at-least-one, skipTotal) [reqs:100, conc:10, rule:`"author.permissions.active ?= true"`, query:`?perPage=20&skipTotal=1`]
```
┌─ Best:      1.300327ms
├─ Worst:     5.724504ms
├─ Completed: 32.814223ms
├─ Workers:   0=36 1=5 2=3 3=5 4=18 5=6 6=16 7=11
└─ Errors:    0
```

## Go vs JS route execution
#### JS route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      25.677636ms
├─ Worst:     712.589661ms
├─ Completed: 713.742416ms
├─ Workers:   0=79 1=51 2=81 3=62 4=57 5=60 6=63 7=47
└─ Errors:    0
```
#### Go route (high concurrency) [reqs:500, conc:500]
```
┌─ Best:      21.547421ms
├─ Worst:     763.33252ms
├─ Completed: 764.506607ms
├─ Workers:   0=39 1=63 2=46 3=82 4=67 5=75 6=54 7=74
└─ Errors:    0
```
#### JS route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      6.137685ms
├─ Worst:     226.02079ms
├─ Completed: 684.476902ms
├─ Workers:   0=76 1=45 2=44 3=48 4=81 5=65 6=70 7=71
└─ Errors:    0
```
#### Go route (medium concurrency) [reqs:500, conc:50]
```
┌─ Best:      7.803612ms
├─ Worst:     216.893006ms
├─ Completed: 643.377232ms
├─ Workers:   0=83 1=53 2=76 3=62 4=55 5=63 6=63 7=45
└─ Errors:    0
```
#### JS route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      5.756983ms
├─ Worst:     12.205885ms
├─ Completed: 3.934145323s
├─ Workers:   0=37 1=48 2=38 3=81 4=74 5=80 6=59 7=83
└─ Errors:    0
```
#### Go route (no concurrency) [reqs:500, conc:1]
```
┌─ Best:      5.484482ms
├─ Worst:     16.093295ms
├─ Completed: 3.891896234s
├─ Workers:   0=92 1=52 2=57 3=54 4=72 5=60 6=63 7=50
└─ Errors:    0
```

## Go vs JS hooks execution
#### JS OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      649.477µs
├─ Worst:     5.943072ms
├─ Completed: 23.368382ms
├─ Workers:   0=15 1=11 2=15 3=10 4=12 5=12 6=13 7=12
└─ Errors:    0
```
#### Go OnRecordBeforeUpdateRequest hook handler - [reqs:100, conc:10]
```
┌─ Best:      734.215µs
├─ Worst:     6.368592ms
├─ Completed: 23.004112ms
├─ Workers:   0=14 1=9 2=13 3=10 4=13 5=14 6=14 7=13
└─ Errors:    0
```

## Deleting records
#### deleting 100 posts10k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      607.484µs
├─ Worst:     37.39081ms
├─ Completed: 39.001844ms
├─ Workers:   0=15 1=14 2=22 3=15 4=7 5=9 6=10 7=8
└─ Errors:    0
```
#### deleting 100 posts10k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      673.114µs
├─ Worst:     10.343394ms
├─ Completed: 24.626253ms
├─ Workers:   0=4 1=18 2=11 3=10 4=14 5=14 6=15 7=14
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      556.958µs
├─ Worst:     21.389945ms
├─ Completed: 23.645698ms
├─ Workers:   1=10 2=8 3=16 4=20 5=25 6=1 7=20
└─ Errors:    0
```
#### deleting 100 posts25k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      572.522µs
├─ Worst:     11.498662ms
├─ Completed: 25.210202ms
├─ Workers:   0=6 1=8 2=8 3=36 4=9 5=9 6=9 7=15
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      557.809µs
├─ Worst:     6.008631ms
├─ Completed: 18.474719ms
├─ Workers:   0=11 1=6 2=6 3=11 4=13 5=21 6=17 7=15
└─ Errors:    0
```
#### deleting 100 posts50k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      540.834µs
├─ Worst:     10.330324ms
├─ Completed: 20.081084ms
├─ Workers:   0=15 1=7 2=5 3=9 4=18 5=11 6=16 7=19
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, no rule) [conc:10, rule:`""`]
```
┌─ Best:      512.32µs
├─ Worst:     10.147809ms
├─ Completed: 24.605943ms
├─ Workers:   0=14 1=12 2=11 3=11 4=14 5=13 6=12 7=13
└─ Errors:    0
```
#### deleting 100 posts100k - simple (no cascade, with rule) [conc:10, rule:`"@request.auth.id != ''"`]
```
┌─ Best:      502.336µs
├─ Worst:     6.020118ms
├─ Completed: 19.69229ms
├─ Workers:   0=14 1=12 2=12 3=9 4=14 5=11 6=14 7=14
└─ Errors:    0
```
#### deleting 100 users - with cascade deleting all associated posts [conc:10, rule:`""`]
```
┌─ Best:      52.548476ms
├─ Worst:     2.907531388s
├─ Completed: 6.717648875s
├─ Workers:   0=24 1=9 2=9 3=7 4=22 5=9 6=11 7=9
└─ Errors:    0
```
#### deleting 100 organizations - with cascade deleting all users and associated posts [conc:10, rule:`""`]
```
┌─ Best:      1.586908ms
├─ Worst:     9.872569826s
├─ Completed: 14.631475977s
├─ Workers:   0=16 1=13 2=11 3=11 4=12 5=16 6=13 7=8
└─ Errors:    0
```

---------------------------------------------------
Completed!
