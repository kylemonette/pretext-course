// The system   x + y = 3,   x - y = c,   with a slider for c.
//
// The name in quotes must match the xml:id of the "slate" in the PreTeXt
// source (here, two_lines_board).  If they differ, the graph stays empty.

var board = JXG.JSXGraph.initBoard('two_lines_board', {
    boundingbox: [-3, 6, 7, -4],     // left, top, right, bottom
    axis: true,
    showCopyright: false
});

// The slider: [start of track], [end of track], [minimum, start value, maximum]
var c = board.create('slider', [[-2, -3], [3, -3], [-3, 1, 3]], {
    name: 'c',
    snapWidth: 0.5
});

// First line: x + y = 3
board.create('functiongraph', [function (x) { return 3 - x; }], {
    strokeColor: '#185FA5', strokeWidth: 2
});

// Second line: x - y = c.  It moves because it reads the slider's value.
board.create('functiongraph', [function (x) { return x - c.Value(); }], {
    strokeColor: '#A32D2D', strokeWidth: 2, dash: 2
});

// The solution, where the lines cross.
board.create('point', [
    function () { return (3 + c.Value()) / 2; },
    function () { return (3 - c.Value()) / 2; }
], { name: '', size: 4, color: '#222222', fixed: true });

// A line of text that reports the solution.
board.create('text', [1.5, 5.3, function () {
    var x = (3 + c.Value()) / 2;
    var y = (3 - c.Value()) / 2;
    return 'Solution: (' + x.toFixed(2) + ', ' + y.toFixed(2) + ')';
}], { fontSize: 16, fixed: true });
