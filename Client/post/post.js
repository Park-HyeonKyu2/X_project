const logoutBtn = document.getElementById("logoutBtn")
const postInput = document.getElementById("text")
const postlist = document.getElementById("postList")
const postBtn = document.getElementById("postBtn")
const editBtn = document.getElementsByClassName("editBtn")
const deleteBtn = document.getElementsByClassName("deleteBtn")
const selectBtn = document.getElementsByClassName("selectBtn")
const editbox = document.getElementsByClassName("editbox")

// 게시글 띄워두기
async function loadPosts() {
    try {
        const token = localStorage.getItem("token")
        if (!token) {
            alert("로그인이 필요합니다.")
            window.location.href = "/auth/login"
            return;
        }
        const response = await fetch('/post', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
        const data = await response.json()
        console.log("서버 응답:", data)

        if (!response.ok) {
            alert(data.message)
            return
        }

        renderPosts(data)
    } catch (error) {
        console.log("포스트 조회 실패:", error)
    }
}

// 게시글 수정 위한 텍스트 에리어 생성
async function editPost(id, thisBtn) {
    const postCard = thisBtn.closest(".post-card")
    const editCard = postCard.querySelector(".editbox")
    editCard.innerHTML = ""
    const textarea = document.createElement("div")
    textarea.className = "edix-text"
    textarea.innerHTML = `
        <form id="EditForm">
            <textarea class="edit-area" name="edit-area" placeholder="수정할 텍스트를 입력해주세요" oninput="autoResize(this)"></textarea>
            <button type="submit" class="edit-text-Btn" onclick="updatePost('${id}', this)">수정</button>
            <button type="submit" class="cancel-Btn" onclick="cancelEdit(this)">취소</button>
        </form>
    `
    editCard.appendChild(textarea)
}

async function updatePost(id, thisBtn) {
    const form = thisBtn.closest("form")
    const editArea = form.querySelector(".edit-area")
    const text = editArea.value.trim()

    if (!text) {
        alert("수정할 내용을 입력해주세요.")
        return
    }

    const token = localStorage.getItem("token")

    try {
        const response = await fetch(`/post/${id}`, {
            method: "PUT",
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text })
        })
        const data = await response.json()

        if(!response.ok) {
            alert(data.message)
            return
        }

        alert("게시글이 수정되었습니다.")
        loadPosts()
    } catch (error) {
        console.log("게시글 수정 실패", error)
    }
    
}

// 취소버튼 누를 시 수정 textarea삭제
async function cancelEdit(thisBtn) {
    const editCard = thisBtn.closest(".editbox")
    editCard.innerHTML = ""
}

// 게시글 삭제
async function deletePost(id) {
    const check = confirm("정말 삭제하시겠습니까?")
    if (!check) return

    try {
        const token = localStorage.getItem("token")
        if (!token) {
            alert("로그인이 필요합니다.")
            window.location.href = "/auth/login"
            return
        }
        const response = await fetch(`/post/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
        if (!response.ok) {
            const data = await response.json()
            alert(data.message)
            return
        }

        alert("게시글이 삭제되었습니다.")

        loadPosts()
    } catch (error) {
        alert("자신의 포스트만 삭제 가능합니다.")
        console.log("포스트 삭제 실패:", error)
    }
    loadPosts()
}

// 특정 사용자의 게시글만 띄우기
async function selectPost(userid) {
    try {
        const token = localStorage.getItem("token")
        if (!token) {
            alert("로그인이 필요합니다.")
            window.location.href = "/auth/login"
            return
        }
        const response = await fetch(`/post/user/${userid}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
        const data = await response.json()

        if (!response.ok) {
            alert(data.message)
        }
        renderPosts(data)
    } catch (error) {
        console.log("글 불러오기 실패: ", error)
    }
}

// 로그아웃
logoutBtn.addEventListener("click", () => {
    if (localStorage.getItem("token")) {
        localStorage.removeItem("token")
        alert("로그아웃 되었습니다.")
        window.location.href = "/auth/login"
    } else {
        alert("로그인 상태가 아닙니다.")
    }
})

// 게시글 작성
postBtn.addEventListener("click", async (event) => {
    event.preventDefault()
    const text = postInput.value.trim()

    if (!text) {
        alert("게시글 내용을 입력해주세요.")
        return
    }

    try {
        const token = localStorage.getItem("token")
        if (!token) {
            alert("로그인이 필요합니다.")
            window.location.href = "/auth/login"
            return
        }

        const response = await fetch('/post', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text })
        })

        const data = await response.json()

        if (!response.ok) {
            alert(data.message)
            return
        }

        postInput.value = ""
        loadPosts()
    } catch (error) {
        console.error("게시글 작성 실패:", error)
    }
})

// 게시글 렌더
function renderPosts(posts) {
    postlist.innerHTML = ""

    posts.forEach((post) => {
        const li = document.createElement("li")
        li.className = "post-item"
        li.innerHTML = `
            <div id="postList" class="post-list">
                <article class="post-card">
                    <div class="post-author">
                        <div class="avatar">${post.userid.charAt(0).toUpperCase()}</div>
                        <div>
                            <button onclick="selectPost('${post.userid}')" class="selectBtn" data-id="${post._id}"><strong>${post.name}</strong></button></br>
                            <button onclick="selectPost('${post.userid}')" class="selectBtn" data-id="${post._id}"><span>@${post.userid}</span></button>
                        </div>
                    </div>
                    <p class="post-text">'${post.text}'</p>
                    <time>'${new Date(post.createdAt).toLocaleString()}'</time>
                    <button onclick="deletePost('${post._id}')" class="deleteBtn" data-id="${post._id}">삭제</button>
                    <button onclick="editPost('${post._id}', this)" class="editBtn" data-id="${post._id}">수정</button>
                    <div class="editbox"></div>
                </article>
            </div>
        `
        postlist.appendChild(li)
    })
}

loadPosts()