const elEmoji1 = document.querySelector(".js-emoji-1")
const elEmoji2 = document.querySelector(".js-emoji-2")
const elEmoji3 = document.querySelector(".js-emoji-3")
const elEmoji4 = document.querySelector(".js-emoji-4")
const elEmoji5 = document.querySelector(".js-emoji-5")

let currentEmoji = 1;
let currentColor = 0;

const elAvatar = document.querySelector(".js-avatar")

elEmoji1.addEventListener("click", function(){
    currentEmoji = 1
    emojiUrl()
})

elEmoji2.addEventListener("click", function(){
    currentEmoji = 2
    emojiUrl()
})

elEmoji3.addEventListener("click", function(){
    currentEmoji = 3
    emojiUrl()
})

elEmoji4.addEventListener("click", function(){
    currentEmoji = 4
    emojiUrl()
})

elEmoji5.addEventListener("click", function(){
    currentEmoji = 5
    emojiUrl()
})

const elWhiteColor = document.querySelector(".js-white-color")
const elBlackColor = document.querySelector(".js-black-color")

elWhiteColor.addEventListener("click", function(){
    currentColor = 0
    emojiUrl()
})

elBlackColor.addEventListener("click", function(){
    currentColor = 1
    emojiUrl()
})

function emojiUrl(){
    elAvatar.src = `/assets/${currentEmoji}.${currentColor}.png`
}