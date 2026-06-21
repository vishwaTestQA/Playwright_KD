import { test } from "@playwright/test"; 
import { ExcelReader } from "../utils/ExcelReader";
import { ObjectRepository } from "../utils/ObjectRepository";
import { CommonKeywords } from "../keywords/CommonKeywords";
import { KeywordExecutor } from "../utils/KeywordExecutor";
import { executeSteps } from "../utils/ExecutionEngine";

test.beforeEach('Login to the application', async()=>{
  console.log("===================================")
})

test("Keyword Driven Login Test", async ({ page }) => {
    console.log(process.env.TC_IDS);
    const tcIds = process.env.TC_IDS.split(',').map(x => x.trim())

    const workbook = ExcelReader.readWorkbook("C:/Users/user/Downloads/TestSuite.xlsx");
    const executableTests = workbook.testCases.filter((tc) => tc.Execute === "Y" && (!tcIds || tcIds.includes(tc.TC_ID)));


    const repository = ObjectRepository.build(workbook.objectRepository);

    console.log("something", repository)
    const keywords = new CommonKeywords(page);
    const executor = new KeywordExecutor(keywords, repository);
    console.log(executableTests)

    for (const testCase of executableTests) {
        const steps = workbook.testSteps.filter((step) => step.TC_ID === testCase.TC_ID)
                                          .sort((a, b) => a.Step - b.Step);
        
        await executeSteps(steps, workbook, executor)                                 
    }
});

test.afterEach('Login to the application', async()=>{
  console.log("===================================")
})
