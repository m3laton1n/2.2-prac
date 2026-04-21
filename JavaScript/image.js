function draw(cont) {
    const figureGroup = cont.append("g");

    figureGroup.append("rect")
        .attr("x", -10)
        .attr("y", -5)
        .attr("width", 20)
        .attr("height", 18)
        .attr("fill", "#F9E79F");
 
    figureGroup.append("polygon")
        .attr("points", "-14,-5 0,-20 14,-5")
        .attr("fill", "#E74C3C");
    

    figureGroup.append("rect")
        .attr("x", -3)
        .attr("y", 5)
        .attr("width", 6)
        .attr("height", 8)
        .attr("fill", "#8B4513");
    

    figureGroup.append("rect")
        .attr("x", -8)
        .attr("y", 0)
        .attr("width", 5)
        .attr("height", 5)
        .attr("fill", "#85C1E9");
    

    figureGroup.append("rect")
        .attr("x", 5)
        .attr("y", -17)
        .attr("width", 4)
        .attr("height", 8)
        .attr("fill", "#CD6155");

    figureGroup.append("circle")
        .attr("cx", -15)
        .attr("cy", -18)
        .attr("r", 4)
        .attr("fill", "#F1C40F");
    
    return figureGroup;
}