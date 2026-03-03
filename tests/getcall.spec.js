import{test,expect}from '@playwright/test'
import { request } from 'node:http'
test('Get Api call',async({request})=>{
    const resp=await request.get("https://jsonplaceholder.typicode.com/posts")
    const respbody=await resp.body()
   const respstatus=resp.status()
   const respjson=resp.json()
   const respheader=resp.headers()
   const respstatustext=resp.statusText()
   console.log(respstatustext)
})