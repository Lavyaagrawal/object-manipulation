// //What happens:
// createPost() starts (takes 4 sec)
// Immediately getPosts() runs (after 1 sec)
// But post is NOT added yet
// 👉 Result: "post three" is missing
// ✅ Why callback is used
// A callback means:
// 👉 “Run this function ONLY AFTER my task is finished”//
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
function createPost(post,callback){
    setTimeout(()=>{
        posts.push(post);
        callback();
    },4000);
}
createPost({title: 'post threee',body: "this is post three"},getPosts)