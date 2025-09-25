import { test, expect } from '@playwright/test';

test('All Calls', async ({ request }) => {
  const endpoint = 'https://api.restful-api.dev/objects';

  const  getresponse = await request.get(endpoint);

  console.log(await getresponse.json())

  expect(getresponse.ok()).toBeTruthy();

  console.log(getresponse.status());

   //Post Call
   
  const postpayload = {
                            "name": "Creating Apple",
                            "data": {
                                        "year": 2025,
                                        "price": 2511.99,
                                        "CPU model": "Intel Core i12",
                                        "Hard disk size": "3 TB"
                                    }
                        }

  const  postresponse = await request.post(endpoint,{data: postpayload});

  console.log(await postresponse.json());

  expect(postresponse.ok()).toBeTruthy();

  console.log(postresponse.status());

  const json = await postresponse.json();

  const ID = await json.id;

//PUT call

 const newendpoint = `https://api.restful-api.dev/objects/${ID}`;

 const putpayload = {
                    "name": "Puting Apple",
                    "data": {
                        "year": 2025,
                        "price": 2511.99,
                        "CPU model": "Intel Core i12",
                        "Hard disk size": "3 TB"
                            }
                  }

  const  putresponse = await request.put(newendpoint,{data: putpayload});

  console.log(await putresponse.json());

  console.log(putresponse.status());

  //Patch Call
   const patchpayload = {
                    "name": "Patching Apple",
                    "data": {
                        "year": '25894',
                        
                            }
                  }
  const  patchresponse = await request.patch(newendpoint,{data: patchpayload});
  console.log(await patchresponse.json());
  console.log(patchresponse.status());

  //Delete call
 
  const  deleteresponse = await request.delete(newendpoint);
  console.log(await deleteresponse.json());
  console.log(deleteresponse.status());

  //get response to verify that deleted data is not present

  const  getdeletedresponse = await request.get(newendpoint);

  expect(getdeletedresponse.ok()).toBeFalsy();


  });