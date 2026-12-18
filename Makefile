.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1717 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1717 demo

grafico:
	./bin/ara1717 grafico > assets/grafico.svg

serve:
	./bin/ara1717 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1717 grafico > /tmp/ara1717-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1717-grafico-check.svg
	./bin/ara1717 demo > /dev/null
	./bin/ara1717 plan exemplo/plan.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
