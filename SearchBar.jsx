import { useState } from "react"

function SearchBar(){
    const [searchText,setSearchText] = useState("")//state var
    return(
        <>
         <input type="text"
            placeholder="Search for Movies,events,plays,sports"
            onChange={event => setSearchText(event.target.value)} />
        </>
    )
}
export default SearchBar