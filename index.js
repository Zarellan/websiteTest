



    const myBox = document.getElementById("myBox");

    var number = 0;
    
    const poop = document.getElementById("poops");

    aboflah = document.getElementById("aboflah");

    //buttons
    const profile = document.getElementById("profile");

    const objective = document.getElementById("Objective");

    const education = document.getElementById("Education");

    const skills = document.getElementById("Skills");

    const languages = document.getElementById("Languages");
    // end buttons

    const info = document.getElementById("info");

    info.style.position = "relative";

    info.style.opacity = "0";

    var skillLevels = [["Beginner","Intermediate","Advanced"],["Beginner","Intermediate","Fluent","Native"]];
    
    var objectivesDescription = ['To be expert in programming and coding.','Achieve high level of customer\'s satisfaction.','Developing skills in multiple programming languages<br> &nbsp; &nbsp; to offer users optimal flexibility','Targetting applications has free defects','Achieve friendly use applications','Users provides aesthetic user interface'];

    //profile.style.position = "absolute";
    //buttono.style.top = '150px';
    //buttono.style.left = '700px';

    var x = 0;

    var y = 0;

    var defaultwidth = 350;
    var deafultheight = 350;


    var toLate = false;


    var endNum = 70;



    var current;

    var currentFocus;

  

    /*
    var tl = new TimelineLite();
    var tl2 = new TimelineLite();
    var tl3 = new TimelineLite();
    var tl4 = new TimelineLite();
    var tl5 = new TimelineLite();


    tl.to("#profile", 1, {y:5, ease:"sine.out"}).to("#profile", 2, {y:-10, ease:"sine.out", repeat:-1, yoyo:true});
    tl2.to("#Objective", 1, {y:5, ease:"sine.out",delay:0.3}).to("#Objective", 2, {y:-10, ease:"sine.out", repeat:-1, yoyo:true});
    tl3.to("#Education", 1, {y:5, ease:"sine.out",delay:0.6}).to("#Education", 2, {y:-10, ease:"sine.out", repeat:-1, yoyo:true});
    tl4.to("#Skills", 1, {y:5, ease:"sine.out",delay:0.9}).to("#Skills", 2, {y:-10, ease:"sine.out", repeat:-1, yoyo:true});
    tl5.to("#Languages", 1, {y:5, ease:"sine.out",delay:1.2}).to("#Languages", 2, {y:-10, ease:"sine.out", repeat:-1, yoyo:true});*/


    profile.addEventListener("click", function() {
        currentFocus = profile;
        onActive(profile);

        

        //gsap.from(`#profile`,{y:-10,duration:0.4,ease:"sine.inOut",repeat:-1})


        info.style.textAlign  = "center";
        current = profile;
        currenting(current)
        info.textContent = "Passionate programmer that focus on satisfaction";
    });



    objective.addEventListener("click", function() {
        currentFocus = objective;
        onActive(objective);

        current = objective;
        currenting(current)


        //info.innerHTML = `□ To be expert in programming and coding.<br><br>□ Achieve high level of customer's satisfaction.<br><br>□ Developing skills in multiple programming languages to offer users optimal flexibility.<br><br>□ Targetting applications has free defects`;
        info.style.textAlign  = "left";

        for (i = 0;i < objectivesDescription.length;i++)
        {
            if (i == 0)
                info.innerHTML = `▢ ${objectivesDescription[i]}<br><br>`
            else
                info.innerHTML += `▢ ${objectivesDescription[i]}<br><br>`

        }


        profile.style.animation = "";
        profile.style.opacity = 1;
    });


    education.addEventListener("click", function() {
        currentFocus = education;
        onActive(education);

        current = education;
        currenting(current)

        info.style.textAlign  = "center";

        info.innerHTML = `<table style="background: linear-gradient(to right,rgb(200,200,200),rgb(255,255,255));" border = "3" cellpadding = "10" cellspacing = "0" align = center> 
                <tr>
                <tr>
                    <th colspan = "1" rowspan = "1"> </th>
                    <th colspan = "1" rowspan = "1"> Name</th>
                    <th colspan = "1" rowspan = "1"> Date</th>
                </tr> 
                <tr>
                    <th colspan = "1" rowspan = "1">school</th>
                    <td colspan = "1" rowspan = "1">Almanhal<br>international private</th>
                    <td colspan = "1" rowspan = "1"> 2012 - 2022</th>
                </tr> 
                <tr>
                    <th colspan = "1" rowspan = "1">College</th>
                    <td colspan = "1" rowspan = "1">Al ain university</th>
                    <td colspan = "1" rowspan = "1"> 2022 - In Progress</th>
                </tr> 

                <tr>

            </table> 
`;
    });




    skills.addEventListener("click", function() {
        currentFocus = skills;
        onActive(skills);

        current = skills;
        currenting(current)

        info.style.textAlign  = "center";

        info.innerHTML = `<table style="background: linear-gradient(to right,rgb(200,200,200),rgb(255,255,255));" border = "3" cellpadding = "10" cellspacing = "0" align = center> 
                <tr>
                    <th colspan = "1" rowspan = "1"> skill/program Language</th>
                    <th colspan = "1" rowspan = "1"> icon</th>
                    <th colspan = "1" rowspan = "1"> skill level</th>
                </tr> 
                ${addTable("C#",addImage(`skillsLogo/CSharp`),skillLevels[0][1])}
                ${addTable("Java",addImage(`skillsLogo/java`),skillLevels[0][1])}
                ${addTable("Haxe",addImage(`skillsLogo/haxe`),skillLevels[0][1])}
                ${addTable("Lua",addImage(`skillsLogo/Lua`),skillLevels[0][1])}
                ${addTable("HTML",addImage(`skillsLogo/html5`),skillLevels[0][1])}
                ${addTable("Adobe premiere<br>(editing software)",addImage(`skillsLogo/adobe premiere logo 11`),skillLevels[0][1])}

            </table> 
        `;
    });

    currentFocus = skills;
    onActive(skills);

    current = skills;
    currenting(current)


    info.innerHTML = `<table style="background: linear-gradient(to right,rgb(200,200,200),rgb(255,255,255));" border = "3" cellpadding = "10" cellspacing = "0" align = center> 
            <tr>
                <th colspan = "1" rowspan = "1"> skill/program Language</th>
                <th colspan = "1" rowspan = "1"> icon</th>
                <th colspan = "1" rowspan = "1"> skill level</th>
            </tr> 
                ${addTable("C#",addImage(`skillsLogo/CSharp`),skillLevels[0][1])}
                ${addTable("Java",addImage(`skillsLogo/java`),skillLevels[0][1])}
                ${addTable("Haxe",addImage(`skillsLogo/haxe`),skillLevels[0][1])}
                ${addTable("Lua",addImage(`skillsLogo/Lua`),skillLevels[0][1])}
                ${addTable("HTML",addImage(`skillsLogo/html5`),skillLevels[0][1])}
                ${addTable("Adobe premiere<br>(editing software)",addImage(`skillsLogo/adobe premiere logo 11`),skillLevels[0][1])}

        </table> 
    `;


    languages.addEventListener("click", function() {
        currentFocus = languages;
        onActive(languages);

        current = languages;
        currenting(current)

        info.style.textAlign  = "center";

        info.innerHTML = `<table style="background: linear-gradient(to right,rgb(200,200,200),rgb(255,255,255));" border = "3" cellpadding = "10" cellspacing = "0" align = center> 
                <tr>
                    <th colspan = "1" rowspan = "1"> Language</th>
                    <th colspan = "1" rowspan = "1"> Level</th>
                </tr> 
                <tr>
                    <th colspan = "1" rowspan = "1"> Arabic (default)</th>
                    <th colspan = "1" rowspan = "1"> ${skillLevels[1][3]}</th>
                </tr> 
                <tr>
                    <th colspan = "1" rowspan = "1"> English</th>
                    <th colspan = "1" rowspan = "1"> ${skillLevels[1][1]}</th>
                </tr> 

            </table> 
        `;
    });


    document.addEventListener("keydown", event =>{
    if (event.key.startsWith("Arrow"))
        {
            event.preventDefault();


            switch(event.key)
            {
                case "ArrowUp": y += 10;break;
                case "ArrowDown": y -= 10;break; 
            }


            //aboflah.style.top = `${y}px`;
            //poop.style.left = '500px';  
        
          
        }
    });

    

    

 
    function randomInt(min,max)
    {

        return Math.floor(min + Math.random() * (max + 1) - min) ;
    }

    function myFunction() {
        
      }




    function tween(objectName,cssName,duration,ease,addAnother)
    {


        if (addAnother == false)
            {
                objectName.style.animation = '';
                objectName.style.animation = `${cssName} ${duration} ${ease}`;
            }
        
        if (addAnother == true)
            {
                objectName.style.animation += `, ${cssName} ${duration} ${ease} `;
            }


    }


    function addImage(name)
    {
        return `<img src="${name}.png"  width="50" height="50">`;
    }

    function addImageWidth(name,width,height)
    {
        return `<img src="${name}.png"  width="${width} height="${height}">`;
    }


    function addTable(name,image,level)
    {

        return `<tr>
                    <th colspan = "1" rowspan = "1">${name}</th>
                    <td colspan = "1" rowspan = "1">${image} </th>
                    <td colspan = "1" rowspan = "1"> ${level} </th>
                </tr> 
                `;

    }

    function onActive(nameObject)
    {


        if (current != nameObject)
            {
                info.style.top = `${0}px`;
                info.style.opacity = '0';
                info.style.animation = '';
                tween(info,'mymove2','0.5s','ease-out',false)
                tween(info,'myopac','0.5s','ease-out',true)
        
                setTimeout(function(){
                    info.style.animation = 'reset';
                    info.style.top = `${endNum}px`;
                    info.style.opacity = '1';    
                }, 0.49 * 1000);

                //gsap.from(nameObject,{rotation:0,duration:0.4,ease:"back"})
                //gsap.to(nameObject,{rotation:-360,duration:0.4,ease:"back"})
        
            }
            else
            {
                if (currentFocus != objective)
                {
                info.style.animation = '';
                tween(info,'currrented','0.5s','ease-in-out',false)
                setTimeout(function(){
                    info.style.animation = 'reset';
                    info.style.left = `${0}px`;
                    info.style.opacity = '1';
                }, 0.49 * 1000);
                }
                else
                {
                    info.style.animation = '';
                    tween(info,'currrented2','0.5s','ease-in-out',false)
                    setTimeout(function(){
                        info.style.animation = 'reset';
                        info.style.left = `${505}px`;
                        info.style.opacity = '1';
                    }, 0.49 * 1000);
    
                }

            }


            if (currentFocus == profile || currentFocus == objective)
                {
                    info.style.color = "white";    
    
                }
                else
                {
                    info.style.color = "black";
                }

                if (currentFocus == objective)
                {
                    info.style.left = `${505}px`;

                }
                else
                {
                    info.style.left = `${0}px`;
                }
    

        
    }


    function currenting(name)
    {
        var nam = profile;

        nam.style.animation = '';
        nam.style.opacity = 1;

        nam = objective;

        nam.style.animation = '';
        nam.style.opacity = 1;

        nam = education;

        nam.style.animation = '';
        nam.style.opacity = 1;
        
        nam = skills;

        nam.style.animation = '';
        nam.style.opacity = 1;

        nam = languages;

        nam.style.animation = '';
        nam.style.opacity = 1;



        name.style.animation = "myOpacButtons 0.5s ease-in-out infinite alternate-reverse";


    }
/*
variable.addEventListener(event,callback); -- event = condition/statement, callback = action will happen
*/

/*    $('html, body').animate({
        scrollTop: $(hash).offset().top
      }, 800, function(){
   
        // Add hash (#) to URL when done scrolling (default click behavior)
        window.location.hash = hash;
      });
      */