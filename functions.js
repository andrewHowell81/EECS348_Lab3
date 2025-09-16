function alert_paragraph_color()
{
    var br_R = document.getElementById("br_R").value;
    var br_G = document.getElementById("br_G").value;
    var br_B = document.getElementById("br_B").value;
    var br_width = document.getElementById("br_width").value;

    var bg_R = document.getElementById("bg_R").value;
    var bg_G = document.getElementById("bg_G").value;
    var bg_B = document.getElementById("bg_B").value;

    var paragraph = document.getElementById("special");

    paragraph.style.borderColor = `rgb(${br_R},${br_G},${br_B})`;
    paragraph.style.borderWidth = br_width; 
    paragraph.style.backgroundColor = `rgb(${bg_R},${bg_G},${bg_B})`
}

function validate()
{
    var pass1 = document.getElementById("pass1").value;
    var pass2 = document.getElementById("pass2").value;

    var warning = document.getElementById("warning");

    if (!(pass1 === pass2))
    {
        warning.textContent = "Passwords are NOT the same";
        warning.style.color = 'red';
    }
    else if (pass1.length<8)
    {
        warning.textContent = "Password too short";
        warning.style.color = 'red';
    }
    else
    {
        warning.textContent = "Passwords are the same";
        warning.style.color = 'green';
    }
}