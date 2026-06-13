// let heading = React.createElement("h1" , {id : "heading"} , "hellohinata")
//       let root = ReactDOM.createRoot(document.getElementById("root"))
//       root.render(heading)


//       console.log(heading)



// nested siblings_elements
//==========================

// let parent = React.createElement('div' ,{id : 'parent'} , React.createElement('div' ,{id : "child"}, 
//       [React.createElement("h1" , {} , 'hello i am h1 tag'),React.createElement("h2" ,{} , 'hello i am h2 tag')]
// ))

// let root = ReactDOM.createRoot(document.getElementById("root"))

// root.render(parent)


// nested chiled_elements
//=================================

let parent = React.createElement("div",{id : 'parent'} , 
     [ React.createElement("div", {id : "child"} , [React.createElement("h1" , {} , 'hello i am h1 ') , React.createElement("h2",{}," hello i am h2")] ),
      React.createElement("div", {id : "child"} , [React.createElement("h1" , {} , 'hello i am h1 ') , React.createElement("h2",{}," hello i am h2")] )
]
 )

 let root = ReactDOM.createRoot(document.getElementById('root'))
 
 root.render(parent)