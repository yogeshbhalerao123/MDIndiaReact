function fetchData() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let success = Math.random() > 0.5;

            if (success) {
                resolve({ data: "Fetched data" });
            } else {
                reject("Error fetching data");
            }

        }, 2000);

    });

}

fetchData()
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });