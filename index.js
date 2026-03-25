//promise
//Promises are used to handle asynchronous operations in a cleaner and more manageable way than callbacks, with built-in error handling.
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
    });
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


//promise.all

const promise1=Promise.resolve("hello world");
const promise2 = 10;
const promise3 = new Promise((resolve,reject)=>
    setTimeout(resolve,2000,"goodbye"));

Promise.all([promise1,promise2,promise3]).then(values=>console.log(values));