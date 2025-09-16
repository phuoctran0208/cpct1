var apiAccount= apiServer + '/api/users/profile';
var apiChangePass= apiServer+ '/api/users/changePassword';
var formData;
var dataInput;
function getProfileAccount(){
    var getProfile = new Promise(
    function(resolve, reject){
        var dataInput={
            method: 'GET',
            headers: {
                'Content-Type': 'application/json-patch+json; ver=1.0',
                'Authorization': 'Bearer '+ getCookie('token'),
                'Accept-Language': 'vi'
            }
        };
        fetch(apiAccount,dataInput)
        .then(function(response){
            if(response.status==200)
            resolve(response.json());
            else
            reject(response);
        }) 
    }
);
getProfile
    .then(function(corse){
        document.querySelector('.page__right-user').innerHTML= corse.lastName +' '+ corse.firstName;
        document.querySelector('.info-username').value=corse.userName;
        document.querySelector('.info-approved').value=corse.roles;
        document.querySelector('.info-lastname').value=corse.lastName;
        document.querySelector('.info-firstname').value=corse.firstName;
        document.querySelector('.info-email').value=corse.email;
        // document.querySelector('.page__bottom-approve').value=corse.roles;
    })
    .catch(function(error){
        switch(error.status){
            case 401:{
                refreshToken(1);
                break;
            }
        }
    })
    .finally(function(){
    })
}
function handleUpdateProfile(){
    var createSave= document.querySelector('.info-btn-save');
    createSave.onclick = function(){
        updateProfileAccount();
    }
}
function updateProfileAccount(){
        var firstName=document.querySelector('.info-firstname').value;
        var lastName=document.querySelector('.info-lastname').value;
        var email=document.querySelector('.info-email').value;
            document.querySelector('.info-loader').style.display="block";
            formData={
                firstName: firstName,
                lastName: lastName,
                email: email
            }
            dataInput={
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json-patch+json; ver=1.0',
                'Authorization': 'Bearer '+ getCookie('token'),
                'Accept-Language': 'vi'
            },
            body: JSON.stringify(formData)
            };
            var updateProfile = new Promise(
                function(resolve, reject){
                fetch(apiAccount, dataInput)
                .then(function(response){
                    if(response.status==204)
                    resolve(response);
                    else
                    reject(response.json());
                });
            })
            updateProfile
            .then(function(corse){
                if(corse.status==204)
                {
                showToast('success','Cập nhật thành công');
                getProfileAccount();
                }
            })
            .catch(function(error){
                error.then((mes) =>{
                    switch(mes.statusCode){
                        case 401:{
                            refreshToken(2);
                            break;
                        }
                        case 404:{
                            showToast('error',mes.message);
                            break;
                        }
                        case 400:{
                            showToast('error',mes.message);
                            break;
                        }
                        case 422:{
                                if(mes.errors.firstName!=undefined)
                                    setNotication('.info-firstname-error',mes.errors.firstName[0]);
                                if(mes.errors.lastName!=undefined)
                                    setNotication('.info-lastname-error',mes.errors.lastName[0]);
                                if(mes.errors.email!=undefined)
                                    setNotication('.info-email-error',mes.errors.email[0]);
                            break;
                        }
                    }
                })
            })
            .finally(function(){
                document.querySelector('.info-loader').style.display="none";
            })
}
function handleChangePass(){
    var createChange= document.querySelector('.info-btn-changepass');
    createChange.onclick = function(){
        document.querySelector('.form__changepass').style.animationName ="righttoleft";
        document.querySelector('.form__changepass').style.animationFillMode ="forwards";
        document.querySelector('.form__changepass').style.display="block";
        document.querySelector('.changepass-oldpass').value="";
        document.querySelector('.changepass-newpass').value="";
        document.querySelector('.changepass-renewpass').value="";
    }
}
function handleSavePass(){
    var createSave= document.querySelector('.changepass-btn-save');
    createSave.onclick = function(){
        updatePassAccount();
    }
}
function updatePassAccount(){
        var oldPass=document.querySelector('.changepass-oldpass').value;
        var newPass=document.querySelector('.changepass-newpass').value;
        var renewPass=document.querySelector('.changepass-renewpass').value;
        if(newPass!=renewPass){
            showToast('error',"Xác nhận mật khẩu mới chưa khớp");
        }
        else if(oldPass =="" || newPass=="" || renewPass == ""){
            showToast('error',"Mật khẩu là trường bắt buộc");
        }
        else{
            document.querySelector('.changepass-loader').style.display="block";
            formData={
                oldPassword: oldPass,
                newPassword: newPass,
            }
            dataInput={
            method: 'POST',
            headers: {
                'Content-Type': 'application/json-patch+json; ver=1.0',
                'Authorization': 'Bearer '+ getCookie('token'),
                'Accept-Language': 'vi'
            },
            body: JSON.stringify(formData)
            };
            var updatePass = new Promise(
                function(resolve, reject){
                fetch(apiChangePass, dataInput)
                .then(function(response){
                    if(response.status==204)
                    resolve(response);
                    else
                    reject(response.json());
                });
            })
            updatePass
            .then(function(corse){
                if(corse.status==204){
                    showToast('success','Đổi mật khẩu thành công');
                    document.querySelector('.form__info').style.display="none";
                    document.querySelector('.form__changepass').style.display="none";
                    window.location=webServer + "/index.html";
                }
            })
            .catch(function(error){
                error.then((mes) =>{
                    switch(mes.statusCode){
                        case 401:{
                            refreshToken(3);
                            break;
                        }
                        case 404:{
                            showToast('error',mes.message);
                            break;
                        }
                        case 400:{
                            showToast('error',mes.message);
                            break;
                        }
                        case 422:{
                                // if(mes.errors.firstName!=undefined)
                                //     setNotication('.info-firstname-error',mes.errors.firstName[0]);
                                // if(mes.errors.lastName!=undefined)
                                //     setNotication('.info-lastname-error',mes.errors.lastName[0]);
                                // if(mes.errors.email!=undefined)
                                //     setNotication('.info-email-error',mes.errors.email[0]);
                            break;
                        }
                    }
                })
            })
            .finally(function(){
                document.querySelector('.changepass-loader').style.display="none";
            })
        }
    }
function showPass(){
    var userOverOldPass=document.querySelector('.img-eye-oldpass');
    var userOverNewPass=document.querySelector('.img-eye-newpass');
    var userOverRenewPass=document.querySelector('.img-eye-renewpass');
    userOverOldPass.onmouseover = function(){
        this.src="assets/img/eye.svg";
        document.querySelector('.changepass-oldpass').type="text";
    }
    userOverOldPass.onmouseout = function(){
        this.src="assets/img/eye-dis.svg";
        document.querySelector('.changepass-oldpass').type="password";
    }
    userOverNewPass.onmouseover = function(){
        this.src="assets/img/eye.svg";
        document.querySelector('.changepass-newpass').type="text";
    }
    userOverNewPass.onmouseout = function(){
        this.src="assets/img/eye-dis.svg";
        document.querySelector('.changepass-newpass').type="password";
    }
    userOverRenewPass.onmouseover = function(){
        this.src="assets/img/eye.svg";
        document.querySelector('.changepass-renewpass').type="text";
    }
    userOverRenewPass.onmouseout = function(){
        this.src="assets/img/eye-dis.svg";
        document.querySelector('.changepass-renewpass').type="password";
    }
}
function handleCloseChangPass(){
    var createChange= document.querySelector('.changepass-btn-cancel');
    createChange.onclick = function(){
        document.querySelector('.form__changepass').style.animationName ="lefttoright";
        document.querySelector('.form__changepass').style.animationFillMode ="forwards";
    }
}
function overUser(){
    var createHover= document.querySelector('.page__right-btn');
    createHover.onmouseover=function(){
        document.querySelector('.form__user').style.display="block";
    }
    createHover.onmouseout=function(){
        document.querySelector('.form__user').style.display="none";
    }
}
function overSelect(){
    var createHover= document.querySelector('.form__user');
    createHover.onmouseover=function(){
        document.querySelector('.form__user').style.display="block";
    }
    createHover.onmouseout=function(){
        document.querySelector('.form__user').style.display="none";
    }
}
function handleInfo(){
     var userOver= document.querySelector('.form-user-info');
     userOver.onclick = function(){
        document.querySelector('.form__user').style.display="none";
        document.querySelector('.form__info').style.animationName ="righttoleft";
        document.querySelector('.form__info').style.animationFillMode ="forwards";
        document.querySelector('.form__info').style.display="block";
     }
}
function handleCloseInfo(){
    var userOver= document.querySelector('.info-btn-cancel');
    userOver.onclick = function(){
        document.querySelector('.form__info').style.animationName ="lefttoright";
        document.querySelector('.form__info').style.animationFillMode ="forwards";
    }
}
// read barcode
async function startDetection() {
     //we start the device's camera
     let video = document.getElementById('barcode-detection-video');
     let stream = await navigator.mediaDevices.getUserMedia({ video: {facingMode: "environment"}});
     video.srcObject = stream;
     video.play();
 
     //for the purpose of this demo, we're only detecting QR codes, but there are plenty of other barcodes formats we could detect
     //see https://developer.mozilla.org/en-US/docs/Web/API/Barcode_Detection_API#supported_barcode_formats
     let barcodeDetector = new BarcodeDetector({formats: ["qr_code"] });
 
     video.addEventListener('loadedmetadata', async function(){
        let canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        let context = canvas.getContext('2d');
 
        let checkForQrCode = async function(){
            //we draw the current view from the camera on a canvas
            context.drawImage(video, 0, 0, canvas.width, canvas.height);
 
            //then we pass that canvas to the barcode detector
            let barcodes = await barcodeDetector.detect(canvas);
                        
            if (barcodes.length > 0) {
                let barcodeData = barcodes[0].rawValue;
                alert("Detected QR code with the following content: "+barcodeData); 
            };
          
           requestAnimationFrame(checkForQrCode);
        };
       
        checkForQrCode();
    });
}
startDetection();
getProfileAccount();
showPass();
handleCloseChangPass();
overUser();
overSelect();
handleChangePass();
handleSavePass();
handleUpdateProfile();
handleSavePass();
handleInfo();
handleCloseInfo();
handleCamera();
handleCloseCamera();

