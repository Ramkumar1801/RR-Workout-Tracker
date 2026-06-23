function saveWorkout(){
const ex=document.getElementById('exercise').value;
const sets=document.getElementById('sets').value;
const reps=document.getElementById('reps').value;

if(!ex){alert('Enter exercise');return;}

let workouts=JSON.parse(localStorage.getItem('workouts'))||[];
workouts.push({exercise:ex,sets:sets,reps:reps,date:new Date().toLocaleDateString()});
localStorage.setItem('workouts',JSON.stringify(workouts));
loadWorkouts();
}

function loadWorkouts(){
let workouts=JSON.parse(localStorage.getItem('workouts'))||[];
let list=document.getElementById('list');
list.innerHTML='';
workouts.forEach(w=>{
let li=document.createElement('li');
li.textContent=`${w.date} | ${w.exercise} | ${w.sets} Sets x ${w.reps} Reps`;
list.appendChild(li);
});
}

loadWorkouts();
