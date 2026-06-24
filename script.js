function analyze(){

let code=
document
.getElementById(
"code"
)
.value
.trim();

if(!code){

alert(
"Paste code first"
);

return;

}

let lines=
code
.split("\n");

let notes=
"📘 DETAILED CODE NOTES\n\n";

notes+=
"━━━━━━━━━━━━━━\n";
notes+=
"LINE BY LINE\n";
notes+=
"━━━━━━━━━━━━━━\n\n";

lines.forEach(
(line,index)=>{

let text=
line.trim();

notes+=
`${index+1}. ${text}\n`;

if(
text.includes("for")
){

notes+=
"→ Executes repeatedly using loop\n";

}

else if(
text.includes("while")
){

notes+=
"→ Repeats until condition becomes false\n";

}

else if(
text.includes("if")
){

notes+=
"→ Decision making condition\n";

}

else if(
text.includes("print")
||
text.includes("console.log")
){

notes+=
"→ Displays output\n";

}

else if(
text.includes("=")
){

notes+=
"→ Assigns value to variable\n";

}

else if(
text.includes("function")
){

notes+=
"→ Defines reusable block\n";

}

else{

notes+=
"→ Executes instruction\n";

}

notes+="\n";

});

notes+=
"\n━━━━━━━━━━━━━━\n";

notes+=
"CONCEPTS USED\n";

notes+=
"━━━━━━━━━━━━━━\n";

if(code.includes("for"))
notes+="• Looping\n";

if(code.includes("while"))
notes+="• Iteration\n";

if(code.includes("if"))
notes+="• Conditional Logic\n";

if(code.includes("function"))
notes+="• Functions\n";

if(
code.includes("array")
||
code.includes("[")
)
notes+="• Arrays\n";

notes+=
"\n━━━━━━━━━━━━━━\n";

notes+=
"TIME COMPLEXITY\n";

notes+=
"━━━━━━━━━━━━━━\n";

let loops=
(
code.match(
/for/g
)
||
[]
)
.length;

if(loops>=2){

notes+=
"O(n²)\n";

}

else if(loops===1){

notes+=
"O(n)\n";

}

else{

notes+=
"O(1)\n";

}

notes+=
"\n━━━━━━━━━━━━━━\n";

notes+=
"SPACE COMPLEXITY\n";

notes+=
"━━━━━━━━━━━━━━\n";

notes+=
"O(1)\n";

notes+=
"\n━━━━━━━━━━━━━━\n";

notes+=
"STEP BY STEP\n";

notes+=
"━━━━━━━━━━━━━━\n";

notes+=
"1. Program starts\n";
notes+=
"2. Variables initialize\n";
notes+=
"3. Conditions execute\n";
notes+=
"4. Output generated\n";

notes+=
"\n━━━━━━━━━━━━━━\n";

notes+=
"SUMMARY\n";

notes+=
"━━━━━━━━━━━━━━\n";

notes+=
"This code processes input, applies logic, and produces output based on execution flow.";

document
.getElementById(
"output"
)

.innerText=
notes;

}

function downloadNotes(){

let text=
document
.getElementById(
"output"
)
.innerText;

let blob=
new Blob(
[text],
{
type:
"text/plain"
}
);

let a=
document
.createElement(
"a"
);

a.href=
URL
.createObjectURL(
blob
);

a.download=
"CodeSnap_Notes.txt";

a.click();

}