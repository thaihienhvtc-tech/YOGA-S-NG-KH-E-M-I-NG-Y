const form = document.getElementById("form")

form.addEventListener("submit", function(e){

e.preventDefault()

alert("Cảm ơn bạn đã đăng ký! Chúng tôi sẽ liên hệ sớm.")

form.reset()

})