function runAfterDelay(callback) {
  setTimeout(() => {
    callback();
  }, 2000);
}

// Example usage
runAfterDelay(() => {
  console.log("Executed after 2 seconds");
});