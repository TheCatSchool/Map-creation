
document.addEventListener("click", function () {
    console.log("click")
})
document.addEventListener("wheel", function (zoom) {
    var c = document.getElementById("Map");
    if (zoom.deltaY < 0) {
        console.log('zoomed in');
        let orgw = c.clientWidth;
        c.style.width = (orgw - 100) + "px";
    } else if (zoom.deltaY > 0) {
        console.log('Zoomed out');
        let orgw = c.clientWidth;
        c.style.width = (orgw + 100) + "px";
    }
})