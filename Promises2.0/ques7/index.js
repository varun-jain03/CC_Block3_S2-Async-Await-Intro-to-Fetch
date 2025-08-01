fetch('https://jsonplaceholder.typicode.com/users')
    .then(resonse => resonse.json())
    .then((data) => {
        console.log(data)
    })
    .then(error => console.log(error))
    