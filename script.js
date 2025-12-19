 
let image = React.createElement("img",{src:"./logo.svg"},null);

let h2 = [
  React.createElement("h2",null,"About Me"),
  React.createElement("h2",null,"Portfolio"),
  React.createElement("h2",null,"Services"),
  React.createElement("h2",null,"Blog"),
]
let h3 = React.createElement("h4",null,"Book a call"
)
let icon = React.createElement("i",{class:"ri-arrow-right-up-line",id:"icon"},null);

let left = React.createElement("div",{ id:"left"},[image,h2]);
let right = React.createElement("div",{id:"right"},[h3,icon])
let nav = React.createElement("nav",{className:"nav"},[left,right])

let  product = React.createElement("p",null,"product designer")
let  line = React.createElement("p",{id:"line"},null)
let   date = React.createElement("p",{className:"date"}, "2024")
let leftside  = React.createElement("div",{className:"leftside"},[product,line,date])

let  leftp = React.createElement("p",null,"+200")
let lefth4 = React.createElement("h4",null,"Project completed")
let rightp = React.createElement("p",null,"+50")
let righth4 = React.createElement("h4",null,"Startup raised")
let toptext1 = React.createElement("div",{className:"toptext"},[leftp,lefth4])
let toptext2 = React.createElement("div",{className:"toptext"},[rightp,righth4])

let centertop = React.createElement("div",{className:"centertop"},[toptext1,toptext2])

let midh1 = React.createElement("h1",null,"Hello")
let midp = React.createElement("p",null,"- It's D.Nova a design wizerd")
let centermid = React.createElement("div",{className:"centermid"},[midh1,midp])

let centerbotomh4 = React.createElement("h4",null,"Scroll down")
let centerbotomicon = React.createElement("i",{class:"ri-arrow-down-long-line"},null)

let centerbottom = React.createElement("div",{className:" centerbottom "},[centerbotomh4,centerbotomicon])

let center = React.createElement("div",{className:"center"},[centertop,centermid,centerbottom])

let reght = React.createElement("img",{src:"./men.webp",className:"img"})


let section = React.createElement("section",{className:"section"},[leftside,center,reght])

let main = React.createElement("main",{className:"main"}, [nav,section])

let root = ReactDOM.createRoot(document.querySelector("#box"));
root.render(main)