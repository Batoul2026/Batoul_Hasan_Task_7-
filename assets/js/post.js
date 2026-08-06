
let params = new URLSearchParams(window.location.search)
let id = params.get("id")
const parent = document.querySelector(".parent")
const commentsBox = document.querySelector(".comments")
// دالة عرض البوست
async function readPost() {
let post = await getPost(id)
let users = await getUsers()
let user = users.users.find(u => u.id === post.userId)
let fullName = `${user.firstName} ${user.lastName}`
parent.innerHTML = `
    <h1>${post.title}</h1>
    <p>${post.body}</p>
    <h3>Likes: ${post.reactions.likes}//${post.reactions.dislikes}</h3>
    <h3>Tags: ${post.tags.join(", ")}</h3>
    <h2>Author: ${fullName}</h2>`



let comments = await getComments(id)
comments.forEach(c => {
    commentsBox.innerHTML += `
        <div class="comment"> comments:
            <h4>   ${c.user.username}</h4>
            <p>${c.body}</p>
        </div>`
    })
    const bttn =document.querySelector(".bttn")
    bttn.innerHTML += `
        <button><a href="edit-post.html?id=${id}">edit Post</a></button>
     
    `
}
readPost()
const cancel=document.querySelector(".delete")
cancel.addEventListener("click",async()=>{
     let res = await fetch(`https://dummyjson.com/posts/${id}`, {
        method: "DELETE"
    })
        let data = await res.json()

    location.href = "posts.html"
    console.log(data)
})



