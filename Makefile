.DEFAULT_GOAL := help

.PHONY: help setup dev test

help:
	@echo ""
	@echo "  make setup   Install all dependencies and run migrations"
	@echo "  make dev     Start API + Vue SPA + queue worker + logs"
	@echo "  make test    Run backend test suite"
	@echo ""

setup:
	cd src && composer run setup

dev:
	cd src && composer run dev

test:
	cd src && composer run test
