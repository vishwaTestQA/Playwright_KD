import { CommonKeywords } from '../keywords/CommonKeywords';
import { LoginPage } from '../Pages/LoginPage';

// export class KeywordExecutor {

//     constructor(
//          keywords,
//          loginPage
//     ) {}

//     async execute(row) {

//         switch (row.Keyword) {

//             case 'navigate':

//                 await this.keywords.navigate(
//                     row.Data
//                 );

//                 break;

//             case 'enterText':

//                 await this.keywords.enterText(
//                     this.loginPage[row.Object],
//                     row.Data
//                 );

//                 break;

//             case 'click':

//                 await this.keywords.click(
//                     this.loginPage[row.Object]
//                 );

//                 break;

//             case 'verifyText':

//                 await this.keywords.verifyText(
//                     this.loginPage[row.Object],
//                     row.Data
//                 );

//                 break;

//             default:

//                 console.log(
//                     `Keyword not found: ${row.Keyword}`
//                 );
//         }
//     }
// }

export class KeywordExecutor {
    constructor(keywords, repo) {
        // this.workbook = workbook;
        this.repo = repo;
        this.keywords = keywords;
    }
    async execute(step) {
        // console.log(this.repo[step.Object])
        const locator = step.Object ? this.repo[step.Object] : null;
        console.log("steps", step)

        switch (step.Keyword) {
            case "navigate":
                await this.keywords.navigate(step.Data);
                console.log(step.data)
                break;

            case "enterText":
                await this.keywords.enterText(locator, step.Data);
                break;

            case "click":
                await this.keywords.click(locator);
                break;

            case "verifyText":
                await this.keywords.verifyText(locator, step.Data);
                break;

            case "addProductToCart":
                await this.keywords.addProductToCart(locator, step.Data)
                break;

            case "verifyProductsInCart":
                await this.keywords.verifyProductsInCart(locator, step.Data)
                break;

                case "screenshot":
    await this.keywords.screenshot(
        step.Data,
        step.TC_ID,
        step.Step
    );
    break;

            // case "executeFlow":
            //     const flowSteps = this.workbook.reusableFlows.filter(x => x.Flow_ID === step.Data);
            //     for (const flowStep of flowSteps) {
            //         await this.execute(flowStep);
            //     }
            //     break;

            default:
                throw new Error(
                    `Unknown keyword: ${step.Keyword}`
                );
        }
    }
}