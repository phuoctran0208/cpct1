var apiLogin=apiServer +  '/api/users/login';
var apiResetPass=apiServer +  '/api/users/resetPassword';
var tokenUser='';
var refreshTokenUser='';
var formData;
var dataInput;
var languagePage;
var languageSelect;
var noticationdone;
function loadLanguage(){
    if(getCookie('language')=='vi'){
        fetch('./assets/lang/vi.json')
            .then((response) => response.json())
            .then((json) => {
                languagePage=json.login;
                changeLanguage();
                document.querySelector('.main__lang-item').src="./assets/img/vi.png";
                languageSelect='vi';
            })
    }
    else{
        fetch('./assets/lang/en.json')
            .then((response) => response.json())
            .then((json) => {
                languagePage=json.login;
                changeLanguage();
                document.querySelector('.main__lang-item').src="./assets/img/en.png";
                languageSelect='en';
            })
}
}
function changeLanguage(){
    document.querySelector('.title-page').innerHTML=languagePage.title;
    document.querySelector('.main__lang-text').innerHTML=languagePage.language;
    document.querySelector('.input-login-name').placeholder=languagePage.username;
    document.querySelector('.input-login-password').placeholder=languagePage.password;
    document.querySelector('.btn-login').value=languagePage.btnlogin;
    document.querySelector('.footer__forget').innerHTML=languagePage.forgetpass;
    document.querySelector('.text-vi').innerHTML=languagePage.selectvi;
    document.querySelector('.text-en').innerHTML=languagePage.selecten;
    document.querySelector('.forget__pass-tittle').innerHTML=languagePage.formforget;
    document.querySelector('.input-forget-name').placeholder=languagePage.nameforget;
    document.querySelector('.input-forget-email').placeholder=languagePage.emailforget;
    document.querySelector('.btn-ok').value=languagePage.btnok;
    document.querySelector('.btn-cancel').value=languagePage.btncancel;
    document.querySelector('.note').innerHTML=languagePage.notepass;
    noticationdone=languagePage.notication;

}
function handleChangeLanguage(){
    var userOver=document.querySelector('.main__lang');
    userOver.onmouseover = function(){
        document.querySelector('.main__lang-form').style.display="block";

    }
    userOver.onmouseout = function(){
        document.querySelector('.main__lang-form').style.display="none";
    }
}
function handleSelectLanguage(){
    var userSelectVn=document.querySelector('.select-vi');
    var userSelectEn=document.querySelector('.select-en');
        userSelectVn.onclick = function(){
            setCookie('language','vi',365);
            document.querySelector('.main__lang-form').style.display="none";
            loadLanguage();
        }
        userSelectEn.onclick = function(){
            setCookie('language','en',365);
            document.querySelector('.main__lang-form').style.display="none";
            loadLanguage();
        }
}
function handleLogin(){
    var createLogin= document.querySelector('#button');
    createLogin.onclick = function(){
        document.querySelector('.loader').style.display="block";
        var user=document.querySelector('input[name="name"]').value;
        var pass=document.querySelector('input[name="password"]').value;
         formData={
            userName:user,
            password:pass
        }
         dataInput={
            method: 'POST',
            headers: {
                'Content-Type': 'application/json-patch+json; ver=1.0',
                'Accept-Language': languageSelect
            },
            body: JSON.stringify(formData)
        };
        var getLogin = new Promise(
            function(resolve, reject){
                    fetch(apiLogin,dataInput)
                    .then(function(response){
                        if(response.status==200)
                        resolve(response.json());
                        else
                        reject(response.json());
                    })
                });
        getLogin
            .then(function(corse){
                tokenUser=corse.token;
                refreshTokenUser=corse.refreshToken;
                setCookie('token', tokenUser,1);
                setCookie('Rftoken', refreshTokenUser,1);
                window.location=webServer + "/account.html";
            })
            .catch(function(error){
                error.then((mes) =>{
                    switch(mes.statusCode){
                        case 404:{
                            showToast('error',mes.message);
                            break;
                        }
                        case 401:{
                            showToast('error',mes.message);
                            break;
                        }
                        case 422:{
                                if(mes.errors.userName!=undefined)
                                    setNotication('.username-error',mes.errors.userName[0]);
                                if(mes.errors.password!=undefined)
                                    setNotication('.password-error',mes.errors.password[0]);
                            break;
                        }
                    }
                })
            })
            .finally(function(){
                document.querySelector('.loader').style.display="none";
            })
    }
}
function showPass(){
    var userOver=document.querySelector('.main__input-img-eye');
    userOver.onmouseover = function(){
        this.src="assets/img/eye.svg";
        document.querySelector('.main__input-text.main__input-hidden').type="text";
    }
    userOver.onmouseout = function(){
        this.src="assets/img/eye-dis.svg";
        document.querySelector('.main__input-text.main__input-hidden').type="password";
    }
}
function handleforgetForm(){
    var userForget= document.querySelector('.footer__forget');
    userForget.onclick = function(){
        document.querySelector('.form__forget').style.animationName ="righttoleft";
        document.querySelector('.form__forget').style.animationFillMode ="forwards";
        document.querySelector('.form__forget').style.display="block";
        setNotication('.forget-notication',"");
        document.querySelector('.input-forget-name').value="";
        document.querySelector('.input-forget-email').value="";  
    }
}
function handleCancel(){
    var userCancel= document.querySelector('.btn-cancel');
    userCancel.onclick = function(){
        document.querySelector('.form__forget').style.animationName ="lefttoright";
        document.querySelector('.form__forget').style.animationFillMode ="forwards";
    }
}
function handleresetPass(){
    var userReset= document.querySelector('.btn-ok');
    userReset.onclick = function(){
        resetPass();  
    }
}
function resetPass(){
        document.querySelector('.forget-loader').style.display="block";
        var user=document.querySelector('.input-forget-name').value;
        var email=document.querySelector('.input-forget-email').value;
         formData={
            userName:user,
            email:email
        }
         dataInput={
            method: 'POST',
            headers: {
                'Content-Type': 'application/json-patch+json; ver=1.0',
                'Accept-Language': languageSelect
            },
            body: JSON.stringify(formData)
        };
        var getResetPass = new Promise(
            function(resolve, reject){
                    fetch(apiResetPass,dataInput)
                    .then(function(response){
                        if(response.status==204)
                        resolve(response);
                        else
                        reject(response.json());
                    }) 
                });
        getResetPass
            .then(function(corse){
                if(corse.status==204)
                    showToast('success',noticationdone);
            })
            .catch(function(error){
                error.then((mes) =>{
                switch(mes.statusCode){
                    case 404:{
                        showToast('error',mes.message);
                        break;
                    }
                    case 400:{
                        showToast('error',mes.message);
                        break;
                    }

                    case 422:{
                            if(mes.errors.userName!=undefined)
                                setNotication('.forget-username-error',mes.errors.userName[0]);
                            if(mes.errors.email!=undefined)
                                setNotication('.forget-email-error',mes.errors.email[0]);
                        break;
                    }
                }
            })
            })
            .finally(function(){
                document.querySelector('.forget-loader').style.display="none";
            })
}
handleforgetForm();
showPass();
handleLogin();
handleCancel();
handleresetPass();
handleChangeLanguage();
handleSelectLanguage();
loadLanguage();

