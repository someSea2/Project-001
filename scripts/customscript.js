
const img = document.getElementById("testimg")
const img2 = document.getElementById("testimg2")
const img3 = document.getElementById("testimg3")
const c1 = document.getElementById("test");
const ctx1 = c1.getContext("2d");
const c2 = document.getElementById("test2")
const ctx2 = c2.getContext("2d");
// Clip a rectangular area
ctx1.drawImage(img2,10,10)

ctx1.globalCompositeOperation='source-in';
ctx1.drawImage(img,10,10,500,500)

ctx2.drawImage(img3,10,10)
// Draw red rectangle after clip()
