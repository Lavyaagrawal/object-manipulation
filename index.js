//async / await
//👉 Async/await is syntactic sugar over promises that makes asynchronous code look synchronous and easier to manage
const posts=[
    {title: "post one",body: "this is post one"},
    {title: "post two",body: "this is post two"}
    
    ];
function getPosts(){
    setTimeout(()=>{
        let output='';
        posts.forEach((post,index)=>{
            output+=`<li>${post.title}</li>`
        });
        document.body.innerHTML=output;
    },1000);
}
function createPost(post){
    return new Promise((resolve, reject) => {
         setTimeout(() => {
           posts.push(post);

           const error=false;
           if(!error){
            resolve()
           } else{
            reject("Error: something went wrong")
           }
         }, 4000);
    });
   
}

// createPost({ title: "post three",body: "this is post three"
// }).then(getPosts).catch(err=>console.log(err));




//Async/ Await

async function init(){
    await createPost({ title: "post three",body: "this is post three"
 });
 getPosts();
}
init();

