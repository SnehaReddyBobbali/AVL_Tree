class Node {
    constructor(key) {
        this.key = key;
        this.left = null;
        this.right = null;
        this.height = 1;
        this.x = 0;
        this.y = 0;
        this.highlight = false;
    }
}

class AVLTree {
    constructor() {
        this.root = null;
    }

    height(n) {
        return n ? n.height : 0;
    }

    getBalance(n) {
        return n ? this.height(n.left) - this.height(n.right) : 0;
    }

    rightRotate(y) {
        let x = y.left;
        let T2 = x.right;

        x.right = y;
        y.left = T2;

        y.height = Math.max(this.height(y.left), this.height(y.right)) + 1;
        x.height = Math.max(this.height(x.left), this.height(x.right)) + 1;

        return x;
    }

    leftRotate(x) {
        let y = x.right;
        let T2 = y.left;

        y.left = x;
        x.right = T2;

        x.height = Math.max(this.height(x.left), this.height(x.right)) + 1;
        y.height = Math.max(this.height(y.left), this.height(y.right)) + 1;

        return y;
    }

    insert(node, key) {
        if (!node) return new Node(key);

        if (key < node.key)
            node.left = this.insert(node.left, key);
        else if (key > node.key)
            node.right = this.insert(node.right, key);
        else
            return node;

        node.height = 1 + Math.max(this.height(node.left), this.height(node.right));

        let balance = this.getBalance(node);

        if (balance > 1 && key < node.left.key)
            return this.rightRotate(node);

        if (balance < -1 && key > node.right.key)
            return this.leftRotate(node);

        if (balance > 1 && key > node.left.key) {
            node.left = this.leftRotate(node.left);
            return this.rightRotate(node);
        }

        if (balance < -1 && key < node.right.key) {
            node.right = this.rightRotate(node.right);
            return this.leftRotate(node);
        }

        return node;
    }

    insertValue(key) {
        this.root = this.insert(this.root, key);
    }
}

let tree = new AVLTree();

function insert() {
    let value = parseFloat(document.getElementById("value").value);
    if (isNaN(value)) return;

    tree.root = tree.insert(tree.root, value);
    draw();

    showMessage(value + " inserted successfully");
}


function resetTree() {
    tree = new AVLTree();
    drawTree();
}

function drawTree() {
    const svg = document.getElementById("treeCanvas");
    svg.innerHTML = "";

    const levelGap = 80;
    const nodeGap = 40;

    function setPositions(node, depth, xMin, xMax) {
        if (!node) return;

        let mid = (xMin + xMax) / 2;
        node.x = mid;
        node.y = depth * levelGap + 40;

        setPositions(node.left, depth + 1, xMin, mid - nodeGap);
        setPositions(node.right, depth + 1, mid + nodeGap, xMax);
    }

    setPositions(tree.root, 0, 0, svg.clientWidth);

    function drawNode(node) {
        if (!node) return;

        if (node.left) drawLine(node, node.left);
        if (node.right) drawLine(node, node.right);

        let circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", node.x);
        circle.setAttribute("cy", node.y);
        circle.setAttribute("r", 20);
        circle.setAttribute("class", "node");
        svg.appendChild(circle);

        let text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", node.x);
        text.setAttribute("y", node.y);
        text.setAttribute("class", "text");
        text.textContent = node.key;
        svg.appendChild(text);

        drawNode(node.left);
        drawNode(node.right);
    }

    function drawLine(parent, child) {
        let line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", parent.x);
        line.setAttribute("y1", parent.y);
        line.setAttribute("x2", child.x);
        line.setAttribute("y2", child.y);
        line.setAttribute("stroke", "black");
        svg.appendChild(line);
    }

    drawNode(tree.root);
}
function toggleRules() {
    const panel = document.getElementById("rulesPanel");
    panel.style.display = panel.style.display === "block" ? "none" : "block";
}

function showMessage(text, color="#2ecc71") {
    const box = document.getElementById("messageBox");
    box.innerText = text;
    box.style.background = color;
    box.style.display = "block";

    setTimeout(() => {
        box.style.display = "none";
    }, 3000);
}
function clearHighlight(node) {
    if (!node) return;
    node.highlight = false;
    clearHighlight(node.left);
    clearHighlight(node.right);
}
