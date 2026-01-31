// helper delay
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

/* Task 01: Iterating with Async/Await */
async function iterateWithAsyncAwait(arr) {
  for (const item of arr) {
    await delay(1000);
    console.log(item);
  }
}

/* Task 02 & 03: Awaiting a Call + Error Handling */
async function awaitCall() {
  try {
    const fakeApi = () =>
      new Promise((resolve, reject) => {
        setTimeout(() => {
          Math.random() > 0.3
            ? resolve({ data: "API data received" })
            : reject(new Error("Network error"));
        }, 1000);
      });

    const res = await fakeApi();
    console.log(res.data);
  } catch (err) {
    console.log("Something went wrong. Try again later.");
  }
}

/* Task 04: Awaiting Concurrent Requests */
async function concurrentRequests() {
  const api1 = () => delay(1000).then(() => "Result 1");
  const api2 = () => delay(1500).then(() => "Result 2");

  const results = await Promise.all([api1(), api2()]);
  console.log(results);
}


iterateWithAsyncAwait([1, 2, 3]);
awaitCall();
concurrentRequests();
