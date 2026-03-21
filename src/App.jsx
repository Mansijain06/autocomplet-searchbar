import { useEffect, useState } from 'react';
import './App.css'
import Input from './components/Input'
import List from './components/List'
import {cacheInstance} from "./utils/cache";

function App() {
  const [query, setQuery] = useState("");
  const [searchList, setSearchList] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if(query == "") {
      setSearchList([]);
      return;
    }

    let cached = cacheInstance.get(query);
    if(cached) {
      console.log("cached result", cached);
      setSearchList(cached);
      return;
    }
    let timer =  setTimeout(async() => {
      try{
        const data = await fetch(`https://api.datamuse.com/sug?s=${query}`);
        if(!data.ok) {
          throw new Error("Something went wrong");
        }
        const res = await data.json();
        setSearchList(res);
        cacheInstance.set(query, res);
        setError(null);
      } catch(err) {
        setError("Something went wrong", err);
      }
    }, 300)
    return () => {
      clearTimeout(timer)
    }
  }, [query])


  return (
    <section className='autocomplete-search'>
      <Input query={query} setQuery={setQuery}/>
      <ul className='list-container'>
        {searchList?.length > 0 && searchList.map((item, index) => <List key={index} item={item.word}/>)}
      </ul>
      {error && <p className='error-message'>{error}</p>}
    </section>
  )
}

export default App
