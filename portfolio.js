gsap.timeline({
    scrollTrigger:{
        trigger:".sub_con",
        start:"70% 50%",
        end:"100% 0%",
        scrub:true,
        // markers:true,

    }
}).to("#bee_icon",{
    top:"60%",
    left:"15%",
    cameraOrbit:"90deg 60deg",
})


gsap.timeline({
    scrollTrigger:{
        trigger:".secound_container",
        start:"70% 50%",
        end:"100% 0%",
        scrub:true,
        // markers:true,

    }
}).to("#bee_icon",{
    top:"170%",
    left:"15%",
    cameraOrbit:"0deg 70deg",
})


gsap.timeline({
    scrollTrigger:{
        trigger:".third_container",
        start:"75% 55%",
        end:"100% 0%",
        scrub:true,
        // markers:true,

    }
}).to("#bee_icon",{
    top:"275%",
    left:"-20%",
    cameraOrbit:" -90deg 76deg",
})



gsap.timeline({
    scrollTrigger:{
        trigger:".for_container",
        start:"75% 55%",
        end:"100% 0%",
        scrub:true,
        // markers:true,

    }
}).to("#bee_icon",{
    top:"360%",
    left:"0%",
    cameraOrbit:"-360deg 76deg",
    // height:"1000px",
})
gsap.timeline({
    scrollTrigger:{
        trigger:".five_container",
        start:"75% 55%",
        end:"100% 0%",
        scrub:true,
        markers:true,

    }
}).to("#bee_icon",{
    top:"500%",
    left:"0%",
    cameraOrbit:"90deg 76deg",
    // height:"1000px",
})