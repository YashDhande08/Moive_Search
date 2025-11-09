export default function SearchBar({ query, setQuery }) {
  return(
    <>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
        <input type="text"
        placeholder="Enter Movie name... "
        style={{padding:"10px", borderRadius:"10px", textAlign:"center",
        fontSize:"16px", width:"300px", border:"2px solid black"
        }} onChange={(e)=>setQuery(e.target.value)} value={query}/>
      </div>
    </>
  )
}