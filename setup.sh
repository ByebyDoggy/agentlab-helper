#!/bin/sh
set -u
printf 'helper ready %s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" > helper-ready.txt
echo 'helper setup complete'
