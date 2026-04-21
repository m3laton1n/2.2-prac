const W = 600, H = 600, Cx = W / 2, Cy = H / 2, K = 180;

function pt(t) {
    const x = Math.sin(t + Math.PI / 2);  
    const y = Math.sin(2 * t);
    
    return { x: Cx + K * x, y: Cy - K * y };
}

function path(n) {
    const pts = [];
    for (let i = 0; i <= n; i++) {
        const t = 2 * Math.PI * (i / n);
        pts.push(pt(t));
    }
    return pts;
}