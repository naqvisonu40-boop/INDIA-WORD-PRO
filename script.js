const editor = document.getElementById("editor");
let zoomLevel = 100;

/* Formatting */

function format(cmd){
    document.execCommand(cmd,false,null);
}

function changeFont(){
    let font=document.getElementById("fontName").value;
    document.execCommand("fontName",false,font);
}

function changeFontSize(){
    let size=document.getElementById("fontSize").value;
    document.execCommand("fontSize",false,size);
}

function changeColor(color){
    document.execCommand("foreColor",false,color);
}

function alignText(type){
    document.execCommand(type,false,null);
}

function insertList(){
    document.execCommand("insertUnorderedList");
}

function undo(){
    document.execCommand("undo");
}

function redo(){
    document.execCommand("redo");
}

/* Save */

function saveDoc(){

    const blob = new Blob(
        [editor.innerHTML],
        {type:"text/html"}
    );

    const a = document.createElement("a");

    a.href = URL.createObjectURL(blob);
    a.download = "IndiaWordPro.html";

    a.click();
}

/* Print */

function printDoc(){
    window.print();
}

/* Word Count */

editor.addEventListener("input",()=>{

    const text = editor.innerText.trim();

    const words = text.length
    ? text.split(/\s+/).length
    : 0;

    document.getElementById("wordCount").innerText = words;

    const charCount =
    document.getElementById("charCount");

    if(charCount){
        charCount.innerText =
        editor.innerText.length;
    }

});

/* Image Upload */

document.getElementById("imageUpload")
.addEventListener("change",function(){

    const file=this.files[0];

    if(!file) return;

    const reader=new FileReader();

    reader.onload=function(e){

        const img =
        `<img src="${e.target.result}" style="max-width:100%;">`;

        document.execCommand(
            "insertHTML",
            false,
            img
        );

    };

    reader.readAsDataURL(file);

});

/* Table */

function insertTable(){

    let rows = prompt("Rows?");
    let cols = prompt("Columns?");

    if(!rows || !cols) return;

    let table = "<table>";

    for(let i=0;i<rows;i++){

        table += "<tr>";

        for(let j=0;j<cols;j++){

            table += "<td>&nbsp;</td>";

        }

        table += "</tr>";
    }

    table += "</table><br>";

    document.execCommand(
        "insertHTML",
        false,
        table
    );

}

/* Find */

function findWord(){

    let text =
    document.getElementById("findInput").value;

    if(!text) return;

    let content = editor.innerHTML;

    let regex =
    new RegExp(text,"gi");

    editor.innerHTML =
    content.replace(
        regex,
        `<mark>${text}</mark>`
    );

}

/* Replace */

function replaceWord(){

    let find =
    document.getElementById("findInput").value;

    let replace =
    document.getElementById("replaceInput").value;

    if(!find) return;

    editor.innerHTML =
    editor.innerHTML.replaceAll(
        find,
        replace
    );

}

/* Dark Mode */

function toggleDarkMode(){

    document.body.classList.toggle(
        "dark-mode"
    );

}

/* Theme */

function changeTheme(theme){

    document.body.classList.remove(
        "dark-mode",
        "india-theme"
    );

    if(theme==="dark"){
        document.body.classList.add(
            "dark-mode"
        );
    }

    if(theme==="india"){
        document.body.classList.add(
            "india-theme"
        );
    }

}

/* Zoom */

function zoomIn(){

    zoomLevel += 10;

    editor.style.zoom =
    zoomLevel + "%";

}

function zoomOut(){

    zoomLevel -= 10;

    editor.style.zoom =
    zoomLevel + "%";

}

/* Header */

function addHeader(){

    let text =
    prompt("Header Text");

    if(!text) return;

    editor.innerHTML =
    `<div class="header">${text}</div>`
    + editor.innerHTML;

}

/* Footer */

function addFooter(){

    let text =
    prompt("Footer Text");

    if(!text) return;

    editor.innerHTML +=
    `<div class="footer">${text}</div>`;

}

/* Page Number */

function insertPageNumber(){

    editor.innerHTML +=
    `<div style="text-align:center;margin-top:20px;">
    Page 1
    </div>`;

}

/* Full Screen */

function fullScreenEditor(){

    if(editor.requestFullscreen){

        editor.requestFullscreen();

    }

}

/* PDF Export */

async function exportPDF(){

    const { jsPDF } =
    window.jspdf;

    const pdf =
    new jsPDF();

    pdf.text(
        editor.innerText,
        10,
        10
    );

    pdf.save(
        "IndiaWordPro.pdf"
    );

}

/* DOCX Import */

document.getElementById("docxUpload")
.addEventListener("change",function(event){

    const file =
    event.target.files[0];

    if(!file) return;

    const reader =
    new FileReader();

    reader.onload=function(e){

        mammoth.convertToHtml({
            arrayBuffer:e.target.result
        })
        .then(function(result){

            editor.innerHTML =
            result.value;

        });

    };

    reader.readAsArrayBuffer(file);

});

/* Auto Save */

setInterval(()=>{

    localStorage.setItem(
        "IndiaWordPro",
        editor.innerHTML
    );

},3000);

/* Load Saved Data */

window.onload=()=>{

    const saved =
    localStorage.getItem(
        "IndiaWordPro"
    );

    if(saved){

        editor.innerHTML =
        saved;

    }

};