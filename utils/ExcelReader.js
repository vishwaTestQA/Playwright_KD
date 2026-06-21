// import * as XLSX from 'xlsx';
// import { readFile, writeFile } from 'xlsx';
// import {readFile, utils} from "xlsx";

// export class ExcelReader {

//     static readExcel(path) {

//         const workbook = XLSX.readFile(path);

//         const sheet =
//             workbook.Sheets[workbook.SheetNames[0]];

//         return XLSX.utils.sheet_to_json(sheet);
//     }
// }


// export class ExcelReader {

//     static readWorkbook(path) {

//         const workbook = readFile(path);

//         return {
//             testCases: utils.sheet_to_json(
//                 workbook.Sheets["TestCases"]
//             ),

//             testSteps: utils.sheet_to_json(
//                 workbook.Sheets["TestSteps"]
//             ),

//             objectRepo: utils.sheet_to_json(
//                 workbook.Sheets["ObjectRepository"]
//             )
//         };
//     }
// }


// import * as XLSX from 'xlsx';

import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const XLSX = require('xlsx');

export class ExcelReader {
    static readWorkbook(path) {
        const workbook = XLSX.readFile(path);
        const repositorySheets = ["ObjectRepository", "ObjectRepository2"];
        let objectRepository = []
        for(const objSheet of repositorySheets){
            objectRepository.push(
               ...XLSX.utils.sheet_to_json(workbook.Sheets[objSheet]) 
            )
        }
        return {
            testCases: XLSX.utils.sheet_to_json(
                workbook.Sheets["Testcases"]
            ),
            testSteps: XLSX.utils.sheet_to_json(
                workbook.Sheets["TestSteps"]
            ),
            reusableFlow: XLSX.utils.sheet_to_json(workbook.Sheets["ReusableFlow"]),
            // objectRepository: XLSX.utils.sheet_to_json(
            //     workbook.Sheets["ObjectRepository"]
            // ),
            objectRepository,
            workbook
        };
    }
}