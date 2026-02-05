function formvalidation(){
    
    let e = document.getElementById('user_name').value.trim();
    let f = document.getElementById('password').value.trim();

     if (e !== '' && f !== ''){
        window.alert('Successful');
     }
     else{
        window.alert('Please fill out all field');
     }

}





