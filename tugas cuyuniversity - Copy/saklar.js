    function saklar(action, lamp) {
        let toggle1 = document.getElementById("toggle1");
        let toggle2 = document.getElementById("toggle2");
        let toggle3 = document.getElementById("toggle3");
        
        let lampu1 = document.getElementById("lampu1");
        let lampu2 = document.getElementById("lampu2");
        let lampu3 = document.getElementById("lampu3");

        if(toggle1.checked) {
            lampu1.src = 'assets/image/on.png.png'
            console.log(toggle1.checked);
            } else {
            console.log(toggle1.checked);
            lampu1.src = 'assets/image/off.png.png'
        }
        if(toggle2.checked) {
            lampu2.src = 'assets/image/on.png.png'
            console.log(toggle2.checked);
            } else {
            console.log(toggle2.checked);
            lampu2.src = 'assets/image/off.png.png'
        }
        if(toggle3.checked) {
            console.log(toggle3.checked);
            lampu3.src = 'assets/image/on.png.png'
            } else {
            console.log(toggle3.checked);
            lampu3.src = 'assets/image/off.png.png'
        }
    }