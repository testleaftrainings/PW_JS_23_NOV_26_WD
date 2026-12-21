import { parse } from "csv-parse/sync";
import { readFileSync } from "fs";

let csvData = parse(readFileSync("data/loginLF.csv"))

console.log(csvData)

/* 
1. **`import { parse } from "csv-parse/sync";`**
   → Brings in the `parse` function that helps convert CSV data into JavaScript objects.

2. **`import fs from "fs";`**
   → Imports Node’s file system module to read files from your computer.

3. **`readFileSync("data/loginLF.csv")`**
   → Reads the CSV file from the “data” folder. */