// //edit out all underscores ___

// function ____(){
//     const url =``


//     fetch(url)
//     .then(res => res.json()) // parse response as JSON
//     .then(data => {
//     console.log(data)
           
//             // document.querySelector('p').innerText=data.quote
            

            
           


           

// })
// .catch(err => {
//     console.log(`error ${err}`)
// });

// }

//above, semi boilerplate code for using an API? I need to practice writing it out each time & a ton of other things to become an ok software engineer.

document.querySelector('button').addEventListener('click', getDogName)


//temp comment, make this function real
function getDogName(){
    const url =`https://registry.dog/api/v1`

    
    
    fetch(url)
    .then(res => res.json()) // parse response as JSON
    .then(data => {
    console.log(Math.floor(Math.random()*data.data.length+1))
    // console.log(data.data[0].general.name)
    const index = Math.floor(Math.random()*data.data.length + 1)

    const dogname = data.data[index].general.name
    document.querySelector('.dogName').innerText = dogname
    
    document.querySelector('.dogInfo').innerText = data.data[index].general.longDescription


    const urltwo = `https://api.giphy.com/v1/gifs/search?api_key=2WbdeMijHvEL1hMP1LBWyCbLg3tweSBm&q=${dogname}`
    fetch(urltwo)
    .then(res => res.json()) // parse response as JSON
    .then(data => {
        console.log(data.data[0]) 
        
        document.querySelector('iframe').src= `${data.data[0].
            embed_url}` 
    })
    .catch(err => {
        console.log(`error ${err}`)
    });   

            
           


           

})
.catch(err => {
    console.log(`error ${err}`)
});

}


//With help from Justin Fadma and MERYEM!
//TODO Readme with PICTURE
