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
