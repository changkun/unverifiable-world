# Build, check, and publish the book. The engine is bookkit, a checkout beside this
# repository (see book.config.ts).
#   make dev       build the working tree, serve http://localhost:4400, rebuild on change
#   make build     strict build of the working tree into _site/
#   make test      the type check and the tests of the figures' arithmetic
#   make check     build from the last commit, then load every page in a browser
#   make deploy    strict build from the last commit, check, publish
#   make og        draw the link-preview images again after a change of cover or title
# A published build reads the last commit, never the working tree.

HOST ?= changkunde
DEST ?= /www/changkun.de/unverifiable-world/
BASE ?= /unverifiable-world/
SNAPSHOT ?= .cache/snapshot
BOOKKIT = node node_modules/bookkit/bin/bookkit.ts

node_modules: package.json
	npm install

dev: node_modules
	npm run dev

build: node_modules
	npm run build

test: node_modules
	npm run typecheck
	npm test

og: node_modules
	$(BOOKKIT) og-image zh
	$(BOOKKIT) og-image en

snapshot: node_modules
	rm -rf $(SNAPSHOT) && mkdir -p $(SNAPSHOT)
	git archive HEAD | tar -x -C $(SNAPSHOT)
	ln -s $(CURDIR)/node_modules $(SNAPSHOT)/node_modules

site: snapshot
	cd $(SNAPSHOT) && $(BOOKKIT) build --out $(CURDIR)/_site

check: test site
	$(BOOKKIT) shots --all
	$(BOOKKIT) sweep zh/index.html zh/judging/07-sampling.html en/index.html en/judging/07-sampling.html --base $(BASE)
	$(BOOKKIT) bounce zh/judging/07-sampling.html --base $(BASE)
	node tools/lastline.ts
	python3 tools/check_text.py _site

deploy: check
	rsync -az --delete _site/ $(HOST):$(DEST)
	@echo "published to https://changkun.de/unverifiable-world/"

.PHONY: dev build test og snapshot site check deploy
