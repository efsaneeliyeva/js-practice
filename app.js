
// ----------------------------------------------------------------------------->

// const  x = "https://jsonplaceholder.typicode.com/posts";

// const xhr = new XMLHttpRequest();
// xhr.open("GET", x);
// xhr.send();

// xhr.onreadystatechange = ()=>{
//     if(xhr.readyState === 4 ){
//         const data =JSON.parse(xhr.response)
//         const posts = document.getElementById("posts");

//         data.forEach((post)=>{
//             posts.innerHTML+= `
//             <div class="post">
//             <h2>${post.title}</h2>
//             <p>${post.body}</p>
//             </div>
//             `
//         })
//     }
// }


// -----------------------------------------------------------------------------

// const users ="https://jsonplaceholder.typicode.com/users";

// const xhr = new XMLHttpRequest();
// xhr.open("GET", users);
// xhr.send();

// xhr.onreadystatechange = ()=>{
//     if(xhr.readyState === 4){
//         const data  = JSON.parse(xhr.response);
//         const usersList = document.getElementById("usersList");

//         data.forEach((user)=>{
//             usersList.innerHTML+= `
//             <div class="user">
//             <h2>${user.name}</h2>
//             <p>${user.surname}</p>
//             <p>${user.email}</p>
//             </div>
//             `
//         })
//     }
// }


// ------------------------------------------------------------------------------

const p = "https://dummyjson.com/products";

const xhr = new XMLHttpRequest();
xhr.open("GET", p);
xhr.send();

xhr.onreadystatechange = ()=>{
    if(xhr.readyState === 4){
        const data  = JSON.parse(xhr.response);
        const productList = document.getElementById("productList");

        data.products.forEach((product)=>{
            productList.innerHTML+= `
            <div class="product">
            <h2>${product.title}</h2>
            <p> Category: ${product.category}</p>
            <img src="${product.images[0]}" alt="">
            <p> Price: ${product.price}</p>
            </div>
            `
        })
    }
}
