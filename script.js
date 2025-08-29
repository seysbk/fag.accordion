'use strict'

//DOM selections
const buttons = document.querySelectorAll(".button")
const questions = document.querySelectorAll("h2")
const answers = document.querySelectorAll(".answers")

//click listeners
for (let accordionNum = 0; accordionNum <4; accordionNum++){
    let toggle=false;
    questions[accordionNum].addEventListener(
    'click',function(){
        console.log('click')
        answers[accordionNum].classList.toggle('hide')
        questions[accordionNum].style.color="hsl(292, 42%, 14%)";
        if(toggle){
            buttons[accordionNum].src="./images/icon-plus.svg";
        }
        else{
            buttons[accordionNum].src="./images/icon-minus.svg";
        }
        toggle=!toggle;     
    }
)
}