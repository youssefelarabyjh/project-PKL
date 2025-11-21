   window.addEventListener("load", function(){
   const loader = document.getElementById("preloader");
   loader.style.opacity = "3";
   setTimeout(() => {
   loader.style.display = "none";
   }, 500);
});



   function toggleMenu() {
   document.getElementById("navLinks").classList.toggle("active");
      }

      const video = document.getElementById("bgVideo");

    // تشغيل الفيديو تلقائيًا مع محاولة تفعيل الصوت
      window.addEventListener("load", () => {
      video.muted = false;
      const playPromise = video.play();

      if (playPromise !== undefined) {
         playPromise.catch(() => {
          // لو المتصفح منع الصوت
            video.muted = true;
            video.play();
         });
      }
      });

    // تبديل الصوت عند الضغط على الفيديو
      video.addEventListener("click", () => {
      video.muted = !video.muted;
      if (video.muted) {
         console.log("🔇 الصوت تم إيقافه");
      } else {
         console.log("🔊 الصوت تم تشغيله");
      }
   });


   window.addEventListener("scroll", function () {
   const box = document.querySelector(".show-on-scroll");

  if (window.scrollY > 100) {   // يتحرك بعد 100px - تقدر تغير الرقم
      box.classList.add("active");
   } else {
      box.classList.remove("active");
   }
});


function revealOnScroll() {
      let reveals = document.querySelectorAll(".reveal");

      reveals.forEach((element) => {
      let elementTop = element.getBoundingClientRect().top;
      let windowHeight = window.innerHeight - 100;

      if (elementTop < windowHeight) {
         element.classList.add("active");
      }
      });
   }

   window.addEventListener("scroll", revealOnScroll);
   window.addEventListener("load", revealOnScroll);




