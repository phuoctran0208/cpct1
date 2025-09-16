var apiRefreshToken=apiServer +  '/api/users/refreshToken';
var apiLogout=apiServer +  '/api/users/logout';
var key=0;
function setCookie(cname, cvalue, exdays) {
    const d = new Date();
    d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
    let expires = "expires="+d.toUTCString();
    document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
  }
  
function getCookie(cname) {
    let name = cname + "=";
    let ca = document.cookie.split(';');
    for(let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) == ' ') {
        c = c.substring(1);
      }
      if (c.indexOf(name) == 0) {
        return c.substring(name.length, c.length);
      }
    }
    return "";
  }
function checkLanguage(){
  if(getCookie('language')=="")
    setCookie('language','vi', 365);
}
function refreshToken(page){
        var formData={
          token: getCookie('token'),
          refreshToken: getCookie('Rftoken')
      }
        var dataInput={
          method: 'POST',
          headers: {
              'Content-Type': 'application/json-patch+json; ver=1.0',
              'Authorization': 'Bearer '+ getCookie('token')
          },
          body: JSON.stringify(formData)
      };
        var getRefreshToken = new Promise(
          function(resolve, reject){
            setTimeout( function(){
              },5000);
                  fetch(apiRefreshToken,dataInput)
                  .then(function(response){
                    setTimeout(() => {
                      if(response.status==200)
                        resolve(response.json());
                      else
                        reject(response);
                    }, 1000); 
                  }) 
              });
         getRefreshToken
          .then(function(corse){
              setCookie("token",corse.token,1);
              setCookie("Rftoken",corse.refreshToken,1);
              switch(page){
                case 1: {getProfileAccount();break;} //getProfile
                case 2: {updateProfileAccount();break;} //updateProfileAccount
                case 3: {updatePassAccount();break;} //updatePassAccount
                case 4: {logout();break;} //updatePassAccount
              }
          })
          .catch(function(error){
              switch(error.status){
                  case 401:{
                    //window.location=webServer + "/index.html";
                    break;
                  }
                  case 400:{
                    //window.location=webServer + "/index.html";
                    break;
                }
              }
          })
          .finally(function(){
          })    
}
function setNotication(element,nocation){
  document.querySelector(element).innerHTML=nocation;
  setTimeout( function(){
    document.querySelector(element).innerHTML="";
    },5000);
}
function showToast(toast,message){
  key=1;
  document.querySelector('.form__toast').style.display="block"; 
  if(toast=='success'){
  document.querySelector('.form__toast').innerHTML = 
          '<div class="form__toast-body">'+
              '<div class="form__toast-block">'+
                  '<image src="assets/img/success.png"class="form__toast-icon"></image>'+ 
              '</div>'+
              '<div class="form__toast-block">'+
                  '<p class="form__toast-message">'+ message +'</p>'+
              '</div>'+
              '<div class="form__toast-block">'+
                  '<image src="assets/img/close.png"class="form__toast-close"></image>'+
              '</div>'+
          '</div>';
  }
  else if(toast=='alarm'){
    document.querySelector('.form__toast').innerHTML = 
          '<div class="form__toast-body">'+
              '<div class="form__toast-block">'+
                  '<image src="assets/img/alarm.png"class="form__toast-icon"></image>'+ 
              '</div>'+
              '<div class="form__toast-block">'+
                  '<p class="form__toast-message">'+ message +'</p>'+
              '</div>'+
              '<div class="form__toast-block">'+
                  '<image src="assets/img/close.png"class="form__toast-close"></image>'+
              '</div>'+
          '</div>';
  }
  else{
    document.querySelector('.form__toast').innerHTML = 
          '<div class="form__toast-body">'+
              '<div class="form__toast-block">'+
                  '<image src="assets/img/error.png"class="form__toast-icon"></image>'+ 
              '</div>'+
              '<div class="form__toast-block">'+
                  '<p class="form__toast-message">'+ message +'</p>'+
              '</div>'+
              '<div class="form__toast-block">'+
                  '<image src="assets/img/close.png"class="form__toast-close"></image>'+
              '</div>'+
          '</div>';
  } 
  handleClose();
  setTimeout( function(){
    document.querySelector('.form__toast').innerHTML = '';
    document.querySelector('.form__toast').style.display="none"; 
    },5000);
}
function handleClose(){
  var userClose= document.querySelector('.form__toast-close');
  userClose.onclick = function(){
    document.querySelector('.form__toast').innerHTML = '';
    document.querySelector('.form__toast').style.display="none";
  }
}
function handleLogout(){
  var userClose= document.querySelector('.form-user-logout');
  userClose.onclick = function(){
    logout();
  }
}
function logout(){
  var formData={
    refreshToken: getCookie('Rftoken')
}
  var dataInput={
    method: 'POST',
    headers: {
        'Content-Type': 'application/json-patch+json; ver=1.0',
        'Authorization': 'Bearer '+ getCookie('token')
    },
    body: JSON.stringify(formData)
};
  var getLogout = new Promise(
  function(resolve, reject){
            fetch(apiLogout,dataInput)
            .then(function(response){
              setTimeout(() => {
                if(response.status==204)
                  resolve(response);
                else
                  reject(response);
              }, 1000); 
            }) 
        });
   getLogout
    .then(function(corse){
      if(corse.status=204){
         window.location=webServer + "/index.html";
      }
    })
    .catch(function(error){
        switch(error.status){
            case 401:{
              refreshToken(4);
              break;
            }
            case 400:{
              //window.location=webServer + "/index.html";
              break;
          }
        }
    })
    .finally(function(){
    })  
}
checkLanguage();
handleLogout();
const ntn={
};