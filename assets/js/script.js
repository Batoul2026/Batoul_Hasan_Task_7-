const cards = document.querySelector(".cards")
async function read() {
    let data = await getPosts()
    let usersData=await getUsers()
    let posts = data.posts
    let users =usersData.users
    posts.forEach(post => {
    let user = users.find(u => u.id === post.userId)
    let fullName = `${user.firstName} ${user.lastName}`
        cards.innerHTML += `<div class="card">
            <h1>${post.title}</h1>
            <p>${post.body}</p>
            <h3><i class="fa-regular fa-heart" style="color: brown;"></i> likes${post.reactions.likes}</h3>
            <h2>userName: ${fullName}</h2>
            <button> <a href="/post.html?id=${post.id}">View Details</a></button>
        </div>
        <hr>`
    })
}

read()