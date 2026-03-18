export default function SearchBar({search,setSearch}){

return(

<div className="search-container">

<input
className="search-input"
type="text"
placeholder="Cari produk..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

</div>

)

}