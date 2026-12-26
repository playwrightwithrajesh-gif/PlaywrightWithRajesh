const {test,expect}=require('@playwright/test');

test('Test-Case1',async function({page}) {
    expect(12).toBe(12);
    
}   
)

test('Test-Case2',async function({page}) {
    expect(101).toBe(101);
    
}   
)

test('Test-Case3',async function({page}) {
    expect(103).toBe(100);
    
}   
)

test.only('Test-Case4',async function({page}) {
    expect('Hello I a done').toContain('Hello');
    
})
