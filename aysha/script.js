let stage = 0;

    function noClicked(btn) {
            if (stage === 0) {
                document.getElementById("question").innerText = "Are you sure? 😢";
                
                stage++;
            }
            else if (stage === 1) {
                document.getElementById("question").innerText = "Are you really sure? 🥺";
                stage++;
            }
            else if (stage === 2) {
                document.getElementById("question").innerText = "Ok lemme ask you again...";
                stage = 3;
                setTimeout(() => {
                    document.getElementById("question").innerText = "will u take this gift";
                }, 1500);
            }
            else {
                moveButton(btn);
            }
        }

        function moveButton(btn) {
            btn.style.position = "absolute";
            let x = Math.random(1080) * (window.innerWidth - btn.offsetWidth);
            let y = Math.random(1920) * (window.innerHeight - btn.offsetHeight);
            btn.style.left = x + "px";
            btn.style.top = y + "px";

        }


        function yesClicked() {
            document.getElementById("mainBox").style.display = "none";
            document.getElementById("gallery").style.display = "block";
            document.getElementById("music").play();
            startHearts();
            typeMessage();

            setTimeout(() => {
                document.getElementById("photoFade").classList.add("show");
            }, 500);

            setTimeout(() => {
                document.getElementById("videoFade").classList.add("show");
                document.getElementById("loveVideo").play();
            }, 1500);
        }

        function startHearts() {
            setInterval(() => {
                let heart = document.createElement("div");
                heart.innerHTML = "❤️";
                heart.className = "heart";
                heart.style.left = Math.random() * 100 + "vw";
                heart.style.fontSize = (Math.random() * 20 + 20) + "px";
                document.body.appendChild(heart);
                setTimeout(() => { heart.remove(); }, 5000);
            }, 300);
        }
        
        function typeMessage() {
            let text = "Kuch bhi likh dena animation me";
            let i = 0;
            function typing() {
                if (i < text.length) {
                    document.getElementById("typedMessage").innerHTML += text.charAt(i);
                    i++;
                    setTimeout(typing, 50);
                }
            }
            typing();
        }
        
       