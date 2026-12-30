function fakeApiCall() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ data: "Sample API response" }), 1000);
  });
}

async function awaitCall() {
  const response = await fakeApiCall();
  console.log(response);
}

awaitCall();
