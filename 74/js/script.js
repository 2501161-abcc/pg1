let arrow = [];
let gameRecord = document.getElementById("recordButton");
let treeTXT = document.getElementById("tree_ul");
let isLoading = false;



//追加、削除ボタン
function Processing(text){
    console.log("test");

    let creatRecord = document.createElement("li");
    let deleteBtn = document.createElement("button");
    let NodeText = document.createTextNode(text);

    if(text == "")
        {
            alert("文字を入力してください");
            return
        }
    
    deleteBtn.textContent = "×";
    deleteBtn.type = "button";

    creatRecord.appendChild(NodeText);
    creatRecord.appendChild(deleteBtn);
    
    treeTXT.appendChild(creatRecord);
    arrow.push(creatRecord);

    deleteBtn.addEventListener("click",function(){
        creatRecord.remove();
        let idx = arrow.indexOf(creatRecord);
        if(idx !== -1)
            {
                arrow.splice(idx,1);
                console.log(arrow);
            }
        saveRecord();
    });
    console.log(arrow);
    
}



function template(){
    let text = document.getElementById("textArea").value;
    Processing(text);
    saveRecord();
}




function saveRecord(){
    if(isLoading == true) return;

    let textData = [];

    for(let i = 0; i < arrow.length; i++){
        let tempArray = arrow[i];
        let textTaking = tempArray.childNodes[0].textContent;
        textData.push(textTaking);
    }

    localStorage.setItem("savingText",JSON.stringify(textData));
}



function loadRecord(){
    let raw = localStorage.getItem("savingText");
    let data;
    
    if(raw == null)
        {
            data = [];
        }
    else if(raw !== null)
        {
            data = JSON.parse(raw);
        }

        isLoading = true;

    for(let i = 0; i < data.length; i++){
        Processing(data[i]);
    }

    isLoading = false;
}

window.onload = loadRecord;