import Article from './Article'
import Greeting from './Greeting'
import ProductList from './ProductList'
import Profile from './Profile'

function App(){
  return(
    <>
   <Article/>
   <Greeting name="John" />
   <Greeting age={18}/>
   <Greeting />
   <h1>User Info</h1>
   <Profile user={{name:"Nancy",email:"nancytoniw@gmail.com"}}/>
   <ProductList/>
  
   </>
  )
}
export default App