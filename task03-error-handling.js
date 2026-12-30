function unreliableApiCall() {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error("Network failure")), 1000);
  });
}

async function awaitCall() {
  try {
    const response = await unreliableApiCall();
    console.log(response);
  } catch {
    console.error("Unable to load data right now. Please try again later.");
  }
}

awaitCall();
