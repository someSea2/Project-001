
    let onomatopoeias
    let bodySenses
async function loadShit(){

    try{
let loadFile1 = (await fetch("/txtfiles/onomatopeias.txt")
.then(function(res){
    return res.text()
})
.then(function(text){
    return text
}))
let loadFile2 = (await fetch("/txtfiles/bodysenses.txt")
.then(function(res){
    return res.text()
})
.then(function(text){
    return text
}))
onomatopoeias = loadFile1.split("\r\n")
bodySenses = loadFile2.split("\r\n")
if(loadFile1.length<=1||loadFile1==undefined)
    throw new Error("Error at loading onomatopeias")
else if (loadFile2.length<=1||loadFile2==undefined)
    throw new Error("Error at loading bodysenses")

}catch(err){
    console.log("error detected:",err.message)
}finally{
console.log(`
    Files loaded!
    ${onomatopoeias}
    ${bodySenses}
    `)
}
}
function renderText(text){
    let output = document.getElementById("generator_output")
    output.innerText = text
}
function generate(){
    console.log("generating")
    
    let word1 = onomatopoeias[Math.floor(Math.random()*onomatopoeias.length)]
    let word2 = bodySenses[Math.floor(Math.random()*bodySenses.length)]
    console.log(word1,word2)
    let vowels = 'aeiouy'
    let consonants = 'bcdfghjklmnpqrstvwxz'
    if(vowels.includes(word1[word1.length-1]&&word2.length>3)){
        word2 = word2.slice(1, word2.length)
    } else if (word1.length>3){
        word1 = word1.slice(0,word1.length-1)
    }

    if(vowels.includes(word1[word1.length-1])&&vowels.includes(word2[0])&&word1.length>3&&word2.length>3){
word2 = word2.slice(1,word2.length)
         word1 = word1.slice(0,word1.length-1)
    }else if(word2.length>3){
        word2 = word2.slice(1,word2.length)
    }else if (word1.length>3){
                 word1 = word1.slice(0,word1.length-1)
    }
    if(consonants.includes(word1[word1.length-1])&&consonants.includes(word2[0])&&word1.length>3){
         word2 = word2.slice(1,word2.length)
         word1 = word1.slice(0,word1.length-1)
    }else if(word2.length>3){
        word2 = word2.slice(1,word2.length)
    }else if (word1.length>3){
                 word1 = word1.slice(0,word1.length-1)
    }
    renderText(word1+word2)
}
loadShit()