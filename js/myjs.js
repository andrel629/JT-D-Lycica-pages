

    var emailGlobal;
    var senhaGlobal;
    
    function navegarComand() {
        
        
        let email = document.getElementById('floatingInput').value
        let passowrd = document.getElementById('floatingPassword').value
        emailGlobal = email
        senhaGlobal = passowrd
        
        if (email != '' && passowrd != '') {
            window.location.href = 'home.html'
            
        } else {
            alert('ta faltando alguma coisa man')
        }
        
    }
    function cat() {
        window;location.href='https://youtu.be/dkDBduisFyk'
        
    }


