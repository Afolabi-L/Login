// Show Hidden Password
const showHiddenPw = (loginPass, loginEye) => {
    const input = document.getElementById(loginPass),   
    iconEye = document.getElementById(loginEye)

    //Or use this if you want to use querySelector instead
    // const input = document.querySelector(`#${loginPass}`);
    // const iconEye = document.querySelector(`#${loginEye}`);

    
    iconEye.addEventListener("click", () => {
    // Change Password to text
    if (input.type === "password") {
        // Switches to text
        input.type = "text"

        // Icon Change
        iconEye.classList.add("ri-eye-line")
        iconEye.classList.remove("ri-eye-off-line")
    } else {
        // Change Bac To Password
        input.type = "password"

        // Icon Change
        iconEye.classList.remove("ri-eye-line")
        iconEye.classList.add("ri-eye-off-line")
    }
})
}

showHiddenPw("login-pass", "login-eye")