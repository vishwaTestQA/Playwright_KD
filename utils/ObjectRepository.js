export class ObjectRepository {
    static build(rows) {
        const repo = {};
        rows.forEach(row => {
            repo[row.Object] = row.Locator;
        });
        return repo;
    }
}