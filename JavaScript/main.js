document.addEventListener("DOMContentLoaded", function () {
    const svg = d3.select("#svg").attr("width", W).attr("height", H);
    const form = document.getElementById("form");

    function run() {
        svg.selectAll("*").remove();

        const pts = path(300);
        const line = d3.line().x(d => d.x).y(d => d.y);
        const trPath = svg.append("path")
            .attr("d", line(pts))
            .attr("fill", "none")
            .attr("stroke", "#3388ff")
            .attr("stroke-width", 2);

        const pic = draw(svg);
        
        const dur = parseInt(form.duration.value) || 5000;
        const minScale = parseFloat(document.getElementById("minScale").value);
        const maxScale = parseFloat(document.getElementById("maxScale").value);
        
        const startRotate = 0;
        const endRotate = parseFloat(form.rotation.value) || 360;

        const trNode = trPath.node();
        const length = trNode.getTotalLength();

        let startOffset = 0;
        let minXDiff = Infinity;
        
        for (let i = 0; i <= 1000; i++) {
            const offset = (i / 1000) * length;
            const point = trNode.getPointAtLength(offset);
            if (point.x < 300) {
                const xDiff = Math.abs(point.x - 300);
                if (xDiff < minXDiff) {
                    minXDiff = xDiff;
                    startOffset = offset;
                }
            }
        }

        const startPoint = trNode.getPointAtLength(startOffset);
        pic.attr("transform", `translate(${startPoint.x}, ${startPoint.y}) scale(${minScale}) rotate(${startRotate})`);

        pic.transition()
            .duration(dur)
            .ease(d3.easeLinear)
            .attrTween("transform", function () {
                return function (t) {
                    let offset = startOffset - t * length;
                    if (offset < 0) offset = offset + length;
                    const { x, y } = trNode.getPointAtLength(offset);
                    
                    const s = minScale + (maxScale - minScale) * t;
                    const angle = startRotate + (endRotate - startRotate) * t;
                    
                    return `translate(${x},${y}) scale(${s}) rotate(${angle})`;
                };
            });
    }

    document.getElementById("btn-start").onclick = (e) => { e.preventDefault(); run(); };
    
    document.getElementById("btn-clear").onclick = (e) => {
        e.preventDefault();
        svg.selectAll("*").interrupt();
        svg.selectAll("*").remove();
        const pts = path(300);
        svg.append("path")
            .attr("d", d3.line().x(d => d.x).y(d => d.y)(pts))
            .attr("fill", "none")
            .attr("stroke", "#3388ff")
            .attr("stroke-width", 2);
    };

    const pts = path(300);
    svg.append("path")
        .attr("d", d3.line().x(d => d.x).y(d => d.y)(pts))
        .attr("fill", "none")
        .attr("stroke", "#3388ff")
        .attr("stroke-width", 2);
});