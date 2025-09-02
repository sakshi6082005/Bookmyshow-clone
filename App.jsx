import Header from "./Components/Header"
function App(){
  return(
    <>
    <BrowserRouter>
       <Header />

       <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />

        </Routes>  

        </BrowserRouter>
    </>
  )
}
export default App