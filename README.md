# Byte Golf: Sort TSV Rows by Column Two

[![](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
[![](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/bunana-can/byte-golf-tsv-20261224/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
[![](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/bunana-can/byte-golf-tsv-20261224/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)

Node 22 program (`main.ts`) that reads the rows in `/input/<id>.in`, sorts them ascending by the second tab-separated field in numeric-aware order (digit runs compare by value at any length, other characters by ASCII code, equal keys keep input order), and writes them to `/output/<id>.out`. Each digit run in the key is zero-padded to 99 digits, so plain string comparison of the padded keys gives the required order.
