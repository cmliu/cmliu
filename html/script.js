(function () {
    "use strict";

    var countEl = document.getElementById("count");
    var logEl = document.getElementById("log");
    var btnAdd = document.getElementById("btn-add");
    var btnReset = document.getElementById("btn-reset");

    var count = 0;

    function render(msg) {
        countEl.textContent = count;
        logEl.textContent = msg;
    }

    btnAdd.addEventListener("click", function () {
        count++;
        render("已点击 +1,当前计数: " + count);
    });

    btnReset.addEventListener("click", function () {
        count = 0;
        render("已重置");
    });

    render("页面加载完成,等待操作...");
})();
