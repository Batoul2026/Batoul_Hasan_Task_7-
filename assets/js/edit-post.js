const form = document.querySelector(".editPost")
const title = document.querySelector("#title")
const body = document.querySelector("#body")
const userId = document.querySelector("#selectUser")
let params = new URLSearchParams(window.location.search)
let id = params.get("id")
async function loadPost() {
    let post = await getPost(id)

    title.value = post.title
    body.value = post.body
    userId.value = post.userId
}
// fillUsersSelect()

form.addEventListener("submit", async (event) => {
    event.preventDefault()
    let updatedPost = {
        title: title.value,
        body: body.value,
        userId: parseInt(userId.value)
    }

    let res = await fetch(`https://dummyjson.com/posts/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Accept":"application/json"
        },
        body: JSON.stringify(updatedPost)
    })

    let data = await res.json()
  
    location.href = `post.html?id=${id}`
      console.log("Updated:", data)
})
fillUsersSelect()
loadPost()
