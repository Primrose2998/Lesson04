let powerUP = "mushroom";
let effect ='';

if(powerUP === "mushroom"){
    effect = 'Mario becomes Super!';
}else if(powerUP === 'flower'){
    effect = 'Mario can shoot fireballs!';
}else if(powerUP === "star"){
    effect = 'Mario is invincible!';
}else if(powerUP === "none"){
    effect = 'Mario is normal';
}else{
     effect = 'Unknow power-up';
}

console.log(effect);