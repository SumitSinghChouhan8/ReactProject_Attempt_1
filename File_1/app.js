/*let promise=new Promise((resolve,reject)=>{
    console.log("I am promise");
    promise("every thing fine");
});*/

/*const getPromise = ()=>{
   return new Promise((resolve,reject)=>{
    console.log("I am promise");
    //resolve("every thing fine");
    reject("network error");
});
};

let promise=getPromise();
promise.then((res)=>{
    console.log("promised fullfield",res);
});

promise.catch((err)=>{
console.log("rejected",err);
});
*/

/*function asycFunc1(){
return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("some data 1");
        resolve("all thing clear");
    },4000);
});

}

function asycFunc2(){
return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("some data 2");
        resolve("all thing clear again");
    },4000);
});

}

console.log("fetching data 1");
asycFunc1().then((res)=>{
//console.log(res);
console.log("fetching data 2");
asycFunc2().then((res)=>{

});
});*/

/*
function api(){
    return new Promise((resolve,reject)=>{
setTimeout(()=>{
    console.log("wheather data");
    resolve(200);
},2000);
    });
}
// async function getWheatherData(){
//     await api();
//     await api();
// }

(async function (){
    await api();
    await api();
})();
*/

/*let factData=document.querySelector("#facts");

const URL="https://kitsu.io/api/edge/anime?include=categories,mediaRelationships.destination";
// let promise=fetch(URL);
// console.log(promise);

const getFacts=async()=>{
    console.log("getting daya ......");
    let response=await fetch(URL);
console.log(response);
let data=await response.json();
console.log(data);
//console.log(data[0][0].canonicalTitle);


}*/

console.log("hello world");
