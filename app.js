const element = React.createElement("h1", {id:"first", className:"Rahul", style:{backgroundColor:"blue", fontSize:"30px", color:"pink"}}, "Hello code Army");
const element2 = React.createElement("h1", {id:"first", className:"Rahul", style:{backgroundColor:"blue", fontSize:"30px", color:"pink"}}, "Mujh maaja aaya hai");



// ReactDOM.render(element.doument.getElementById('root'));
 const div1 = React.createElement("div",{}, [element, element2]);

const Reactroot = ReactDOM.createRoot(document.getElementById('root'));

// Reactroot.render(element);
// Reactroot.render(element2);

Reactroot.render(div1);




