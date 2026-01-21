
color = "red"
function fullscreen() {
    const elem = document.getElementById("Map")
    
    if (!document.fullscreenElement) {
        // If the document is not in fullscreen mode, request fullscreen for the element
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) { /* Safari */
            elem.webkitRequestFullscreen();
        } else if (elem.msRequestFullscreen) { /* IE11 */
            elem.msRequestFullscreen();
        }
    } else {
        // Otherwise, exit fullscreen mode
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) { /* Safari */
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) { /* IE11 */
            document.msExitFullscreen();
        }
    }

}
function draw() {

    var c = document.getElementById("Map");
    var ctx = c.getContext("2d");

    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.arc(200, 200, 150, 20, 2 * Math.PI);
    //major lines
    ctx.moveTo(200, 0);
    ctx.lineTo(220, 20);
    ctx.moveTo(220, 20);
    ctx.lineTo(240, 30);
    ctx.moveTo(240, 30);
    ctx.lineTo(230, 40);
    //minor lines
    ctx.stroke();
    ctx.clip();

}

function change(x) {
    console.log(x)

    if (x === 1) {
        color = "blue"
        draw()
    }
    if (x === 0) {
        color = "red"
        draw()
    }
    if (x === 2) {
        color = "green"
        draw()

    }
}
draw()
