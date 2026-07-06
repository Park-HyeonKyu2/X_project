const loginForm = document.getElementById('loginForm')

loginForm.addEventListener('submit', async(event) => {
    event.preventDefault()

    const useridInput = document.getElementById('id')
    const passwordInput = document.getElementById('pw')

    try {
        const response = await fetch('/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                userid: useridInput.value,
                password: passwordInput.value
            })
        })
        
        const data = await response.json()
        if (response.ok) {
            alert("로그인이 완료되었습니다.")
            localStorage.setItem('token', data.token)
            location.href = "/post/post.html"
        } else {
            alert(data.message)
        }

    }
    catch (error) {
        console.log('Error:', error)
    }
})
