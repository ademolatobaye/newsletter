function myform(){
    let email = document.getElementById("email").value.trim();
    let error = document.getElementById("error");
    

    if(email == "" || email == null){
        error.textContent = "Valid email is required";
        return false;
    }else{
        error.textContent = "";

        sessionStorage.setItem("email", email);

        window.location.href = "subscribe.html";
        return false;
    }

}
let confirmMsg = document.getElementById("confirmMsg");

if (confirmMsg == confirmMsg) {
  let email = sessionStorage.getItem("email");
  

  if (email) {
    confirmMsg.textContent =
      `A confirmation message has been sent to ${email}. Please open it and click the button inside to confirm your subscription.`;
      

    sessionStorage.removeItem("email");
  }
}
