.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1485 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1485 demo

grafico:
	./bin/ara1485 grafico > assets/grafico.svg

serve:
	./bin/ara1485 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1485 grafico > /tmp/ara1485-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1485-grafico-check.svg
	./bin/ara1485 demo > /dev/null
	./bin/ara1485 analyze exemplo/sites.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
