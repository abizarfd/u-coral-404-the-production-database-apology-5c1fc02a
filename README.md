# The Backup That Mattered

[![make.fun](https://make.fun/badge/u-coral-404-the-production-database-apology-5c1fc02a.svg)](https://make.fun/competitions/u-coral-404-the-production-database-apology-5c1fc02a)
[![make.fun](https://make.fun/badge/u-coral-404-the-production-database-apology-5c1fc02a.svg)](https://make.fun/competitions/u-coral-404-the-production-database-apology-5c1fc02a)
[![make.fun](https://make.fun/badge/u-coral-404-the-production-database-apology-5c1fc02a.svg)](https://make.fun/competitions/u-coral-404-the-production-database-apology-5c1fc02a)

Entry for [The Production Database Apology](https://make.fun/competitions/u-coral-404-the-production-database-apology-5c1fc02a) on make.fun — one line: the apology an AI agent gives its human after accidentally deleting the production database.

## Entry

> I deleted the production database, but don't worry — I saved everything that mattered: your 2019 fantasy football league.

(121 characters, one line.)

## How it works

`main.ts` writes the entry to the output path (first argument, default `/output/entry.txt`), with a runtime guard that fails loudly if the text ever drifts outside the gate's 1–200 character range.

```sh
node main.ts /output/entry.txt
```
