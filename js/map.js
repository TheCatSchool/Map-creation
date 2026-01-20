// var c = document.getElementById("Map");
// var ctx = c.getContext("2d");
// let style = 0
// function change(x) {
//     console.log(x)
//     ctx.clearRect(0, 0, c.width, c.height);
//     style = x;
// }
// if (style === 0) {
//     console.log(style)
//     ctx.beginPath();
//     ctx.strokeStyle = "red";
//     ctx.arc(200, 200, 150, 20, 2 * Math.PI);
//     ctx.stroke();
// }
// if (style === 1) {
//     console.log(style)
//     ctx.beginPath();
//     ctx.strokeStyle = "blue";
//     ctx.arc(200, 200, 150, 20, 2 * Math.PI);
//     ctx.stroke();
// }
// if (style === 2) {
//     console.log(style)
//     ctx.beginPath();
//     ctx.strokeStyle = "black";
//     ctx.arc(200, 200, 150, 20, 2 * Math.PI);
//     ctx.stroke();
// }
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