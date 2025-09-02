import Location from './Location.jsx'
import SearchBar from './SearchBar.jsx'
import UserProfile from './UserProfile.jsx'

function Header(){
    return(
        <>
         //logo
              <SearchBar />
              <Location  />
              <UserProfile />
        </>
    )
}
export default Header