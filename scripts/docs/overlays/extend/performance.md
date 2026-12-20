#### Performance

Performance characteristics in PocketBun depend on your hook workload, I/O patterns and runtime configuration. For CPU-heavy operations, prefer built-in helpers where possible.

If a list rule checks a nested relation such as `author.permissions.active ?= true`, many posts can share the same permission check. Indexing the first relation (`posts.author` in this example) can also speed up exact totals. Measure with your own data, especially if most posts have different authors.
