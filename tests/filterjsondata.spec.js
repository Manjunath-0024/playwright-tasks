import{test,expect} from '@playwright/test'
test("Filter json data",async({request})=>{
   const response= await request.get("'https://api.example.com/users'")
   expect(response.status()).toBe(200)

   const data=await response.json()
   const admindata=data.filter(user=>user.role==='Manju')
   console.log(admindata)
   expect(admindata.length).toBeGreaterThan(0)
})