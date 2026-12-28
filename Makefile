# CI runs these same commands. `make -j` runs the independent parts at the same time.
.PHONY: dev test check unit browser types crap

CRAPPER = uvx --python 3.13 --with tree-sitter==0.27.0 --with tree-sitter-language-pack==1.29.0 \
	--from git+https://github.com/unclebob/crapper@fdd0c01387e4211c74b23c2cdd11c06d90883838 crapper

dev:
	cd app && pnpm dev

test: unit browser

check: types crap

unit:
	cd app && pnpm test

browser:
	cd app && pnpm test:browser

types:
	cd app && pnpm typecheck

# Reads the coverage that `unit` writes.
crap: unit
	$(CRAPPER) --root app --source-root src --use-existing-coverage --threshold 10
