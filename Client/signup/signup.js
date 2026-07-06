const signupForm = document.getElementById("signupForm")

signupForm.addEventListener("submit", async (event) => {
    event.preventDefault()
    const useridInput = document.getElementById('id');
    const passwordInput = document.getElementById('pw');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');

    if (useridInput.value === "") {
        alert("아이디를 입력하세요.");
        useridInput.focus();
        return false;
    }

    if (passwordInput.value === "") {
        alert("비밀번호를 입력하세요.");
        passwordInput.focus();
        return false;
    }

    if (nameInput.value === "") {
        alert("이름을 입력하세요.");
        nameInput.focus();
        return false;
    }

    if (emailInput.value === "") {
        alert("이메일을 입력하세요.");
        emailInput.focus();
        return false;
    }

    try {
        const response = await fetch('/auth/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                userid: useridInput.value,
                password: passwordInput.value,
                name: nameInput.value,
                email: emailInput.value
            })
        });

        const data = await response.json()
        if (data.token) {
            alert("회원가입이 완료되었습니다.")
            localStorage.setItem('token', data.token)
            window.location.href = "/auth/login"
        }
    }
    catch (error) {
        console.log('Error:', error);
    }


})
