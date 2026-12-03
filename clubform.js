  function getData()
{
    var name = document.getElementById("name").value;
    var where= document.getElementById("where").value; 
    var month= document.getElementById("month").value; 
    var day= document.getElementById("day").value; 
    var time= document.getElementById("time").value; 
    var description= document.getElementById("description").value; 

    localStorage.setItem("txtValue", name);
    localStorage.setItem("txtValue1", where);
    localStorage.setItem("txtValue2", month);
    localStorage.setItem("txtValue3", day);   
    localStorage.setItem("txtValue4", time);   
    localStorage.setItem("txtValue5", description);   

    alert("Success!");
}

