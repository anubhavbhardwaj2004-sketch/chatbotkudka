import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Search = () => {

  const [searchTerm, setSearchTerm] = useState('')
  const [answer, setAnswer] = useState('')

  /* reset function */
  const reset = () => {
    setSearchTerm('')
    console.log("working ")
    setAnswer('')
  }

  /* submit function */
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
        {
          contents: [
            {
              parts: [
                { text: searchTerm } 
              ]
            }
          ]
        },
        {
          headers: {
            "Content-Type": "application/json"
          }
        }
      );

      console.log(response.data);
      setAnswer(response["data"]["candidates"][0]["content"]["parts"][0]["text"])
      console.log(response.data)
    } catch (error) {
      console.error('Error fetching response:', error)
    }
  }

  return (
    <div>
      <form className="search-bar" onSubmit={handleSubmit}>

        <input 
        className='i'
          type="text"
          placeholder="Search kar le Bhai ..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <button  className='b'   id='submit' type="submit">Search</button>

        <button className='r' onClick={reset} type="reset">Reset</button>

      </form>

      <h1>Your answer is here</h1>
      <br></br>
      <div className='p'><p>{answer}</p></div>
    </div>
  )

}

export default Search