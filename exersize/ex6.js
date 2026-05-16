function delayedUpperCase(str) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (typeof str === "string") {
        resolve(str.toUpperCase());
      } else {
        reject(str);
      }
    }, 500);
  });
}

// Example usage
delayedUpperCase("hello world")
  .then((result) => {
    console.log("Resolved:", result);
  })
  .catch((error) => {
    console.log("Rejected:", error);
  });