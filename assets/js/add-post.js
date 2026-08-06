
const addpost = document.querySelector(".addPost")
const userId = document.querySelector("#selectUser")
const title = document.querySelector("#title")
const body = document.querySelector("#body")
addpost.addEventListener("submit", (event) => {
    event.preventDefault()
    const newPost = {
        title: title.value,
        userId: parseInt(userId.value),
        body: body.value
    }
    fetch("https://dummyjson.com/posts/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify(newPost)
    })
        .then(respo => respo.json())
        .then(respo => {
            console.log("Added:", respo)
            title.value = ""
            userId.value = ""
            body.value = ""
        })
})

fillUsersSelect()
