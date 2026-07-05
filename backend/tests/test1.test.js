const sum = require("../jest")
describe("1st test", ()=>{
    test("it adds 2 numbers", ()=>{
        expect(sum(1,2)).toBe(3)  // expect not except
    })
})