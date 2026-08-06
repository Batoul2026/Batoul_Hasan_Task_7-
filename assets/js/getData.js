async function getUsers() {
let users = await fetch("https://dummyjson.com/users?limit=208")
users = await users.json()
    return users
    // console.log(users);
}

async function getPosts() {
    let posts = await fetch("https://dummyjson.com/posts")
    posts = await posts.json()
    return posts
    // console.log(posts);
}
async function getPost(id) {
let inform = await fetch(`https://dummyjson.com/posts/${id}`)
 inform = await inform.json()
    return inform
    // console.log(inform);

}
async function getComments(id) {
    let res = await fetch(`https://dummyjson.com/posts/${id}/comments`)
    let data = await res.json()
    return data.comments   
    // console.log(data.comments );
}
const fillUsersSelect = async () => {
    const usersData = await getUsers()
    usersData.users.forEach(user => {
        userId.innerHTML += `
            <option value="${user.id}">
                ${user.firstName} ${user.lastName}
            </option>
        `
    })
}

