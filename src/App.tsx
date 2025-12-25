import {Routes, Route} from 'react-router-dom'
import HomeScreen from "./Screens/HomeScreen"
import Beauty from './Screens/Beauty'
import Dairy from './Screens/Dairy'
import FreshMeet from './Screens/FreshMeet'

function App() {

  return (
    <>
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path='/beauty' element={<Beauty />} />
          <Route path='/dairy' element={<Dairy />} />
          <Route path='/freshmeet' element={<FreshMeet />} />
        </Routes>
        {/* <Smart /> */}
    </>
    
  )
}

export default App
