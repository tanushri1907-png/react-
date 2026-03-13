import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./main.css"

const name ="tannu"
const nestedheading=
  (<div>
    <div style={{background:"blue"}}>
      <h1 style={{color:'black'}}> hello {name} ,
        i am from vite</h1>
    </div>
  </div>
)

function Demo(){
  return (
    <div>
      <h1 > hello  , i am from demo 1 component
</h1>
    </div>
  )
}
const Demo2 =()=>
{
  return(
    <div><h2> hello {name} , i am from 2nd demo </h2></div>
  )
}
// createRoot(document.getElementById('root')).render(
//   nestedheading)

//  createRoot(document.getElementById("root")).render(<Demo/>)  

 createRoot(document.getElementById("root")).render(<StrictMode>
<Demo2/>
  <Demo/>
 </StrictMode>
  
 )