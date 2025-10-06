// typing animations

 document.addEventListener("DOMContentLoaded", function() {
      var typed = new Typed(".typing", {
        strings: ["Web Designer", "Web Developer", "Freelancer"],
        typeSpeed: 100,
        backSpeed: 60,
        backDelay: 1000,
        loop: true
      });
    });

    // aside 
    const nav=document.querySelector(".nav"),
    navList=nav.querySelectorAll("li"),
    totalNavList=navList.length,
    allsection=document.querySelectorAll(".section"),
    totalSection=allsection.length;
    for(let i=0;i<totalNavList;i++)
    {
        console.log(navList[i])
        const a=navList[i].querySelector("a");
        a.addEventListener("click",function()
        {
            for(let i=0;i,i<totalSection;i++)
        {
            allsection[i].classList.remove("back-section");
        }
            for(let j=0;j<totalNavList;j++)
            {
                if(navList[j].querySelector("a").classList.contains("active"))
                {
                    allsection[j].classList.add("back-section");
                }
                navList[j].querySelector("a").classList.remove("active");
            }
                this.classList.add("active")
                showSection(this);
                if(window.innerWidth<1200){
                    asideSectionToggleBtn();
                }
        })
    }
    function showSection(element)
    {
        for(let i=0;i,i<totalSection;i++)
        {
            allsection[i].classList.remove("active");
        }
        const target =element.getAttribute("href").split("#")[1];
        document.querySelector("#" + target).classList.add("active");
        
        
    }
    function updateNav()
    {
        // for(let i=0;i<totalNavList;i++)
        // {
        //     navList[i].querySelector("a").classList.remove("active");
        //     const target =element.getAttribute("href").split("#")[1];
        //     console.log(target);
        //     if(target===navList[i].querySelector("a").getAttribute("href").split("#")[1])
        //     {
        //         navList[i].querySelector("a").classList.add("active");
                
        //     }
        // }
        document.getElementById("btn1").style.color="red"
    }
    document.querySelector(".hire-me").addEventListener("click",function(){
        showSection(this);
        updateNav(this);
    })
    const navToggleBtn=document.querySelector(".nav-toggler"),
    aside=document.querySelector(".aside");
    navToggleBtn.addEventListener("click",()=>{
        asideSectionToggleBtn();

    })
    function asideSectionToggleBtn()
    {
        aside.classList.toggle("open");
        navToggleBtn.classList.toggle("open");
        for(let i=0;i<totalSection;i++)
        {
            allsection[i].classList.toggle("open")
        }
    }