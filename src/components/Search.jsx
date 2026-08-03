
import { useState } from 'react';

import Button from './Button';

import './style/Search.css';

const Search = ({ city, onCityChange, onClick }) => {

    return (
        <div className="search">
            <input type="text" placeholder="Wpisz nazwę miasta" value={city} onChange={(e) => onCityChange(e.target.value)}/>
            <Button children="🔍" onClick={onClick} />
        </div>
    )
}

export default Search;