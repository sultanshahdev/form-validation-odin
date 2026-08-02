let email = document.querySelector('#email');
let countrySelect = document.querySelector('#country');
let postalCode = document.querySelector('#postalcode');
let password = document.querySelector('#password');
let confirmPass = document.querySelector('#confirm-password');
let form = document.querySelector('form');
 let constraints = 
    {
    'ch': [
      "^(CH-)?\\d{4}$",
      "Swiss postal codes must have exactly 4 digits: e.g. CH-1950 or 1950",
    ],
    'fr': [
      "^(F-)?\\d{5}$",
      "French postal codes must have exactly 5 digits: e.g. F-75012 or 75012",
    ],
    'de': [
      "^(D-)?\\d{5}$",
      "German postal codes must have exactly 5 digits: e.g. D-12345 or 12345",
    ],
    'nl': [
      "^(NL-)?\\d{4}\\s*([A-RT-Z][A-Z]|S[BCE-RT-Z])$",
      "Dutch postal codes must have exactly 4 digits, followed by 2 letters except SA, SD and SS",
    ],
    };

form.addEventListener('submit',(e)=>
{   
    e.preventDefault();
});

email.addEventListener('input',()=>
{
    let isValid = email.validity.valid; 
    let errorMsg = email.parentElement.querySelector('span');

    if(!isValid && email.validity.typeMismatch)
    {
       
        errorMsg.innerText = `Please Enter a Valid Email!`;
        
        
    }
     
    
    else if(!email.value.endsWith('@iba-suk.edu.pk'))
    {
        errorMsg.innerText = 'The email should belong to Sukkur IBA Mailing Domain';
    }
    
    else
    {
        errorMsg.innerText = 'Good';
        
    };
})

let checkPostalCode = function()
{
    let country = countrySelect.value;
    let errorMsg = postalCode.parentNode.querySelector('span')
   
    let reg = new RegExp(constraints[country][0], "");

    if(reg.test(postalCode.value))
    {
        errorMsg.innerText = '';
    }
    else
    {
        errorMsg.innerText = constraints[country][1];
    }
}

countrySelect.addEventListener('change',checkPostalCode);
postalCode.addEventListener ('input',checkPostalCode);


let passwordValidation 
= 
{
    'symbolCheck' :["(?=.*[^A-Za-z\d])" ,'password must contain at least one special character (symbol)'],
    'characterCheck' : ["(?=.*[A-Za-z])", 'password must contain atleast one alphabet character'],
    'numberCheck' : ["[0-9]", 'password must contain atleast one number']
};

let checkForPasswordValidity=function()
{
    let isValid = password.validity.valid;
    let value = password.value;
    let errorMsg = password.parentElement.querySelector('span');
    let regExpSymbol = new RegExp(passwordValidation['symbolCheck'][0]);
    let regExpChar = new RegExp(passwordValidation['characterCheck'][0]);
    let regExpNumber = new RegExp(passwordValidation['numberCheck'][0]);
    
    errorMsg.innerText = '';
    password.validity.valid=true;
    
        if(password.validity.tooShort)
        {
            errorMsg.innerText += 'password should be atleast 8 characters long';
            password.validity.valid=false;
        }
        if(password.validity.tooLong)
        {
            errorMsg.innerText += 'password cannot be longer than 16 characters';
            password.validity.valid=false;
        }
        if(!regExpSymbol.test(value))
        {
            errorMsg.innerText += 'password should contain atleast one Special Character';
            password.validity.valid=false;
        }
        if(!regExpChar.test(value))
        {
            errorMsg.innerText +='password should contain atleast one Alphabet Character'
            password.validity.valid=false;
        }
        if(!regExpNumber.test(value))
        {
            errorMsg.innerText +='password should contain atleast one Number(1-9)'
            password.validity.valid=false;
        }
    
}

password.addEventListener('input',checkForPasswordValidity);
password.addEventListener('input',checkConfirmPass);


let checkConfirmPass= function()
{
    let errorMsg = confirmPass.parentElement.querySelector('span');
    let passMatch = password.value;

    errorMsg.innerText = '';


    if(!password.validity.valid)
    {
        errorMsg.innerText += 'enter a valid pass';
        return;
    }
    if(password.value !== confirmPass.value)
    {
        errorMsg.innerText += 'both passwordss should match'
    }
   

}

confirmPass.addEventListener('input',checkConfirmPass);