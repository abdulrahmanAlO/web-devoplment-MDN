let myButton = document.querySelector("Button");
let myHead = document.querySelector("h1");

function setUserName() {
  
  const myName = prompt("Please enter your name.");
  
  if(!myName){
    setUserName();
  }

  localStorage.setItem("name", myName);
  myHead.textContent = `Mozilla is cool, ${myName}`;

} 

if (!localStorage.getItem("name")){

  setUserName();

} else {
  const storedName = localStorage.getItem("name");
  myHead.textContent = `Mozilla is cool, ${storedName}`;
}



myButton.addEventListener("click", () => {
  setUserName();
});



const myImage = document.querySelector("img");

myImage.addEventListener ("click", () => 
{
   if (myImage.getAttribute("src") == "images/img.png"){
    myImage.setAttribute("src", "images/img-2.png");

   }else{
    myImage.setAttribute("src", "images/img.png");

   }

});







  





