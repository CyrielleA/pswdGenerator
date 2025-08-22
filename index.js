//tableaux
const letters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];
const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const specials = ["~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];


//retourne les bons tableaux et affiche les caractères
function send(){ 
    let totalChars = [];
     for(i = 0; i < letters.length; i++) {
            totalChars.push(letters[i]);
            }
    let isChiffres = document.getElementById("chiffres").checked
    let isSpeciaux = document.getElementById("speciaux").checked
    
    if(isChiffres === true){
        for(i = 0; i < numbers.length; i++) {
            totalChars.push(numbers[i]);
        }
    }
    if(isSpeciaux === true){
        for(i = 0; i < specials.length; i++) {
            totalChars.push(specials[i]);
        }
    }    
    
    let rangeValue = document.getElementById("range").value;
    let pass1 = generatePass(rangeValue, totalChars)
    let pass2 = generatePass(rangeValue, totalChars)
    let pswdEL = document.getElementById("pswd1");
    let pswdEL2 = document.getElementById("pswd2");
    pswdEL.innerText = pass1;     
    pswdEL2.innerText = pass2;
    
}

//randomise les caractères
function generatePass(max, characters) {
    let pass = "";
    for (let i = 0; i < max; i++) {
        let char = Math.floor(Math.random() * characters.length);
        pass += characters[char];
    }  
    return pass;
}

//Affiche la taille du mot de passe
const range = document.getElementById("range");
const rangeValue = document.getElementById("rangeValue");
rangeValue.textContent = range.value;
range.addEventListener("input", () => {
  rangeValue.textContent = range.value;
});
