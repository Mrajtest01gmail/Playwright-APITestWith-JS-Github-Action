import {test, expect} from '@playwright/test';

test("Test Vehicle Dashboard Service API", async ({request})=>{

    await request.get("https://stage.avlview.com/vehicleService/v2/getVehServiceReminders?searchText=",{
        headers:{
            authorization:"eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoibXJhakBtYXB2aWV3LmNvLmluIiwicGFzc3dvcmQiOiI5OE84SFlDT0JITXEzMmVaWmN6RFRLZXVORUU9IiwiYWNjb3VudHVzZXIiOiI0NDQ3MSIsIm1heHBsYW4iOiJwcm9fYiIsImxhbmciOiJlbiIsInVjb3VudHJ5Y29kZSI6IlNHIiwiY291bnRyeWNvZGUiOiJTRyIsIm9yZ2NvZGUiOiIxNTY0MyIsIm9yZ3VuaXQiOiIxNTY0MyIsInJlbGF0aW9uIjoiRU1QTE9ZRUUiLCJocmNvZGUiOiI0NDQ3MSIsInJvbGVzIjpbIkNsaWVudF9BZG1pbiJdLCJ0aW1lem9uZSI6IiswNTozMCIsInBhcmVudCI6Ik5BIiwicGFydG5lciI6IjQ0NDcwIiwiZGVhbGVyIjowLCJhY2NvdW50Ijo5ODI0LCJ1c2VyaWQiOiIyNzg1MiIsImlzU3ViQ2hlY2tQYXJ0bmVyIjpmYWxzZSwiaHJpZCI6MTIwMTk4LCJvcmdpZCI6MjA2MzAsInNoaWZ0aWQiOjQwNzAzLCJjdGltZSI6MTc2OTY2OTU3NzExM30.eQNCuJAmA1ztrmXieTiium8uovhoSzDgR2PHciQBjfc"
        },

    });

    
    
});

