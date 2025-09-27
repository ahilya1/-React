


{/* <div id=-"parent">
      <div id="child" >
        <h1> Ahilya Pawar</h1>
        <h2>Full Stack Developer</h2>
    </div>
</div> */}



const heading = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "child" },
   [ React.createElement("h2",{className:"heading"},"Ahilya Pawar"),
    React.createElement("h5",{className:"heading"},"Full Stack Developer")
   ]
)
);

const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(heading)




// var heading = React.createElement(
//   "h1",
//   { id: "heading" },
//   "Hello world from React!"
// );
// var root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);
