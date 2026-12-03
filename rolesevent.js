function showDiv(select){
   if(select.value==0){
    document.getElementById('hidden_div1').style.display = "block";
    document.getElementById('hidden_div2').style.display = "none";
    document.getElementById('hidden_div3').style.display = "none";
   } else if(select.value==1){
    document.getElementById('hidden_div1').style.display = "none";
    document.getElementById('hidden_div2').style.display = "block";
    document.getElementById('hidden_div3').style.display = "none";
   } else if(select.value==2){
    document.getElementById('hidden_div1').style.display = "none";
    document.getElementById('hidden_div2').style.display = "none";
    document.getElementById('hidden_div3').style.display = "block";
} else {
    document.getElementById('hidden_div1').style.display = "none";
    document.getElementById('hidden_div2').style.display = "none";
    document.getElementById('hidden_div3').style.display = "none";
}
}



document.getElementById("data").innerHTML=localStorage.getItem("txtValue");
document.getElementById("data1").innerHTML=localStorage.getItem("txtValue1");
document.getElementById("data2").innerHTML=localStorage.getItem("txtValue2");
document.getElementById("data3").innerHTML=localStorage.getItem("txtValue3");
document.getElementById("data4").innerHTML=localStorage.getItem("txtValue4");
document.getElementById("data5").innerHTML=localStorage.getItem("txtValue5");



localStorage.setItem("data", title);
localStorage.setItem("data1", where);
localStorage.setItem("data2", month);
localStorage.setItem("data3", day);   
localStorage.setItem("data4", time);   
localStorage.setItem("data5", description);